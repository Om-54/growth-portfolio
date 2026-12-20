import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Download, Menu, X } from 'lucide-react';
import { PROJECT_META, SECTIONS } from '../data/meta';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function Header({
  activeSection,
  progress,
  onOpenSummary,
  importedCount,
}: {
  activeSection: string;
  progress: number;
  onOpenSummary: () => void;
  importedCount: number;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-[#F5F2E9]/92 backdrop-blur-md border-b border-[#DAD4C4]/70 transition-shadow duration-200 no-print ${
        scrolled ? 'shadow-[0_6px_22px_-14px_rgba(32,35,31,0.16)]' : ''
      }`}
    >
      <div className="editorial-container px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Subtle Back to Portfolio + Case Study Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
          <a
            href={PROJECT_META.portfolioUrl}
            title="Back to Omprakash Rahangdale's Portfolio"
            className="group hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#565A52] hover:text-[#173F35] transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Portfolio</span>
          </a>
          <span className="hidden sm:inline text-[#DAD4C4]" aria-hidden="true">
            /
          </span>
          <a
            href="#the-paradox"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('the-paradox');
            }}
            className="inline-flex items-center gap-2 min-w-0 group"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-6 h-6 shrink-0 transition-transform duration-200 group-hover:scale-105"
              fill="none"
            >
              <rect width="24" height="24" rx="6" fill="#173F35" />
              {/* Rising adoption trajectory (44% -> 84%) */}
              <path
                d="M6.8 11.4L16.4 6.6"
                stroke="#D7ED91"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="5.6"
                cy="12"
                r="1.9"
                fill="#173F35"
                stroke="#D7ED91"
                strokeWidth="1.75"
              />
              <circle cx="18" cy="5.8" r="2.3" fill="#D7ED91" />
              {/* Unresolved paid-conversion plateau */}
              <path
                d="M4.8 17.6H8.4M11 17.6H14.2"
                stroke="#F1A58C"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle
                cx="18"
                cy="17.6"
                r="2.1"
                fill="#173F35"
                stroke="#F1A58C"
                strokeWidth="1.75"
              />
            </svg>
            <span className="text-[14px] sm:text-[15px] font-bold tracking-tight text-[#20231F] group-hover:text-[#173F35] transition-colors truncate">
              <span className="min-[440px]:hidden">The AI Paradox</span>
              <span className="hidden min-[440px]:inline">The AI Subscription Paradox</span>
            </span>
          </a>
        </div>

        {/* Center: Clean Section Anchor Links with Animated Underline Marker */}
        <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-5 h-full">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(sec.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative h-full inline-flex items-center text-[12.5px] tracking-tight transition-colors ${
                  isActive
                    ? 'text-[#173F35] font-semibold'
                    : 'text-[#565A52] font-medium hover:text-[#20231F]'
                }`}
              >
                <span className="font-data text-[10px] text-[#173F35]/70 mr-1">{sec.number}</span>
                <span>{sec.navLabel}</span>
                {isActive && (
                  <motion.span
                    layoutId="header-active-marker"
                    transition={{ duration: reduced ? 0 : 0.18, ease: EDITORIAL_EASE }}
                    className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#173F35] rounded-t-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Fieldwork indicator + Summary Export + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          {importedCount > 0 && (
            <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded-[5px] bg-[#D7ED91] text-[#20231F] font-data text-[10.5px] font-semibold">
              n={importedCount}
            </span>
          )}

          <a
            href="../linkedin-user-growth/"
            className="hidden xl:inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1D56B8] hover:text-[#173F35] transition-colors px-2 py-1 rounded-[6px] hover:bg-[#EBE6D7]/70 whitespace-nowrap"
          >
            <span>LinkedIn Case Study →</span>
          </a>

          <button
            type="button"
            onClick={onOpenSummary}
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3.5 py-1.5 rounded-[8px] bg-[#173F35] text-[#F5F2E9] hover:bg-[#112F27] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-[#D7ED91]" />
            <span>Summary</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle section menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#20231F]/20 rounded-[8px] text-[#20231F] hover:border-[#20231F] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Lime-Forest Reading Progress Track */}
      <div
        className="h-[2.5px] w-full bg-transparent"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      >
        <div
          className="h-full bg-gradient-to-r from-[#173F35] to-[#D7ED91] transition-[width] duration-100 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: EDITORIAL_EASE }}
            aria-label="Mobile section navigation"
            className="lg:hidden overflow-hidden bg-[#F5F2E9] border-t border-[#DAD4C4]"
          >
            <div className="px-4 py-3 space-y-2">
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setMobileOpen(false);
                          setTimeout(() => scrollToSection(sec.id), 80);
                        }}
                        className={`flex items-center gap-2 py-2 px-2.5 text-xs rounded-[6px] transition-colors ${
                          isActive
                            ? 'bg-[#D7ED91] text-[#20231F] font-bold'
                            : 'text-[#565A52] hover:text-[#20231F] bg-[#EBE6D7]/55'
                        }`}
                      >
                        <span className="font-data text-[10px] text-[#173F35]">{sec.number}</span>
                        <span className="truncate">{sec.navLabel}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href={PROJECT_META.portfolioUrl}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173F35]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to portfolio</span>
                </a>
                <a
                  href="../linkedin-user-growth/"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D56B8] hover:underline"
                >
                  <span>LinkedIn Case Study →</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
