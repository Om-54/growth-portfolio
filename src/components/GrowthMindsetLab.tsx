import { useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { MINDSET_STAGES } from '../data/portfolioData';
import { EDITORIAL_EASE, LabSectionHeader, SectionReveal } from './MotionPrimitives';
import { assetUrl, navigateToRoute } from '../utils/routes';

const STATUS_STYLE: Record<string, string> = {
  mint: 'bg-[#DCECE2] text-[#173F35] border-[#173F35]/25',
  cobalt: 'bg-[#E6EEF9] text-[#1D56B8] border-[#1D56B8]/30',
  amber: 'bg-[#F5D66E] text-[#4A3500] border-[#4A3500]/25',
  lavender: 'bg-[#DCD5F3] text-[#3B2B6E] border-[#3B2B6E]/25',
};

export function GrowthMindsetLab() {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [highlightedFramework, setHighlightedFramework] = useState<string | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const stage = MINDSET_STAGES[activeIndex];

  const handleSelectStage = (idx: number, moveFocus = false) => {
    setActiveIndex(idx);
    setHighlightedFramework(null);
    if (moveFocus) {
      window.requestAnimationFrame(() => {
        tabRefs.current[idx]?.focus();
      });
    }
  };

  const handleKeyNav = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % MINDSET_STAGES.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + MINDSET_STAGES.length) % MINDSET_STAGES.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = MINDSET_STAGES.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      handleSelectStage(nextIdx, true);
    }
  };

  const handleOpenStageTarget = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (stage.targetType === 'route-linkedin') {
      e.preventDefault();
      navigateToRoute('linkedin', { reducedMotion: Boolean(reduced) });
    } else if (stage.targetType === 'anchor') {
      e.preventDefault();
      const id = stage.targetHref.replace('#', '');
      document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const targetHref =
    stage.targetType === 'route-linkedin'
      ? assetUrl('case-studies/linkedin-user-growth/')
      : stage.targetType === 'external-paradox'
      ? assetUrl(stage.targetHref)
      : stage.targetHref;

  return (
    <section id="mindset" className="scroll-mt-24 py-14 sm:py-18 border-b border-[#DAD4C4]">
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <LabSectionHeader
            eyebrow="01 / MENTAL MODEL"
            title="How I Break Down a Growth Problem"
            intro="Growth isn't a collection of isolated tactics. It is a repeatable loop of finding where value leaks, testing why behavior stalls, and verifying whether the math still works after real costs."
          />

          {/* 6-Stage Stepper Rail */}
          <div
            role="tablist"
            aria-label="Six-stage growth problem-solving model"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6"
          >
            {MINDSET_STAGES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.slug}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  tabIndex={isActive ? 0 : -1}
                  aria-selected={isActive}
                  aria-controls={`mindset-panel-${item.slug}`}
                  id={`mindset-tab-${item.slug}`}
                  onClick={() => handleSelectStage(idx)}
                  onKeyDown={(e) => handleKeyNav(e, idx)}
                  className={`min-h-[48px] px-3 py-2.5 rounded-[10px] border text-left transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'border-[#20231F] bg-[#173F35] text-[#F5F2E9] shadow-[2px_2px_0_rgba(32,35,31,0.16)]'
                      : 'border-[#DAD4C4] bg-[#FAF8F2] text-[#20231F] hover:border-[#173F35]'
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className={`font-data text-[11px] font-bold ${
                        isActive ? 'text-[#D7ED91]' : 'text-[#565A52]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="text-[13px] font-extrabold truncate">{item.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Inspector Card */}
          <div className="specimen-card p-5 sm:p-7 lg:p-8">
            <AnimatePresence mode="wait">
              <m.div
                key={stage.slug}
                id={`mindset-panel-${stage.slug}`}
                role="tabpanel"
                aria-labelledby={`mindset-tab-${stage.slug}`}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: reduced ? 0 : 0.2, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
              >
                {/* Left: Stage Core Question + Frameworks */}
                <div className="lg:col-span-5 lg:border-r lg:border-[#DAD4C4] lg:pr-7">
                  <div className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#173F35] mb-2">
                    STAGE {stage.number} / 06 · {stage.title.toUpperCase()}
                  </div>

                  <blockquote className="font-editorial text-[26px] sm:text-[31px] leading-[1.12] text-[#20231F]">
                    “{stage.question}”
                  </blockquote>

                  <div className="mt-6">
                    <div className="font-data text-[11px] uppercase tracking-[0.05em] text-[#565A52] mb-2.5">
                      Integrated Frameworks Used
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {stage.frameworks.map((fw) => {
                        const selected = highlightedFramework === fw;
                        return (
                          <button
                            key={fw}
                            type="button"
                            onClick={() => setHighlightedFramework(selected ? null : fw)}
                            aria-pressed={selected}
                            className={`min-h-[36px] px-3 py-1.5 rounded-[7px] font-data text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#1D56B8] text-[#F5F2E9] border-[#1D56B8]'
                                : 'bg-[#EBE6D7]/70 text-[#20231F] border-[#DAD4C4] hover:border-[#173F35]'
                            }`}
                          >
                            {fw}
                          </button>
                        );
                      })}
                    </div>
                    {highlightedFramework && (
                      <p className="mt-2.5 text-[12px] text-[#1D56B8] font-medium">
                        Selected lens: <strong>{highlightedFramework}</strong> applied directly in{' '}
                        {stage.appliedIn}.
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: Concrete Evidence-Backed Application */}
                <div className="lg:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-data text-[11px] uppercase tracking-[0.05em] text-[#565A52]">
                        Concrete Application
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] border font-data text-[11px] font-semibold ${STATUS_STYLE[stage.statusTone]}`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          Applied in: {stage.appliedIn} · {stage.statusLabel}
                        </span>
                      </span>
                    </div>

                    <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#20231F] leading-snug mb-3">
                      {stage.applicationTitle}
                    </h3>

                    <p className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#565A52]">
                      {stage.applicationText}
                    </p>
                  </div>

                  {/* Stage Footer Controls */}
                  <div className="mt-6 pt-4 border-t border-[#DAD4C4] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectStage(
                            (activeIndex - 1 + MINDSET_STAGES.length) % MINDSET_STAGES.length,
                          )
                        }
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-[8px] border border-[#DAD4C4] bg-[#F5F2E9] text-[12.5px] font-bold text-[#20231F] hover:border-[#20231F] cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectStage((activeIndex + 1) % MINDSET_STAGES.length)
                        }
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-[8px] border border-[#DAD4C4] bg-[#F5F2E9] text-[12.5px] font-bold text-[#20231F] hover:border-[#20231F] cursor-pointer"
                      >
                        <span>Next Stage</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <a
                      href={targetHref}
                      onClick={handleOpenStageTarget}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-[8px] bg-[#DCECE2] border border-[#173F35]/25 text-[12.5px] font-bold text-[#173F35] hover:bg-[#D7ED91] transition-colors"
                    >
                      <span>Inspect in {stage.appliedIn}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
