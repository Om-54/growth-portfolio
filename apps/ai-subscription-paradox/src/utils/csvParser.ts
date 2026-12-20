import type { PrimarySurveyRow } from '../types/research';

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function toNullableNumber(val: unknown): number | null {
  if (val === null || val === undefined || val === '') return null;
  const num = Number(val);
  return Number.isFinite(num) && num >= 0 ? num : null;
}

function normalizeRow(raw: Record<string, unknown>, idx: number): PrimarySurveyRow {
  const str = (k: string) => (raw[k] === undefined || raw[k] === null ? '' : String(raw[k]).trim());
  return {
    respondent_id: str('respondent_id') || `R-${idx + 1}`,
    degree_level: str('degree_level'),
    discipline: str('discipline'),
    city_region: str('city_region'),
    usage_frequency: str('usage_frequency'),
    primary_platform: str('primary_platform'),
    platforms_used: str('platforms_used'),
    subscription_status: str('subscription_status'),
    monthly_spend_band: str('monthly_spend_band'),
    not_subscribing_reasons: str('not_subscribing_reasons'),
    preferred_premium_features: str('preferred_premium_features'),
    wtp_monthly_inr: toNullableNumber(raw['wtp_monthly_inr']),
    switched_platforms_recently: str('switched_platforms_recently'),
    vw_too_cheap_inr: toNullableNumber(raw['vw_too_cheap_inr']),
    vw_good_value_inr: toNullableNumber(raw['vw_good_value_inr']),
    vw_expensive_inr: toNullableNumber(raw['vw_expensive_inr']),
    vw_too_expensive_inr: toNullableNumber(raw['vw_too_expensive_inr']),
  };
}

export function parseSurveyFile(
  filename: string,
  content: string
): { rows: PrimarySurveyRow[]; error?: string } {
  try {
    const trimmed = content.trim();
    if (!trimmed) {
      return { rows: [], error: 'The uploaded file is empty.' };
    }

    if (filename.toLowerCase().endsWith('.json') || trimmed.startsWith('[') || trimmed.startsWith('{')) {
      const parsed = JSON.parse(trimmed);
      const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed.rows) ? parsed.rows : null;
      if (!list) {
        return { rows: [], error: 'JSON must be an array of anonymized respondent objects or { "rows": [...] }.' };
      }
      const rows = (list as unknown[]).map((item: unknown, i: number) =>
        normalizeRow(item as Record<string, unknown>, i)
      );
      if (rows.length === 0) {
        return { rows: [], error: 'JSON file contains 0 respondent rows.' };
      }
      return { rows };
    }

    // CSV parsing
    const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length < 2) {
      return {
        rows: [],
        error: 'CSV contains headers only (0 respondent rows). Add anonymized survey responses before uploading.',
      };
    }
    const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
    if (!headers.includes('usage_frequency') && !headers.includes('subscription_status')) {
      return {
        rows: [],
        error:
          'CSV is missing expected columns (e.g., usage_frequency, subscription_status). Download the template to match schema.',
      };
    }

    const rows: PrimarySurveyRow[] = lines.slice(1).map((line, idx) => {
      const cells = parseCsvLine(line);
      const record: Record<string, unknown> = {};
      headers.forEach((h, i) => {
        record[h] = cells[i] ?? '';
      });
      return normalizeRow(record, idx);
    });

    return { rows };
  } catch (err) {
    return {
      rows: [],
      error: err instanceof Error ? `Parse error: ${err.message}` : 'Unable to parse uploaded file.',
    };
  }
}

export interface FrequencyDatum {
  label: string;
  count: number;
  pct: number;
}

export function countField(rows: PrimarySurveyRow[], field: keyof PrimarySurveyRow): FrequencyDatum[] {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const raw = String(row[field] ?? '').trim();
    if (!raw) continue;
    counts.set(raw, (counts.get(raw) ?? 0) + 1);
  }
  const total = Array.from(counts.values()).reduce((a, b) => a + b, 0) || 1;
  return Array.from(counts.entries())
    .map(([label, count]) => ({ label, count, pct: Math.round((count / total) * 1000) / 10 }))
    .sort((a, b) => b.count - a.count);
}

export function countMultiField(rows: PrimarySurveyRow[], field: keyof PrimarySurveyRow): FrequencyDatum[] {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const raw = String(row[field] ?? '').trim();
    if (!raw) continue;
    const parts = raw
      .split(/[;|]/)
      .map((p) => p.trim())
      .filter(Boolean);
    for (const part of parts) {
      counts.set(part, (counts.get(part) ?? 0) + 1);
    }
  }
  const denom = rows.length || 1;
  return Array.from(counts.entries())
    .map(([label, count]) => ({ label, count, pct: Math.round((count / denom) * 1000) / 10 }))
    .sort((a, b) => b.count - a.count);
}

export interface VanWestendorpPoint {
  price: number;
  tooCheap: number; // % considering <= this price too cheap (actually >= price in standard reverse cumulative)
  goodValue: number; // inverse cumulative
  expensive: number;
  tooExpensive: number;
}

/**
 * Standard Van Westendorp cumulative curves computed strictly from real imported responses.
 * Returns empty array if fewer than 5 valid complete rows exist.
 */
export function computeVanWestendorpCurves(rows: PrimarySurveyRow[]): {
  validCount: number;
  points: VanWestendorpPoint[];
} {
  const valid = rows.filter(
    (r) =>
      r.vw_too_cheap_inr !== null &&
      r.vw_good_value_inr !== null &&
      r.vw_expensive_inr !== null &&
      r.vw_too_expensive_inr !== null
  );

  if (valid.length < 5) {
    return { validCount: valid.length, points: [] };
  }

  const allPrices = valid.flatMap((r) => [
    r.vw_too_cheap_inr!,
    r.vw_good_value_inr!,
    r.vw_expensive_inr!,
    r.vw_too_expensive_inr!,
  ]);
  const maxPrice = Math.min(Math.max(...allPrices), 5000);
  const minPrice = Math.max(0, Math.min(...allPrices));
  const step = Math.max(25, Math.round((maxPrice - minPrice) / 20 / 25) * 25 || 25);

  const n = valid.length;
  const points: VanWestendorpPoint[] = [];

  for (let p = minPrice; p <= maxPrice + step; p += step) {
    const tooCheap = (valid.filter((r) => r.vw_too_cheap_inr! >= p).length / n) * 100;
    const goodValue = (valid.filter((r) => r.vw_good_value_inr! >= p).length / n) * 100;
    const expensive = (valid.filter((r) => r.vw_expensive_inr! <= p).length / n) * 100;
    const tooExpensive = (valid.filter((r) => r.vw_too_expensive_inr! <= p).length / n) * 100;

    points.push({
      price: p,
      tooCheap: Math.round(tooCheap * 10) / 10,
      goodValue: Math.round(goodValue * 10) / 10,
      expensive: Math.round(expensive * 10) / 10,
      tooExpensive: Math.round(tooExpensive * 10) / 10,
    });
  }

  return { validCount: valid.length, points };
}
