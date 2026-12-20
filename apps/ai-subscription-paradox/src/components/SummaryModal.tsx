import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, FileDown, FileText, Printer, X } from 'lucide-react';
import { PROJECT_META } from '../data/meta';
import { buildExecutiveSummaryMarkdown, downloadTextFile } from '../utils/exportSummary';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function SummaryModal({
  open,
  onClose,
  importedCount,
}: {
  open: boolean;
  onClose: () => void;
  importedCount: number;
}) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleDownloadMd = () => {
    const md = buildExecutiveSummaryMarkdown(importedCount);
    downloadTextFile('ai-subscription-paradox-summary.md', md);
  };

  const handlePrintOnePager = () => {
    onClose();
    document.body.classList.add('print-one-pager');
    const cleanup = () => {
      document.body.classList.remove('print-one-pager');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => {
      window.print();
    }, 180);
  };

  const handlePrintFullReport = () => {
    document.body.classList.remove('print-one-pager');
    onClose();
    setTimeout(() => window.print(), 180);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141619]/45 p-4 no-print"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="summary-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
            className="w-full max-w-2xl bg-[#F5F2E9] border border-[#DAD4C4] rounded-[12px] shadow-xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DAD4C4]">
              <div>
                <p className="text-[11px] font-bold tracking-[0.04em] uppercase text-[#173F35] mb-1">
                  Recruiter Brief · One-Page PDF &amp; Markdown Export
                </p>
                <h3 id="summary-modal-title" className="text-2xl font-extrabold text-[#20231F]">
                  {PROJECT_META.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close summary dialog"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[8px] border border-transparent hover:border-[#DAD4C4] text-[#565A52] hover:text-[#20231F] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-4 text-sm leading-relaxed text-[#20231F]">
              <p>{PROJECT_META.coreResearchQuestion}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#EAE5D7]/60 border border-[#DAD4C4] rounded-[8px] p-3.5 text-xs">
                <div>
                  <span className="font-bold text-[#173F35] block">Published Secondary Evidence</span>
                  <span>44% (2023) → 84% (2025) student GenAI use [R1]</span>
                </div>
                <div>
                  <span className="font-bold text-[#173F35] block">First Student Monetization Bet</span>
                  <span>EXP-01 AI Exam Pass (ICE 7.0; pending fieldwork)</span>
                </div>
                <div>
                  <span className="font-bold text-[#173F35] block">Illustrative Base Case</span>
                  <span>₹7,98,000 → ₹9,95,000 MRR (+24.69%; 4.62% margin parity)</span>
                </div>
                <div>
                  <span className="font-bold text-[#7A2B16] block">Research Status</span>
                  <span>
                    {importedCount > 0 ? `n=${importedCount} loaded` : PROJECT_META.statusLabel}
                  </span>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EAE5D7] font-data text-[11px]">
                <div>
                  <dt className="text-[#565A52] uppercase text-[10px]">Author &amp; Geography</dt>
                  <dd className="text-[#20231F] mt-0.5">{PROJECT_META.author} · India (Nagpur)</dd>
                </div>
                <div>
                  <dt className="text-[#565A52] uppercase text-[10px]">Pricing Audit Date</dt>
                  <dd className="text-[#20231F] mt-0.5">{PROJECT_META.pricingVerifiedDate}</dd>
                </div>
              </dl>

              <p className="text-xs text-[#565A52] bg-[#DCECE2]/70 border-l-2 border-[#173F35] p-3">
                All proposed experiments and simulator outputs are hypothetical illustrations. Includes cited sources [R1]–[R20], attribution, and verification disclosures.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#DAD4C4]">
              <a
                href="./ai-subscription-paradox-brief.pdf"
                download="The-AI-Subscription-Paradox-Brief.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#173F35] text-[#F5F2E9] text-xs font-bold hover:bg-[#112F27] transition-colors"
              >
                <FileDown className="w-3.5 h-3.5 text-[#D7ED91]" />
                Download 1-Page PDF
              </a>
              <button
                type="button"
                onClick={handlePrintOnePager}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[8px] border border-[#20231F] text-[#20231F] text-xs font-bold hover:bg-[#20231F] hover:text-[#F5F2E9] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                Print 1-Page Brief (A4)
              </button>
              <button
                type="button"
                onClick={handleDownloadMd}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[8px] border border-[#DAD4C4] text-[#20231F] hover:border-[#20231F] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Markdown (.md)
              </button>
              <button
                type="button"
                onClick={handlePrintFullReport}
                className="inline-flex items-center gap-2 px-3 py-2.5 rounded-[8px] border border-[#DAD4C4] text-[#565A52] hover:text-[#20231F] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Full View
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
