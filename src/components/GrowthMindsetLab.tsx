import { useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  EXPERIMENT_LIBRARY,
  MINDSET_STAGES,
  type ExperimentStage,
} from '../data/portfolioData';
import { useRecruiterMode } from '../utils/recruiterMode';
import { useOffscreenPause } from './growth-pack/GrowthPackWidgets';
import { PipCharacter, type PipPose } from './growth-pack/PipCharacter';
import {
  EDITORIAL_EASE,
  LabSectionHeader,
  SectionReveal,
  TACTILE_SPRING,
} from './MotionPrimitives';
import { assetUrl, navigateToRoute } from '../utils/routes';

const JOURNEY_LABELS: Record<string, string> = {
  discover: 'OBSERVE',
  understand: 'UNDERSTAND',
  hypothesize: 'HYPOTHESIZE',
  experiment: 'EXPERIMENT',
  measure: 'MEASURE',
  iterate: 'LEARN',
};

const JOURNEY_PIP_POSE: Record<string, PipPose> = {
  discover: 'observing',
  understand: 'researching',
  hypothesize: 'thinking',
  experiment: 'experimenting',
  measure: 'pointing',
  iterate: 'aha',
};

const STATUS_STYLE: Record<string, string> = {
  mint: 'bg-[#DCECE2] text-[#173F35] border-[#173F35]/25',
  cobalt: 'bg-[#E6EEF9] text-[#1D56B8] border-[#1D56B8]/30',
  amber: 'bg-[#F5D66E] text-[#4A3500] border-[#4A3500]/25',
  lavender: 'bg-[#DCD5F3] text-[#3B2B6E] border-[#3B2B6E]/25',
};

const EXP_FILTERS: Array<'All' | ExperimentStage> = [
  'All',
  'Acquisition',
  'Activation',
  'Retention',
  'Referral',
  'Monetization',
];

const STAGE_ACCENT: Record<ExperimentStage, string> = {
  Acquisition: 'text-[#173F35] border-[#173F35]/30 bg-[#DCECE2]/65',
  Activation: 'text-[#1D56B8] border-[#1D56B8]/30 bg-[#E6EEF9]/70',
  Retention: 'text-[#4A3500] border-[#4A3500]/25 bg-[#F5D66E]/45',
  Referral: 'text-[#3B2B6E] border-[#3B2B6E]/25 bg-[#DCD5F3]/60',
  Monetization: 'text-[#9E3E26] border-[#9E3E26]/30 bg-[#FCECE6]/70',
};

