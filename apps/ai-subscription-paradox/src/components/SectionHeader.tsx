import type { DataStatus } from '../types/research';
import { StatusBadge } from './StatusBadge';

export function SectionHeader({
  stepIndex,
  threadLabel,
  title,
  lede,
  status,
  customStatusLabel,
  dark = false,
}: {
  stepIndex: number;
  threadLabel: string;
  title: string;
  lede?: string;
  status?: DataStatus;
  customStatusLabel?: string;
  dark?: boolean;
}) {
  return (
    <header className="mb-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span
          className={`text-xs font-bold tracking-[0.04em] uppercase ${
            dark ? 'text-[#D7ED91]' : 'text-[#173F35]'
          }`}
        >
          0{stepIndex + 1} · {threadLabel}
        </span>
        {status && <StatusBadge status={status} customLabel={customStatusLabel} dark={dark} />}
      </div>
      <h2
        className={`section-heading font-extrabold ${
          dark ? 'text-[#F5F2E9]' : 'text-[#20231F]'
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-2.5 text-[15.5px] leading-[1.6] reading-measure ${
            dark ? 'text-[#C8DCD2]' : 'text-[#565A52]'
          }`}
        >
          {lede}
        </p>
      )}
    </header>
  );
}
