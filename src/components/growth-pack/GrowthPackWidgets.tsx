import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { Download, FileCheck2, ShieldCheck, X } from 'lucide-react';
import { EDITORIAL_EASE } from '../MotionPrimitives';
import { useRecruiterMode } from '../../utils/recruiterMode';
import { assetUrl } from '../../utils/routes';

/**
 * Tracks element viewport visibility so ambient CSS keyframes pause automatically
 * when scrolled off-screen via `data-in-view="false"`.
 */
export function useOffscreenPause<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05, rootMargin: '80px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

/**
 * Clickable mini rocket Easter egg using `assets/animations/growth-rocket.svg`.
 */
export function GrowthRocketEasterEgg({ className = '' }: { className?: string }) {
  const reduced = useReducedMotion();
  const { recruiterMode } = useRecruiterMode();
  const [launching, setLaunching] = useState(false);
  const [showQuip, setShowQuip] = useState(false);
  const launchTimer = useRef<number | null>(null);
  const quipTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (launchTimer.current !== null) window.clearTimeout(launchTimer.current);
      if (quipTimer.current !== null) window.clearTimeout(quipTimer.current);
    };
  }, []);

  if (recruiterMode) {
    return null;
  }

  const triggerLaunch = () => {
    if (!reduced) {
      setLaunching(false);
      window.requestAnimationFrame(() => {
        setLaunching(true);
        if (launchTimer.current !== null) window.clearTimeout(launchTimer.current);
        launchTimer.current = window.setTimeout(() => setLaunching(false), 780);
      });
    }
    setShowQuip(true);
    if (quipTimer.current !== null) window.clearTimeout(quipTimer.current);
    quipTimer.current = window.setTimeout(() => setShowQuip(false), 2600);
  };

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={triggerLaunch}
        aria-label="Launch growth rocket note"
        title="Click for an experimentation reminder"
        className="inline-flex items-center justify-center w-8 h-8 rounded-[7px] border border-[#DAD4C4] bg-[#F5F2E9] hover:border-[#173F35] hover:bg-[#DCECE2]/65 transition-colors cursor-pointer"
      >
        <img
          src={assetUrl('assets/animations/growth-rocket.svg')}
          alt=""
          width={22}
          height={22}
          loading="lazy"
          decoding="async"
          className={`w-[22px] h-[22px] object-contain pointer-events-none ${
            launching && !reduced ? 'gl-rocket-launching' : ''
          }`}
        />
      </button>

      {showQuip && (
        <span
          role="status"
          aria-live="polite"
          className="absolute right-0 bottom-full mb-2 z-30 whitespace-nowrap rounded-[7px] bg-[#173F35] text-[#D7ED91] font-data text-[10.5px] font-bold px-2.5 py-1.5 border border-[#20231F] shadow-[2px_2px_0_rgba(32,35,31,0.16)]"
        >
          Hypothesize before launching.
        </span>
      )}
    </div>
  );
}

const PRINCIPLES = {
  goodhart: {
    label: "Goodhart's Law",
    rule: 'When a measure becomes a target, it ceases to be a good measure.',
    application: 'Pair every primary conversion or signup KPI with retention and unit-margin guardrails.',
  },
  hicks: {
    label: "Hick's Law",
    rule: 'Decision time rises with the number and complexity of choices.',
    application: 'Asking one goal question first shrinks first-session overload before the user hits the feed.',
  },
  survivorship: {
    label: 'Survivorship Bias',
    rule: 'Inspecting only retained users hides why the silent majority dropped off.',
    application: 'Audit onboarding abandonment and free-tier switchers—not just power users.',
  },
} as const;

