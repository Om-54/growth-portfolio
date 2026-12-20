import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import type { PrimarySurveyRow } from '../../types/research';
import { countField, countMultiField, type FrequencyDatum } from '../../utils/csvParser';

function MiniBarPanel({
  title,
  data,
  color = '#173F35',
  note,
}: {
  title: string;
  data: FrequencyDatum[];
  color?: string;
  note?: string;
}) {
  return (
    <div className="bg-[#F5F2E9] border border-[#DAD4C4] p-4 rounded-[8px]">
      <h4 className="text-sm font-bold text-[#20231F] mb-1">{title}</h4>
      {note && <p className="text-[11px] text-[#565B54] mb-3">{note}</p>}
      {data.length === 0 ? (
        <p className="font-data text-[11px] text-[#565B54] py-8 text-center">No values present for this field.</p>
      ) : (
        <div className="h-[190px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.slice(0, 7)} layout="vertical" margin={{ top: 2, right: 44, left: 4, bottom: 2 }}>
              <XAxis type="number" hide domain={[0, 'dataMax + 15']} />
              <YAxis
                type="category"
                dataKey="label"
                width={126}
                tick={{ fontSize: 11, fill: '#2C2B28' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(v: number, _n, item) => [`${item.payload.count} (${v}%)`, 'Share']}
                contentStyle={{ backgroundColor: '#F8F7F4', border: '1px solid #C8C3B8', fontSize: 11.5 }}
              />
              <Bar dataKey="pct" fill={color} barSize={16} radius={[0, 2, 2, 0]}>
                <LabelList
                  dataKey="pct"
                  position="right"
                  formatter={(v: number) => `${v}%`}
                  style={{ fontSize: 10.5, fontFamily: 'IBM Plex Mono, monospace', fill: '#171717' }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export function PrimaryResearchCharts({ rows }: { rows: PrimarySurveyRow[] }) {
  const usage = countField(rows, 'usage_frequency');
  const platform = countField(rows, 'primary_platform');
  const subStatus = countField(rows, 'subscription_status');
  const spend = countField(rows, 'monthly_spend_band');
  const reasons = countMultiField(rows, 'not_subscribing_reasons');
  const features = countMultiField(rows, 'preferred_premium_features');
  const switching = countField(rows, 'switched_platforms_recently');

  // Bucket wtp_monthly_inr into transparent INR bands
  const wtpBuckets = new Map<string, number>([
    ['₹0', 0],
    ['₹1–₹99', 0],
    ['₹100–₹199', 0],
    ['₹200–₹399', 0],
    ['₹400–₹999', 0],
    ['₹1,000+', 0],
  ]);
  let wtpValid = 0;
  for (const r of rows) {
    if (r.wtp_monthly_inr === null) continue;
    wtpValid++;
    const v = r.wtp_monthly_inr;
    if (v === 0) wtpBuckets.set('₹0', (wtpBuckets.get('₹0') ?? 0) + 1);
    else if (v < 100) wtpBuckets.set('₹1–₹99', (wtpBuckets.get('₹1–₹99') ?? 0) + 1);
    else if (v < 200) wtpBuckets.set('₹100–₹199', (wtpBuckets.get('₹100–₹199') ?? 0) + 1);
    else if (v < 400) wtpBuckets.set('₹200–₹399', (wtpBuckets.get('₹200–₹399') ?? 0) + 1);
    else if (v < 1000) wtpBuckets.set('₹400–₹999', (wtpBuckets.get('₹400–₹999') ?? 0) + 1);
    else wtpBuckets.set('₹1,000+', (wtpBuckets.get('₹1,000+') ?? 0) + 1);
  }
  const wtpData: FrequencyDatum[] =
    wtpValid === 0
      ? []
      : Array.from(wtpBuckets.entries()).map(([label, count]) => ({
          label,
          count,
          pct: Math.round((count / wtpValid) * 1000) / 10,
        }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <MiniBarPanel title="AI Usage Frequency" data={usage} note={`n = ${rows.length} imported rows`} />
      <MiniBarPanel title="Primary Platform Preference" data={platform} note="Single primary tool cited" />
      <MiniBarPanel title="Subscription Status" data={subStatus} color="#C8644B" note="Separate promo vs. self-funded" />
      <MiniBarPanel title="Monthly Spending Capacity" data={spend} note="Self-reported discretionary band" />
      <MiniBarPanel title="Reasons for Not Subscribing" data={reasons} color="#C8644B" note="Multi-select (% of respondents)" />
      <MiniBarPanel title="Preferred Premium Features" data={features} note="Multi-select (% of respondents)" />
      <MiniBarPanel title="Willingness-to-Pay Distribution (INR/mo)" data={wtpData} note={`n = ${wtpValid} numeric responses`} />
      <MiniBarPanel title="Product Switching Behaviour" data={switching} color="#565B54" note="Recent switching across free/paid tools" />
    </div>
  );
}
