import { useEffect, useRef } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ShieldCheck, X } from 'lucide-react';
import type { VerifiedCredential } from '../data/portfolioData';
import { assetUrl } from '../utils/routes';
import { EDITORIAL_EASE } from './MotionPrimitives';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CertificateLightbox({
  credential,
  onClose,
}: {
  credential: VerifiedCredential | null;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!credential) return;
    const previousActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          e.preventDefault();
          closeBtnRef.current?.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previousActive?.focus?.();
    };
  }, [credential, onClose]);

  return (
    <AnimatePresence>
      {credential && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-cred-title"
          className="fixed inset-0 z-50 bg-[#20231F]/65 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <m.div
            ref={dialogRef}
            initial={reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#F5F2E9] border-[1.5px] border-[#20231F] rounded-[16px] shadow-[8px_8px_0_rgba(23,63,53,0.25)] overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-[#DAD4C4] bg-[#FAF8F2] flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#173F35]">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{credential.issuer} · Verified Credential Document</span>
                </div>
                <h3
                  id="lightbox-cred-title"
                  className="text-[18px] sm:text-[21px] font-extrabold text-[#20231F] mt-1"
                >
                  {credential.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close credential document viewer"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[9px] border border-[#20231F]/20 bg-[#F5F2E9] text-[#20231F] hover:border-[#20231F] shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 rounded-[10px] border border-[#DAD4C4] bg-[#FAF8F2] p-2 sm:p-3 flex items-center justify-center">
                <img
                  src={assetUrl(credential.imagePath)}
                  alt={`${credential.title} issued by ${credential.issuer}`}
                  width={credential.fullWidth}
                  height={credential.fullHeight}
                  decoding="async"
                  className="max-h-[58vh] w-auto max-w-full object-contain rounded-[6px]"
                />
              </div>

              <div className="lg:col-span-5 space-y-4 text-[13.5px]">
                <div className="rounded-[10px] bg-[#FAF8F2] border border-[#DAD4C4] p-4 space-y-3">
                  <div>
                    <div className="font-data text-[11px] uppercase text-[#565A52]">
                      Issue / Validity
                    </div>
                    <div className="font-semibold text-[#20231F] mt-0.5">
                      {credential.issuedOrValid}
                    </div>
                  </div>

                  {credential.credentialCode && (
                    <div>
                      <div className="font-data text-[11px] uppercase text-[#565A52]">
                        Credential / Certificate ID
                      </div>
                      <div className="font-data text-[12px] font-semibold text-[#173F35] break-all mt-0.5">
                        {credential.credentialCode}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="font-data text-[11px] uppercase text-[#565A52]">
                      Attribution / Signatory
                    </div>
                    <div className="font-medium text-[#20231F] mt-0.5">
                      {credential.signatoryOrInstructor}
                    </div>
                  </div>
                </div>

                <div className="rounded-[10px] bg-[#DCECE2]/55 border border-[#173F35]/20 p-4">
                  <div className="font-data text-[11px] font-bold uppercase text-[#173F35] mb-1">
                    Verified Document Scope
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#20231F]">
                    {credential.verifiedSummary}
                  </p>
                </div>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
