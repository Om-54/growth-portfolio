import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Briefcase, FileText, Menu, X } from 'lucide-react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';
import { useRecruiterMode } from '../utils/recruiterMode';
import { ReadingProgressBar } from './growth-pack/GrowthPackWidgets';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { assetUrl, navigateToRoute, routeHref, type PortfolioRoute } from '../utils/routes';

const NAV_LINKS = [
  { label: 'Growth Mindset', hash: '#mindset' },
  { label: 'Toolkit', hash: '#toolkit' },
  { label: 'Playground', hash: '#playground' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Case Studies', hash: '#case-studies' },
] as const;

export function PortfolioHeader({ currentRoute }: { currentRoute: PortfolioRoute }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { recruiterMode, toggleRecruiterMode } = useRecruiterMode();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (currentRoute !== 'home') {
      navigateToRoute('home', { hash, reducedMotion: Boolean(reduced) });
      return;
    }
    const id = hash.replace(/^#/, '');
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', hash);
    }, 30);
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    if (currentRoute !== 'home') {
      navigateToRoute('home', { reducedMotion: Boolean(reduced) });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', routeHref('home'));
    }
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Slim Availability Hairline Strip */}
      <div className="bg-[#173F35] text-[#F5F2E9] border-b border-[#112F27]">
        <div className="lab-container px-4 sm:px-6 lg:px-10 min-h-[38px] py-1 flex items-center justify-between gap-3 text-[11px] font-data">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#D7ED91] shrink-0"
              aria-hidden="true"
            />
            <span className="sm:hidden leading-snug whitespace-nowrap">
              Open to Growth · Remote / Hybrid
            </span>
            <span className="hidden sm:inline truncate">{CANDIDATE_PROFILE.availability}</span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={routeHref('home', '#case-studies')}
              onClick={(e) => handleAnchorClick(e, '#case-studies')}
              className="hidden md:inline-flex items-center gap-1 text-[#D7ED91] hover:underline shrink-0"
            >
              <span>Method: Verified vs. Proposed</span>
            </a>
            <button
              type="button"
              onClick={toggleRecruiterMode}
              aria-pressed={recruiterMode}
              className={`hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 my-[-4px] rounded-[6px] font-data text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap border ${
                recruiterMode
                  ? 'bg-[#D7ED91] text-[#20231F] border-[#D7ED91]'
                  : 'bg-[#112F27] text-[#F5F2E9] border-[#F5F2E9]/25 hover:border-[#D7ED91] hover:text-[#D7ED91]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{recruiterMode ? 'Exit Fast-Track' : 'Recruiter Mode'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <div
        className={`bg-[#F5F2E9]/95 backdrop-blur-sm border-b border-[#DAD4C4] transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_6px_24px_-14px_rgba(32,35,31,0.18)]' : ''
        }`}
      >
        <div className="lab-container px-4 sm:px-6 lg:px-10 h-[62px] flex items-center justify-between gap-3">
          {/* Brand Lockup */}
          <a
            href={routeHref('home')}
            onClick={handleBrandClick}
            className="inline-flex items-center gap-2.5 min-w-0 group"
          >
            <img
              src={assetUrl(CANDIDATE_PROFILE.avatarPath)}
              alt="Omprakash Rahangdale avatar"
              width={36}
              height={36}
              fetchPriority="high"
              decoding="async"
              className="w-9 h-9 rounded-[8px] border border-[#20231F] object-cover shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="flex flex-col min-w-0 leading-tight">
              <span className="text-[15px] font-extrabold tracking-tight text-[#20231F] group-hover:text-[#173F35] transition-colors truncate">
                {CANDIDATE_PROFILE.brandName}
              </span>
              <span className="font-data text-[11px] text-[#565A52] truncate">
                {CANDIDATE_PROFILE.name}
              </span>
            </span>
          </a>

          {/* Center 5-Link Navigation (Desktop) */}
          <nav aria-label="Primary portfolio navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.hash}
                href={routeHref('home', item.hash)}
                onClick={(e) => handleAnchorClick(e, item.hash)}
                className="text-[13px] font-semibold text-[#565A52] hover:text-[#173F35] transition-colors py-2 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={assetUrl(CANDIDATE_PROFILE.resumePath)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-[9px] border border-[#20231F]/25 bg-[#FAF8F2] text-[12.5px] font-bold text-[#20231F] hover:border-[#20231F] transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-[#173F35]" aria-hidden="true" />
              <span>Resume (PDF)</span>
            </a>
            <a
              href={routeHref('home', '#contact')}
              onClick={(e) => handleAnchorClick(e, '#contact')}
              className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-4 rounded-[9px] bg-[#173F35] text-[#F5F2E9] text-[12.5px] font-bold hover:bg-[#112F27] transition-colors whitespace-nowrap"
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[9px] border border-[#20231F]/25 bg-[#FAF8F2] text-[#20231F] hover:border-[#20231F] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <m.nav
              initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
              aria-label="Mobile portfolio navigation"
              className="lg:hidden overflow-hidden border-t border-[#DAD4C4] bg-[#F5F2E9]"
            >
              <div className="px-4 py-4 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    toggleRecruiterMode();
                    setMobileOpen(false);
                  }}
                  aria-pressed={recruiterMode}
                  className={`w-full flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-[8px] border text-[13px] font-bold cursor-pointer ${
                    recruiterMode
                      ? 'bg-[#D7ED91] text-[#20231F] border-[#20231F]'
                      : 'bg-[#173F35] text-[#F5F2E9] border-[#173F35]'
                  }`}
                >
                  <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{recruiterMode ? 'Exit Fast-Track' : 'Recruiter Mode'}</span>
                </button>

                <div className="grid grid-cols-1 gap-1.5">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.hash}
                      href={routeHref('home', item.hash)}
                      onClick={(e) => handleAnchorClick(e, item.hash)}
                      className="flex items-center justify-between min-h-[44px] px-3.5 rounded-[8px] bg-[#FAF8F2] border border-[#DAD4C4] text-[14px] font-semibold text-[#20231F] hover:border-[#173F35]"
                    >
                      <span>{item.label}</span>
                      <span className="font-data text-[11px] text-[#565A52]">Jump ↓</span>
                    </a>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#DAD4C4] space-y-2">
                  <div className="font-data text-[11px] uppercase tracking-[0.06em] text-[#565A52]">
                    Direct Case Studies
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <a
                      href={assetUrl('case-studies/ai-subscription-paradox/')}
                      className="flex items-center justify-between min-h-[44px] px-3.5 rounded-[8px] bg-[#DCECE2]/65 border border-[#173F35]/25 text-[13px] font-bold text-[#173F35]"
                    >
                      <span>01 AI Subscription Paradox</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                    <a
                      href={routeHref('linkedin')}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileOpen(false);
                        navigateToRoute('linkedin', { reducedMotion: Boolean(reduced) });
                      }}
                      className="flex items-center justify-between min-h-[44px] px-3.5 rounded-[8px] bg-[#E6EEF9] border border-[#1D56B8]/30 text-[13px] font-bold text-[#1D56B8]"
                    >
                      <span>02 LinkedIn Growth Study</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={assetUrl(CANDIDATE_PROFILE.resumePath)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[8px] border border-[#20231F] bg-[#FAF8F2] text-[13px] font-bold text-[#20231F]"
                  >
                    <FileText className="w-4 h-4 text-[#173F35]" aria-hidden="true" />
                    <span>Resume PDF</span>
                  </a>
                  <a
                    href={routeHref('home', '#contact')}
                    onClick={(e) => handleAnchorClick(e, '#contact')}
                    className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-[8px] bg-[#173F35] text-[#F5F2E9] text-[13px] font-bold"
                  >
                    Get in Touch
                  </a>
                </div>
              </div>
            </m.nav>
          )}
        </AnimatePresence>

        {/* GPU-accelerated Reading Progress Bar along bottom hairline */}
        <ReadingProgressBar variant="home" label="Portfolio reading progress" />
      </div>
    </header>
  );
}
