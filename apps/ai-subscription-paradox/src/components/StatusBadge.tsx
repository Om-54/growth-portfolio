import type { DataStatus } from '../types/research';

const STYLES: Record<DataStatus, { label: string; className: string }> = {
  verified: {
    label: 'Published secondary evidence',
    className: 'bg-[#DCECE2] text-[#173F35] border-[#173F35]/20',
  },
  provisional: {
    label: 'Provisional hypotheses',
    className: 'bg-[#EAE5D7] text-[#20231F] border-[#DAD4C4]',
  },
  hypothesis: {
    label: 'Hypotheses to test',
    className: 'bg-[#F5D66E]/65 text-[#4A3500] border-[#20231F]/15',
  },
  pending: {
    label: 'Fieldwork in progress',
    className: 'bg-[#F5D66E]/65 text-[#4A3500] border-[#20231F]/15',
  },
  illustrative: {
    label: 'Illustrative financial model',
    className: 'bg-[#EAE5D7] text-[#20231F] border-[#20231F]/20',
  },
  proposed: {
    label: 'Proposed · None executed',
    className: 'bg-[#DCD5F3] text-[#3B2B6E] border-[#3B2B6E]/20',
  },
};

export function StatusBadge({
  status,
  customLabel,
  dark = false,
}: {
  status: DataStatus;
  customLabel?: string;
  dark?: boolean;
}) {
  const cfg = STYLES[status];
  if (dark) {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-[6px] text-[11px] font-semibold border border-[#D7ED91]/35 bg-[#D7ED91]/12 text-[#D7ED91]">
        {customLabel ?? cfg.label}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-[6px] text-[11px] font-semibold border ${cfg.className}`}
    >
      {customLabel ?? cfg.label}
    </span>
  );
}
