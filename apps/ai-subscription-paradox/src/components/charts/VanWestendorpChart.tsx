import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';
import type { PrimarySurveyRow } from '../../types/research';
import { computeVanWestendorpCurves } from '../../utils/csvParser';

export function VanWestendorpChart({ rows }: { rows: PrimarySurveyRow[] }) {
  const { validCount, points } = computeVanWestendorpCurves(rows);

  if (points.length === 0) {
    return (
      <div className="pending-canvas border border-dashed border-[#C8C3B8] p-8 sm:p-10 text-center">
        <p className="font-data text-[10px] uppercase tracking-[0.14em] text-[#9E4F27] mb-2">
          Awaiting Primary Willingness-to-Pay Data ({validCount} / 5 minimum complete responses)
        </p>
        <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#171717] mb-3">
          Van Westendorp Price Sensitivity Curves — Pending
        </h3>
        <p className="text-sm text-[#52504A] max-w-xl mx-auto leading-relaxed mb-5">
          No optimal price point is claimed yet. Once anonymized student responses containing{' '}
          <code className="font-data text-[11px] bg-[#EAE6DC] px-1 py-0.5">vw_too_cheap_inr</code>,{' '}
          <code className="font-data text-[11px] bg-[#EAE6DC] px-1 py-0.5">vw_good_value_inr</code>,{' '}
          <code className="font-data text-[11px] bg-[#EAE6DC] px-1 py-0.5">vw_expensive_inr</code>, and{' '}
          <code className="font-data text-[11px] bg-[#EAE6DC] px-1 py-0.5">vw_too_expensive_inr</code>{' '}
          are imported in Chapter 05, the four cumulative response curves render here automatically.
        </p>
        <div className="inline-flex flex-wrap justify-center gap-4 font-data text-[11px] text-[#52504A]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-[2px] bg-[#176B55]" /> Too cheap
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-[2px] bg-[#3A8E77]" /> Good value
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-[2px] bg-[#D97745]" /> Expensive
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-[2px] bg-[#7F1D1D]" /> Too expensive
          </span>
        </div>
      </div>
    );
  }

  return (
    <figure className="bg-[#F1EFE9]/60 border border-[#DDD9D0] p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <div>
          <p className="font-data text-[10px] uppercase tracking-[0.14em] text-[#176B55] mb-1">
            Figure 7.1 · Live Van Westendorp PSM
          </p>
          <h3 className="font-editorial text-xl font-semibold text-[#171717]">
            Cumulative Price Sensitivity Curves (n = {validCount} complete responses)
          </h3>
        </div>
      </div>

      <div className="h-[340px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 10, right: 20, left: 4, bottom: 10 }}>
            <CartesianGrid stroke="#DFDBD1" strokeDasharray="3 3" />
            <XAxis
              dataKey="price"
              tickFormatter={(v) => `₹${v}`}
              tick={{ fontSize: 11, fontFamily: 'IBM Plex Mono, monospace', fill: '#52504A' }}
            />
            <YAxis
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 11, fontFamily: 'IBM Plex Mono, monospace', fill: '#52504A' }}
            />
            <Tooltip
              formatter={(v: number) => [`${v}%`]}
              labelFormatter={(l) => `Monthly Price: ₹${l}`}
              contentStyle={{ backgroundColor: '#F8F7F4', border: '1px solid #C8C3B8', fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="tooCheap" name="Too Cheap" stroke="#173F35" strokeWidth={2.2} dot={false} />
            <Line type="monotone" dataKey="goodValue" name="Good Value" stroke="#3D7A63" strokeWidth={2.2} dot={false} />
            <Line type="monotone" dataKey="expensive" name="Expensive" stroke="#C5920D" strokeWidth={2.2} dot={false} />
            <Line type="monotone" dataKey="tooExpensive" name="Too Expensive" stroke="#C8644B" strokeWidth={2.2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="mt-3 pt-3 border-t border-[#DDD9D0] text-[11.5px] text-[#52504A]">
        Generated strictly from your imported anonymized primary dataset (n = {validCount}). Inspect intersections (PMC / OPP / IDP / PME) cautiously — stated willingness to pay exhibits hypothetical bias relative to actual checkout conversion.
      </figcaption>
    </figure>
  );
}
