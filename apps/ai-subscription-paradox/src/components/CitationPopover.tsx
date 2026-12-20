import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';
import { REFERENCE_MAP } from '../data/references';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function CitationPopover({ id }: { id: string }) {
  const refItem = REFERENCE_MAP[id];
  const [open, setOpen] = useState(false);
  const [openDownward, setOpenDownward] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const toggleOpen = () => {
    if (!open && wrapperRef.current) {
      const top = wrapperRef.current.getBoundingClientRect().top;
      setOpenDownward(top < 270);
    }
    setOpen((v) => !v);
  };

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!refItem) {
    return <span className="font-data text-[11px] text-[#565B54]">[{id}]</span>;
  }

  return (
    <span ref={wrapperRef} className="relative inline-block align-baseline mx-0.5">
      <button
        type="button"
        onClick={toggleOpen}
        aria-expanded={open}
        aria-label={`View source citation ${id}: ${refItem.organization}`}
        className="font-data text-[10px] leading-none px-1.5 py-0.5 rounded-[4px] border border-[#173F35]/25 bg-[#DCECE2]/80 text-[#173F35] hover:bg-[#173F35] hover:text-[#F5F2E9] transition-colors cursor-pointer align-super"
      >
        {id}
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            role="dialog"
            aria-label={`Source ${id}`}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.16, ease: EDITORIAL_EASE }}
            className={`fixed sm:absolute z-[60] left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 bottom-6 ${
              openDownward ? 'sm:top-full sm:bottom-auto sm:mt-2' : 'sm:bottom-full sm:mb-2'
            } sm:w-80 bg-[#F5F2E9] border border-[#20231F]/20 shadow-[0_12px_28px_rgba(32,35,31,0.14)] rounded-[8px] p-4 text-left font-sans text-xs text-[#20231F] block`}
          >
            <span className="flex items-start justify-between gap-2 mb-1.5">
              <span className="font-data text-[10px] uppercase tracking-[0.06em] text-[#173F35]">
                [{refItem.id}] · {refItem.verificationStatus}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close citation"
                className="text-[#565B54] hover:text-[#20231F] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
            <span className="block font-semibold text-[#20231F] leading-snug mb-1">
              {refItem.organization} — {refItem.title}
            </span>
            <span className="block text-[11px] text-[#565B54] mb-2">
              {refItem.publicationDate} · {refItem.geography}
              {refItem.sampleSize ? ` · ${refItem.sampleSize}` : ''}
            </span>
            <span className="block text-[11.5px] leading-relaxed text-[#20231F] mb-2.5">
              {refItem.relevantFinding}
            </span>
            <span className="flex items-center justify-between gap-2 pt-2 border-t border-[#DAD4C4]">
              {refItem.url ? (
                <a
                  href={refItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-data text-[11px] text-[#173F35] hover:underline"
                >
                  Open source
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="font-data text-[10px] text-[#565A52]">No external URL</span>
              )}
              <a
                href="#recommendations"
                onClick={() => setOpen(false)}
                className="font-data text-[10px] text-[#565A52] hover:text-[#20231F] underline"
              >
                Research notes ↓
              </a>
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
