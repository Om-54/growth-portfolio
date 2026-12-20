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
            eyebrow="07 / CONNECT"
            title="Let's find the next growth opportunity."
            intro="Looking for an early-career Growth Associate, Product Growth intern, or Growth Marketing generalist who thinks in funnels, models unit economics, and ships creative work fast? Let's talk."
          />

          {/* Verified Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {/* Email Card with Copy + Mailto */}
            <div className="specimen-card p-5 bg-[#FAF8F2] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase text-[#173F35] mb-2">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Direct Email</span>
                </div>
                <div
                  ref={emailDisplayRef}
                  className="font-data text-[14.5px] font-bold text-[#20231F] break-all select-all"
                >
                  {CANDIDATE_PROFILE.email}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#DAD4C4] space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${CANDIDATE_PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-[8px] bg-[#173F35] text-[#F5F2E9] text-[12.5px] font-bold hover:bg-[#112F27] transition-colors"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-[8px] border border-[#20231F]/25 bg-[#F5F2E9] text-[12.5px] font-bold text-[#20231F] hover:border-[#20231F] cursor-pointer"
                  >
                    {copyStatus === 'copied' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#173F35]" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : copyStatus === 'manual' ? (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#9E3E26]" aria-hidden="true" />
                        <span>Press Ctrl/Cmd+C</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#565A52]" aria-hidden="true" />
                        <span>Copy</span>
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
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={CANDIDATE_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card p-5 bg-[#FAF8F2] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase text-[#1D56B8] mb-2">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </div>
                <div className="text-[15px] font-extrabold text-[#20231F] group-hover:text-[#1D56B8] transition-colors break-all">
                  linkedin.com/in/omprakashrahangdale
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DAD4C4] flex items-center justify-between text-[12.5px] font-bold text-[#1D56B8]">
                <span>Open Profile</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={CANDIDATE_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card p-5 bg-[#FAF8F2] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase text-[#173F35] mb-2">
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </div>
                <div className="text-[15px] font-extrabold text-[#20231F] group-hover:text-[#173F35] transition-colors">
                  github.com/Om-54
                </div>
                <p className="mt-1 text-[12.5px] text-[#565A52]">
                  ai-subscription-paradox · muleguard · Python &amp; React builds
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DAD4C4] flex items-center justify-between text-[12.5px] font-bold text-[#173F35]">
                <span>View Repositories</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </a>

            {/* Phone Card */}
            <a
              href={CANDIDATE_PROFILE.phoneHref}
              className="editorial-card p-5 bg-[#FAF8F2] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase text-[#173F35] mb-2">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Phone</span>
                </div>
                <div className="font-data text-[16px] font-bold text-[#20231F] group-hover:text-[#173F35]">
                  {CANDIDATE_PROFILE.phone}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DAD4C4] text-[12.5px] font-bold text-[#565A52]">
                Call / WhatsApp (IST Hours)
              </div>
            </a>

            {/* Location & Availability Card */}
            <div className="editorial-card p-5 bg-[#FAF8F2] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase text-[#173F35] mb-2">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Location &amp; Availability</span>
                </div>
                <div className="text-[15px] font-extrabold text-[#20231F]">
                  Nagpur, India (IST / UTC+5:30)
                </div>
                <p className="mt-1 text-[12.5px] text-[#565A52]">
                  Open to Remote, Hybrid, or Relocation · Graduating July 2027
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DAD4C4] flex items-center gap-2 font-data text-[11px] font-semibold text-[#173F35]">
                <span className="w-2 h-2 rounded-full bg-[#173F35]" aria-hidden="true" />
                <span>Growth Internships &amp; Early-Career Roles</span>
              </div>
            </div>

            {/* Resume PDF Card */}
            <a
              href={assetUrl(CANDIDATE_PROFILE.resumePath)}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card p-5 bg-[#DCECE2]/45 border-[#173F35]/25 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-2 font-data text-[11px] font-bold uppercase text-[#173F35] mb-2">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Resume Document</span>
                </div>
                <div className="text-[15px] font-extrabold text-[#20231F] group-hover:text-[#173F35]">
                  Download Resume (PDF)
                </div>
                <p className="mt-1 text-[12.5px] text-[#565A52]">
                  Full education, campus leadership, hackathon &amp; Lemon Ideas deliverables.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DAD4C4] flex items-center justify-between text-[12.5px] font-bold text-[#173F35]">
                <span>Open PDF</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </a>
          </div>

          {/* Epistemic Colophon */}
          <div className="pt-6 border-t border-[#DAD4C4] flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-[12px] text-[#565A52]">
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