export function LightbulbPrinciple({
  principle,
  tone = 'light',
  className = '',
}: {
  principle: keyof typeof PRINCIPLES;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const { recruiterMode } = useRecruiterMode();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const data = PRINCIPLES[principle];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className={`relative inline-flex ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-[7px] border font-data text-[11px] font-bold transition-colors cursor-pointer ${
          tone === 'dark'
            ? 'bg-[#112F27] border-[#F5D66E]/45 text-[#F5D66E] hover:border-[#D7ED91]'
            : 'bg-[#F5D66E]/45 border-[#4A3500]/25 text-[#4A3500] hover:border-[#173F35]'
        }`}
      >
        <img
          src={assetUrl('assets/icons/floating-lightbulb.svg')}
          alt=""
          width={16}
          height={16}
          loading="lazy"
          decoding="async"
          className={`w-4 h-4 object-contain shrink-0 pointer-events-none ${
            !recruiterMode ? 'ambient-anim gl-float-soft' : ''
          }`}
        />
        <span>{data.label}</span>
      </button>

      {open && (
        <div
          role="tooltip"
          className={`absolute left-0 sm:left-auto sm:right-0 bottom-full mb-2 z-30 w-[264px] max-w-[82vw] rounded-[10px] border p-3.5 shadow-[4px_4px_0_rgba(32,35,31,0.18)] text-left ${
            tone === 'dark'
              ? 'bg-[#FAF8F2] border-[#20231F] text-[#20231F]'
              : 'bg-[#173F35] border-[#20231F] text-[#F5F2E9]'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span
              className={`font-data text-[10.5px] font-bold uppercase ${
                tone === 'dark' ? 'text-[#173F35]' : 'text-[#D7ED91]'
              }`}
            >
              Growth Principle · {data.label}
            </span>
          </div>
          <p className="text-[12.5px] font-bold leading-snug mb-1.5">&ldquo;{data.rule}&rdquo;</p>
          <p
            className={`text-[11.5px] leading-relaxed ${
              tone === 'dark' ? 'text-[#565A52]' : 'text-[#C9D6CE]'
            }`}
          >
            {data.application}
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * GPU-accelerated reading progress bar using `transform: scaleX(...)` anchored left.
 */
export function ReadingProgressBar({
  variant = 'home',
  label = 'Page reading progress',
}: {
  variant?: 'home' | 'linkedin';
  label?: string;
}) {
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const top = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;
      setRatio(next);
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const barBg =
    variant === 'linkedin'
      ? 'bg-gradient-to-r from-[#173F35] to-[#1D56B8]'
      : 'bg-gradient-to-r from-[#173F35] via-[#1D56B8] to-[#D7ED91]';

  return (
    <div
      className="h-[2.5px] w-full bg-[#DAD4C4]/35 overflow-hidden pointer-events-none"
      role="progressbar"
      aria-valuenow={Math.round(ratio * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={`h-full w-full ${barBg} origin-left will-change-transform`}
        style={{ transform: `scaleX(${ratio.toFixed(4)})` }}
      />
    </div>
  );
}

const LICENSE_ROWS = [
  {
    name: 'Growth Lab Animation Pack (34 Original SVGs)',
    license: 'MIT License',
    notes:
      'Original handcrafted characters (Pip ×9), micro-animations (×12), icons (×6), editorial illustrations (×3), and stickers (×4) © 2026 Omprakash Rahangdale.',
  },
  {
    name: 'Case Study 01 Studio Illustrations',
    license: 'MIT License',
    notes: 'Bespoke inline React/SVG artwork inside apps/ai-subscription-paradox.',
  },
  {
    name: 'lucide-react (0.511.0)',
    license: 'ISC License',
    notes: 'Application UI icons only — excluded from the downloadable ZIP pack.',
  },
  {
    name: 'motion (12.x / 15.x), react (19.x), tailwindcss (4.x), vite (6.x), recharts (2.15.x)',
    license: 'MIT License',
    notes: 'Standard npm runtime & build dependencies (recharts used only in Case Study 01).',
  },
  {
    name: 'typescript (5.9.x)',
    license: 'Apache-2.0',
    notes: 'Static type-checking dev dependency.',
  },
  {
    name: 'Instrument Serif, Plus Jakarta Sans & JetBrains Mono',
    license: 'SIL OFL-1.1',
    notes: 'Loaded non-blockingly via Google Fonts CDN; font binaries are not bundled in ZIP.',
  },
] as const;

export function AssetLicensesDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="asset-licenses-title"
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#141619]/60 p-4 flex items-center justify-center"
        >
          <m.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[16px] bg-[#FAF8F2] border-[1.5px] border-[#20231F] p-5 sm:p-7 shadow-[6px_6px_0_rgba(32,35,31,0.22)]"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DAD4C4]">
              <div>
                <div className="inline-flex items-center gap-1.5 font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#173F35] mb-1">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Asset Licenses &amp; Attribution</span>
                </div>
                <h3
                  id="asset-licenses-title"
                  className="font-editorial text-[28px] leading-tight text-[#20231F]"
                >
                  Verified Open Licenses &amp; Pack Scope
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close asset licenses drawer"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[9px] border border-[#DAD4C4] bg-[#F5F2E9] text-[#20231F] hover:border-[#20231F] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-[13px] leading-relaxed text-[#20231F]">
              <p className="rounded-[10px] bg-[#DCECE2]/60 border border-[#173F35]/20 p-3.5 text-[#173F35]">
                <strong>Zero third-party illustration packs used.</strong> unDraw, Storyset, Open
                Doodles, Open Peeps, and LottieFiles community JSONs are deliberately excluded to
                preserve visual cohesion and clean MIT redistribution rights.
              </p>

              <div className="divide-y divide-[#DAD4C4] border border-[#DAD4C4] rounded-[10px] bg-[#F5F2E9] overflow-hidden">
                {LICENSE_ROWS.map((row) => (
                  <div key={row.name} className="p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-bold text-[#20231F]">{row.name}</div>
                      <p className="text-[12px] text-[#565A52] mt-0.5">{row.notes}</p>
                    </div>
                    <span className="font-data text-[10.5px] font-bold px-2 py-0.5 rounded bg-[#E6EEF9] text-[#1D56B8] border border-[#1D56B8]/25 shrink-0 self-start">
                      {row.license}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-[10px] bg-[#FCECE6]/55 border border-[#9E3E26]/25 p-3.5 text-[12px] text-[#20231F]">
                <strong className="text-[#9E3E26]">Strictly Excluded from ZIP:</strong> Personal
                portraits, Resume PDF, HubSpot / Udemy / Lemon Ideas certificates, and third-party
                corporate logos remain site-only verification artifacts.
              </div>
            </div>

            <div className="pt-4 border-t border-[#DAD4C4] flex flex-wrap items-center justify-between gap-3">
              <a
                href={assetUrl('assets/growth-lab-animation-pack.zip')}
                download="growth-lab-animation-pack.zip"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-[9px] bg-[#173F35] text-[#F5F2E9] text-[12.5px] font-bold hover:bg-[#112F27] transition-colors"
              >
                <Download className="w-4 h-4 text-[#D7ED91]" aria-hidden="true" />
                <span>Download Animation Pack (.zip)</span>
              </a>
              <span className="font-data text-[11px] text-[#565A52]">
                Source: ASSET_LICENSES.md · Verified Dec 2026
              </span>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Compact CTA banner to download the MIT-licensed Growth Lab SVG Animation Pack ZIP
 * and inspect Asset Licenses & Attribution.
 */
export function AssetPackBanner({ className = '' }: { className?: string }) {
  const [licensesOpen, setLicensesOpen] = useState(false);

  return (
    <>
      <div
        className={`rounded-[14px] border border-[#DAD4C4] bg-[#FAF8F2] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${className}`}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-[9px] bg-[#DCECE2] border border-[#173F35]/25 flex items-center justify-center shrink-0">
            <img
              src={assetUrl('assets/animations/data-particles.svg')}
              alt=""
              width={28}
              height={16}
              loading="lazy"
              decoding="async"
              className="w-7 h-4 object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <h3 className="text-[14.5px] font-extrabold text-[#20231F]">
                Growth Lab Animation Pack
              </h3>
              <span className="font-data text-[10.5px] font-bold px-2 py-0.5 rounded-[5px] bg-[#D7ED91] text-[#173F35] border border-[#173F35]/20">
                MIT · 34 Original SVGs · ~25 KiB
              </span>
            </div>
            <p className="text-[12.5px] text-[#565A52] leading-snug">
              Pure CSS-animated SVGs crafted for this portfolio—Pip character poses, toolkit icons,
              diagrams &amp; stickers. Zero Lottie/JS runtime required.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLicensesOpen(true)}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-[9px] border border-[#20231F]/25 bg-[#F5F2E9] text-[12.5px] font-bold text-[#20231F] hover:border-[#20231F] transition-colors cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4 text-[#173F35]" aria-hidden="true" />
            <span>Asset Licenses</span>
          </button>

          <a
            href={assetUrl('assets/growth-lab-animation-pack.zip')}
            download="growth-lab-animation-pack.zip"
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-[9px] bg-[#173F35] text-[#F5F2E9] text-[12.5px] font-bold hover:bg-[#112F27] transition-colors"
          >
            <Download className="w-4 h-4 text-[#D7ED91]" aria-hidden="true" />
            <span>Download ZIP</span>
          </a>
        </div>
      </div>

      <AssetLicensesDrawer open={licensesOpen} onClose={() => setLicensesOpen(false)} />
    </>
  );
}
