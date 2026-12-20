import { useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';
import { assetUrl, navigateToRoute, routeHref, type PortfolioRoute } from '../utils/routes';
import { AssetLicensesDrawer } from './growth-pack/GrowthPackWidgets';
import { PipCharacter } from './growth-pack/PipCharacter';
import { LabSectionHeader, SectionReveal } from './MotionPrimitives';

type CopyStatus = 'idle' | 'copied' | 'manual';

export function ContactFooter({ currentRoute }: { currentRoute: PortfolioRoute }) {
  const reduced = useReducedMotion();
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [licensesOpen, setLicensesOpen] = useState(false);
  const emailDisplayRef = useRef<HTMLDivElement>(null);

  const selectVisibleEmail = () => {
    const el = emailDisplayRef.current;
    if (!el || typeof window === 'undefined') return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const legacyExecCopy = (text: string): boolean => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyEmail = async () => {
    let copied = false;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(CANDIDATE_PROFILE.email);
        copied = true;
      } catch {
        copied = legacyExecCopy(CANDIDATE_PROFILE.email);
      }
    } else {
      copied = legacyExecCopy(CANDIDATE_PROFILE.email);
    }

    if (copied) {
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2600);
    } else {
      selectVisibleEmail();
      setCopyStatus('manual');
      window.setTimeout(() => setCopyStatus('idle'), 4000);
    }
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer id="contact" className="scroll-mt-24 bg-[#EBE6D7]/55 pt-14 sm:pt-18 pb-10">
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <LabSectionHeader
            eyebrow="08 / CONNECT"
            title="Open to Growth Associate & Product Growth Internship conversations."
            intro="If your team needs an early-career builder who turns user friction into testable hypotheses, models basic unit economics, and ships outreach assets—email works best."
          />

          {/* 2-Column Editorial Contact Directory (replaces generic 6-card grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#DAD4C4] items-start">
            {/* Left: Oversized Email Display + Primary CTAs */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#173F35] mb-2">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Direct Email · Fastest Response</span>
                </div>
                <a
                  ref={emailDisplayRef as unknown as React.RefObject<HTMLAnchorElement>}
                  href={`mailto:${CANDIDATE_PROFILE.email}`}
                  className="font-editorial text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.08] text-[#20231F] hover:text-[#173F35] hover:underline break-all select-all inline-block"
                >
                  {CANDIDATE_PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CANDIDATE_PROFILE.email}`}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-[9px] bg-[#173F35] text-[#F5F2E9] text-[13.5px] font-bold hover:bg-[#112F27] transition-colors shadow-[3px_3px_0_rgba(32,35,31,0.12)]"
                >
                  <span>Discuss a Growth Opportunity</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D7ED91]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 min-h-[46px] px-4 rounded-[9px] border-[1.5px] border-[#20231F]/30 bg-[#FAF8F2] text-[13px] font-bold text-[#20231F] hover:border-[#20231F] cursor-pointer"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="w-4 h-4 text-[#173F35]" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : copyStatus === 'manual' ? (
                    <>
                      <Copy className="w-4 h-4 text-[#9E3E26]" aria-hidden="true" />
                      <span>Press Ctrl/Cmd+C</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#565A52]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite" className="sr-only">
                {copyStatus === 'copied'
                  ? `Copied ${CANDIDATE_PROFILE.email} to clipboard.`
                  : copyStatus === 'manual'
                  ? `Clipboard unavailable. Selected ${CANDIDATE_PROFILE.email}; press Control+C or Command+C to copy.`
                  : ''}
              </div>

              <p className="font-data text-[11.5px] text-[#565A52] leading-relaxed">
                Available for early-career Growth Associate, Product Growth Intern &amp; Growth
                Marketing roles · B.Tech Electronics &amp; CV, YCCE Nagpur (Expected July 2027).
              </p>
            </div>

            {/* Right: Crisp Hairline Directory */}
            <div className="lg:col-span-6 divide-y divide-[#DAD4C4] border-y border-[#DAD4C4]">
              <a
                href={CANDIDATE_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="w-4 h-4 text-[#1D56B8] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block font-data text-[10px] uppercase text-[#565A52]">LinkedIn</span>
                    <span className="block text-[14px] font-bold text-[#20231F] group-hover:text-[#1D56B8] truncate">
                      linkedin.com/in/omprakashrahangdale
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#565A52] group-hover:text-[#1D56B8] shrink-0" aria-hidden="true" />
              </a>

              <a
                href={CANDIDATE_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Github className="w-4 h-4 text-[#173F35] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block font-data text-[10px] uppercase text-[#565A52]">GitHub</span>
                    <span className="block text-[14px] font-bold text-[#20231F] group-hover:text-[#173F35]">
                      github.com/Om-54
                    </span>
                  </div>
                </div>
                <span className="font-data text-[11px] text-[#565A52] shrink-0 hidden sm:inline">
                  ai-subscription-paradox · React &amp; Python builds
                </span>
              </a>

              <a
                href={CANDIDATE_PROFILE.phoneHref}
                className="py-3.5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-[#173F35] shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block font-data text-[10px] uppercase text-[#565A52]">Phone / WhatsApp</span>
                    <span className="block font-data text-[14px] font-bold text-[#20231F] group-hover:text-[#173F35]">
                      {CANDIDATE_PROFILE.phone}
                    </span>
                  </div>
                </div>
                <span className="font-data text-[11px] text-[#565A52] shrink-0">IST Hours</span>
              </a>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <MapPin className="w-4 h-4 text-[#173F35] shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block font-data text-[10px] uppercase text-[#565A52]">Location &amp; Mode</span>
                    <span className="block text-[14px] font-bold text-[#20231F]">
                      Nagpur, India (IST / UTC+5:30)
                    </span>
                  </div>
                </div>
                <span className="font-data text-[11px] text-[#173F35] shrink-0">Remote · Hybrid · Reloc</span>
              </div>

              <a
                href={assetUrl(CANDIDATE_PROFILE.resumePath)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-4 h-4 text-[#173F35] shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block font-data text-[10px] uppercase text-[#565A52]">Resume Document</span>
                    <span className="block text-[14px] font-bold text-[#173F35] group-hover:underline">
                      View My Growth Resume (PDF)
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#173F35] shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Epistemic Colophon */}
          <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-[12px] text-[#565A52]">
            <div className="flex items-start sm:items-center gap-3 max-w-2xl">
              <PipCharacter
                pose={copyStatus === 'copied' ? 'celebrating' : 'signoff'}
                size={48}
                bubbleSide="right"
              />
              <p className="leading-relaxed">
                <strong className="text-[#20231F]">The Growth Lab · Omprakash Rahangdale</strong> —
                Every claim is separated into Verified Execution, Secondary Research, Proposed
                Experiments, or Hypothetical Models.
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2 font-data text-[11.5px] font-bold">
              <a
                href={routeHref('home')}
                onClick={(e) => {
                  e.preventDefault();
                  if (currentRoute !== 'home') {
                    navigateToRoute('home', { reducedMotion: Boolean(reduced) });
                  } else {
                    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
                  }
                }}
                className="min-h-[36px] inline-flex items-center text-[#20231F] hover:text-[#173F35] hover:underline"
              >
                Home
              </a>
              <a
                href={routeHref('linkedin')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToRoute('linkedin', { reducedMotion: Boolean(reduced) });
                }}
                className="min-h-[36px] inline-flex items-center text-[#1D56B8] hover:underline"
              >
                LinkedIn Case Study
              </a>
              <a
                href={assetUrl('case-studies/ai-subscription-paradox/')}
                className="min-h-[36px] inline-flex items-center text-[#173F35] hover:underline"
              >
                AI Subscription Paradox
              </a>
              <a
                href={assetUrl('assets/growth-lab-animation-pack.zip')}
                download="growth-lab-animation-pack.zip"
                className="min-h-[36px] inline-flex items-center text-[#173F35] hover:underline"
              >
                Animation Pack (.zip)
              </a>
              <button
                type="button"
                onClick={() => setLicensesOpen(true)}
                className="min-h-[36px] inline-flex items-center text-[#565A52] hover:text-[#20231F] hover:underline cursor-pointer"
              >
                Asset Licenses
              </button>
              <button
                type="button"
                onClick={scrollToTop}
                className="min-h-[36px] inline-flex items-center gap-1 px-2.5 rounded-[7px] border border-[#DAD4C4] bg-[#FAF8F2] text-[#20231F] hover:border-[#173F35] cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </SectionReveal>
      </div>

      <AssetLicensesDrawer open={licensesOpen} onClose={() => setLicensesOpen(false)} />
    </footer>
  );
}