export function GrowthMindsetLab() {
  const reduced = useReducedMotion();
  const { recruiterMode } = useRecruiterMode();
  const { ref: sectionRef, inView } = useOffscreenPause<HTMLElement>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [highlightedFramework, setHighlightedFramework] = useState<string | null>(null);
  const [expFilter, setExpFilter] = useState<'All' | ExperimentStage>('All');
  const [expandedExpId, setExpandedExpId] = useState<string | null>('EXP-C');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const stage = MINDSET_STAGES[activeIndex];
  const animateAmbient = inView && !reduced && !recruiterMode;
  const progressFraction = activeIndex / Math.max(1, MINDSET_STAGES.length - 1);

  const filteredExperiments =
    expFilter === 'All'
      ? EXPERIMENT_LIBRARY
      : EXPERIMENT_LIBRARY.filter((exp) => exp.stage === expFilter);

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
    <section
      ref={sectionRef}
      data-in-view={inView ? 'true' : 'false'}
      id="mindset"
      className="scroll-mt-24 py-14 sm:py-18 border-b border-[#DAD4C4]"
    >
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <LabSectionHeader
            eyebrow="01 / GROWTH JOURNEY & EXPERIMENT LIBRARY"
            title="How I Break Down a Growth Problem"
            intro="Growth isn't a checklist of isolated tactics. Follow the connected drafting rail—OBSERVE through LEARN—then inspect seven original proposed experiment specs below."
          />

          {/* Connected Drafting-Rail Timeline (replaces 6 identical cards) */}
          <div className="mb-8">
            {/* Desktop calibrated SVG connector rail */}
            <div className="relative hidden lg:block h-10 mb-1" aria-hidden="true">
              <div className="absolute left-[8.33%] right-[8.33%] top-1/2 -translate-y-1/2 h-[2px] bg-[#DAD4C4]">
                <div
                  className="h-full bg-[#173F35] origin-left transition-transform duration-300 ease-out"
                  style={{ transform: `scaleX(${progressFraction.toFixed(4)})` }}
                />
              </div>

              {/* Calibrated tick marks */}
              <div className="absolute left-[8.33%] right-[8.33%] top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                {Array.from({ length: 21 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-px ${idx % 4 === 0 ? 'h-3.5 bg-[#173F35]/45' : 'h-2 bg-[#DAD4C4]'}`}
                  />
                ))}
              </div>

              {/* Traveling pulse halo on active station */}
              <m.span
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none"
                animate={{ left: `${8.333 + progressFraction * 83.333}%` }}
                transition={reduced ? { duration: 0 } : TACTILE_SPRING}
              >
                {animateAmbient && (
                  <span className="ambient-anim gl-station-ping absolute w-6 h-6 rounded-full bg-[#D7ED91]" />
                )}
                <span className="relative w-3.5 h-3.5 rounded-full bg-[#D7ED91] border-2 border-[#173F35]" />
              </m.span>
            </div>

            <div
              role="tablist"
              aria-label="Six-stage growth journey"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-2 gap-y-2 border-l-2 border-[#DAD4C4] pl-3 lg:border-l-0 lg:pl-0"
            >
              {MINDSET_STAGES.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                const railLabel = JOURNEY_LABELS[item.slug] ?? item.title.toUpperCase();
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
                    className={`relative min-h-[46px] px-2 py-2 lg:text-center text-left transition-colors cursor-pointer rounded-[6px] focus-visible:outline-2 focus-visible:outline-[#1D56B8] focus-visible:outline-offset-2 ${
                      isActive ? 'text-[#173F35]' : isPast ? 'text-[#20231F]' : 'text-[#565A52] hover:text-[#20231F]'
                    }`}
                  >
                    {isActive && (
                      <m.span
                        layoutId="mindset-active-ring"
                        transition={reduced ? { duration: 0 } : TACTILE_SPRING}
                        aria-hidden="true"
                        className="absolute inset-x-1 bottom-0 h-[2.5px] bg-[#173F35] rounded-full"
                      />
                    )}
                    <span
                      className={`block font-data text-[10.5px] font-bold tracking-[0.05em] ${
                        isActive ? 'text-[#1D56B8]' : isPast ? 'text-[#173F35]' : 'text-[#565A52]'
                      }`}
                    >
                      {item.number} · {railLabel}
                    </span>
                    <span className={`block text-[13.5px] mt-0.5 ${isActive ? 'font-extrabold' : 'font-semibold'}`}>
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Asymmetric 5/7 Editorial Stage Inspector (zero box-inside-box) */}
          <div className="border-t-[1.5px] border-[#20231F] pt-7 pb-4">
            <AnimatePresence mode="wait">
              <m.div
                key={stage.slug}
                id={`mindset-panel-${stage.slug}`}
                role="tabpanel"
                aria-labelledby={`mindset-tab-${stage.slug}`}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -5 }}
                transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start"
              >
                {/* Left: Stage Core Question + Lenses + Context-Aware Pip */}
                <div className="lg:col-span-5 lg:border-r lg:border-[#DAD4C4] lg:pr-8">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="font-data text-[11px] font-bold uppercase tracking-[0.06em] text-[#173F35]">
                      STAGE {stage.number} / 06 · {JOURNEY_LABELS[stage.slug] ?? stage.title.toUpperCase()}
                    </span>
                    <PipCharacter
                      pose={JOURNEY_PIP_POSE[stage.slug] ?? 'observing'}
                      size={44}
                      bubbleSide="left"
                      inView={inView}
                    />
                  </div>

                  <blockquote className="font-editorial text-[28px] sm:text-[34px] leading-[1.09] text-[#20231F]">
                    “{stage.question}”
                  </blockquote>

                  <div className="mt-6">
                    <div className="font-data text-[10.5px] uppercase tracking-[0.05em] text-[#565A52] mb-2">
                      Analytical Lenses
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {stage.frameworks.map((fw) => {
                        const selected = highlightedFramework === fw;
                        return (
                          <m.button
                            key={fw}
                            type="button"
                            whileTap={reduced ? undefined : { scale: 0.96 }}
                            onClick={() => setHighlightedFramework(selected ? null : fw)}
                            aria-pressed={selected}
                            className={`min-h-[36px] px-3 py-1.5 rounded-[6px] font-data text-[11px] font-semibold border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#1D56B8] text-[#F5F2E9] border-[#1D56B8]'
                                : 'bg-[#FAF8F2] text-[#20231F] border-[#DAD4C4] hover:border-[#173F35]'
                            }`}
                          >
                            {fw}
                          </m.button>
                        );
                      })}
                    </div>
                    {highlightedFramework && (
                      <p className="mt-2.5 text-[12px] text-[#1D56B8] font-medium">
                        Selected lens: <strong>{highlightedFramework}</strong> applied in{' '}
                        {stage.appliedIn}.
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: Concrete Evidence-Backed Application */}
                <div className="lg:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-data text-[10.5px] uppercase tracking-[0.05em] text-[#565A52]">
                        Applied Evidence
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] border font-data text-[10.5px] font-semibold ${STATUS_STYLE[stage.statusTone]}`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {stage.appliedIn} · {stage.statusLabel}
                        </span>
                      </span>
                    </div>

                    <h3 className="text-[20px] sm:text-[22px] font-extrabold text-[#20231F] leading-snug mb-3">
                      {stage.applicationTitle}
                    </h3>

                    <p className="text-[14.5px] sm:text-[15.5px] leading-[1.66] text-[#565A52] max-w-[64ch]">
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
                        className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-[7px] border border-[#DAD4C4] bg-[#FAF8F2] text-[12.5px] font-bold text-[#20231F] hover:border-[#20231F] cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectStage((activeIndex + 1) % MINDSET_STAGES.length)
                        }
                        className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-[7px] border border-[#DAD4C4] bg-[#FAF8F2] text-[12.5px] font-bold text-[#20231F] hover:border-[#20231F] cursor-pointer"
                      >
                        <span>Next Stage</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <a
                      href={targetHref}
                      onClick={handleOpenStageTarget}
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-[7px] bg-[#173F35] text-[12.5px] font-bold text-[#F5F2E9] hover:bg-[#112F27] transition-colors"
                    >
                      <span>
                        {stage.targetType === 'route-linkedin'
                          ? 'Open LinkedIn Case Study'
                          : stage.targetType === 'external-paradox'
                          ? 'Open AI Paradox Case Study'
                          : `Inspect in ${stage.appliedIn}`}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#D7ED91] shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Integrated Growth Experiment Library (7 Original Hypothetical Specs) */}
          <div id="experiment-library" className="scroll-mt-24 mt-10 pt-8 border-t border-[#DAD4C4]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-data text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#173F35]">
                    Proposed Experiment Library
                  </span>
                  <span className="font-data text-[10px] font-bold px-2 py-0.5 rounded-[4px] bg-[#FCECE6] text-[#9E3E26] border border-[#9E3E26]/30">
                    PROPOSED · NOT EXECUTED · ZERO INVENTED LIFTS
                  </span>
                </div>
                <h3 className="font-editorial text-[26px] sm:text-[31px] leading-[1.08] text-[#20231F]">
                  Seven Proposed Experiment Specs
                </h3>
              </div>

              {/* Sliding layoutId Stage Filter */}
              <div
                role="tablist"
                aria-label="Filter proposed experiments by growth stage"
                className="flex flex-wrap items-center gap-1 p-1 rounded-[8px] border border-[#DAD4C4] bg-[#FAF8F2]"
              >
                {EXP_FILTERS.map((cat) => {
                  const active = expFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setExpFilter(cat)}
                      className={`relative min-h-[34px] px-2.5 rounded-[6px] font-data text-[11px] font-bold cursor-pointer transition-colors ${
                        active ? 'text-[#F5F2E9]' : 'text-[#565A52] hover:text-[#20231F]'
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="exp-lib-pill"
                          transition={reduced || recruiterMode ? { duration: 0 } : TACTILE_SPRING}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-[6px] bg-[#173F35]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Open Hairline Experiment Ledger (zero repetitive card-soup) */}
            <div className="divide-y divide-[#DAD4C4] border-y border-[#DAD4C4]">
              <AnimatePresence mode="popLayout">
                {filteredExperiments.map((exp) => {
                  const isOpen = expandedExpId === exp.id;
                  return (
                    <m.article
                      key={exp.id}
                      layout={reduced || recruiterMode ? false : 'position'}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: reduced ? 0 : 0.2, ease: EDITORIAL_EASE }}
                      className="py-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedExpId(isOpen ? null : exp.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-1 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#1D56B8] rounded-[4px]"
                      >
                        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                          <span className="font-data text-[11px] font-bold text-[#565A52] shrink-0">
                            {exp.id}
                          </span>
                          <span
                            className={`font-data text-[10px] font-bold px-2 py-0.5 rounded-[4px] border shrink-0 ${STAGE_ACCENT[exp.stage]}`}
                          >
                            {exp.stage}
                          </span>
                          <span className="text-[14.5px] sm:text-[15.5px] font-extrabold text-[#20231F] group-hover:text-[#1D56B8] transition-colors">
                            {exp.title}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 font-data text-[11px] font-bold text-[#173F35] shrink-0">
                          <span>{isOpen ? 'Hide spec' : 'Inspect spec'}</span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <m.div
                            initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <dl className="mt-3 pt-3 border-t border-[#DAD4C4]/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-[12.5px] leading-relaxed">
                              <div>
                                <dt className="font-data text-[10px] font-bold uppercase tracking-[0.04em] text-[#565A52] mb-1">
                                  Problem &amp; Observation
                                </dt>
                                <dd className="text-[#20231F]">
                                  {exp.problem}{' '}
                                  <span className="text-[#565A52]">{exp.observation}</span>
                                </dd>
                              </div>
                              <div>
                                <dt className="font-data text-[10px] font-bold uppercase tracking-[0.04em] text-[#1D56B8] mb-1">
                                  Hypothesis &amp; Intervention
                                </dt>
                                <dd className="text-[#20231F]">
                                  <strong>{exp.hypothesis}</strong>{' '}
                                  <span className="text-[#565A52] block mt-1">{exp.intervention}</span>
                                </dd>
                              </div>
                              <div>
                                <dt className="font-data text-[10px] font-bold uppercase tracking-[0.04em] text-[#173F35] mb-1">
                                  Primary &amp; Guardrail Metrics
                                </dt>
                                <dd className="text-[#20231F]">
                                  <span className="block">
                                    <strong>Primary:</strong> {exp.primaryMetric}
                                  </span>
                                  <span className="block text-[#565A52] mt-1">
                                    <strong>Guardrail:</strong> {exp.guardrailMetric}
                                  </span>
                                </dd>
                              </div>
                              <div>
                                <dt className="font-data text-[10px] font-bold uppercase tracking-[0.04em] text-[#9E3E26] mb-1">
                                  Expected Learning &amp; Risk
                                </dt>
                                <dd className="text-[#20231F]">
                                  <span className="block">{exp.expectedLearning}</span>
                                  <span className="block text-[#9E3E26] mt-1">
                                    <strong>Risk:</strong> {exp.risk}
                                  </span>
                                </dd>
                              </div>
                            </dl>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </m.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
