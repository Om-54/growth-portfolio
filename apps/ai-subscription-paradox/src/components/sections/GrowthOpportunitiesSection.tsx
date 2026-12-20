import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { CitationPopover } from '../CitationPopover';
import { EDITORIAL_EASE, SectionReveal } from '../MotionPrimitives';
import { BarrierScene, JourneyPathSVG } from '../illustrations/EditorialCharacters';
import { StorySticker } from '../illustrations/StickerSystem';
import { BARRIERS_AND_OPPORTUNITIES } from '../../data/barriersAndOpportunities';

const HYPOTHESES = [
  {
    id: 'affordability',
    num: '01',
    accent: '#F5D66E',
    scene: 'affordability' as const,
    question: 'Can students afford premium AI?',
    problem:
      'Flagship ₹1,950–₹2,399/mo subscriptions claim a steep share of student allowances, while even ₹399/mo competes with daily living costs [R10, R11, R12].',
    opportunity: 'Test usage-bounded student starter tiers and low-ticket prepaid passes.',
    metric: 'Contribution margin per eligible student',
    mappedIds: ['affordability', 'product-switching'],
  },
  {
    id: 'free-alternatives',
    num: '02',
    accent: '#DCECE2',
    scene: 'free-alternatives' as const,
    question: 'Is the free version already good enough?',
    problem:
      'When free chat covers ~80% of daily searches and summaries [R2], generic "10× higher cap" banners fail to prove why upgrading is worthwhile.',
    opportunity: 'Show concrete usage proof right before a real limit interrupts study.',
    metric: 'Incremental upgrade rate & Day-14 retention',
    mappedIds: ['free-alternatives', 'perceived-value'],
  },
  {
    id: 'seasonal-usage',
    num: '03',
    accent: '#F1A58C',
    scene: 'seasonal-usage' as const,
    question: 'Would a short exam pass help more than a monthly plan?',
    problem:
      'Coursework demand surges before exams and placements, then drops cleanly over breaks — making auto-renewing billing feel wasteful [R15, R16].',
    opportunity: 'Match pricing rhythm to exam weeks and final-year placement sprints.',
    metric: 'Repeat burst purchases per academic year',
    mappedIds: ['subscription-fatigue', 'seasonal-usage'],
  },
];

export function GrowthOpportunitiesSection() {
  const reduced = useReducedMotion();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="opportunities" className="scroll-mt-20 py-8 md:py-10 border-t border-[#20231F]/12">
      <SectionReveal>
        <SectionHeader
          stepIndex={2}
          threadLabel="Identifying the payment friction"
          title="Using AI is easy. Paying for it is a different decision."
          lede="Usage and habit form naturally at zero price. Paid conversion stalls because affordability, free substitutes, and exam timing pull against monthly billing."
          status="hypothesis"
        />

        {/* Animated Horizontal Student Journey Stage */}
        <div className="mb-7 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="font-data text-[11px] uppercase tracking-[0.04em] text-[#565A52]">
              Conceptual student journey (not a measured conversion funnel)
            </span>
            <StorySticker text="Free is hard to beat." tone="yellow" rotate={-1.5} delay={0.15} />
          </div>
          <JourneyPathSVG />
        </div>

        {/* Three Unboxed Editorial Broadsheet Columns (Distinct from Generic Rounded Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8">
          {HYPOTHESES.map((item) => {
            const isOpen = expandedId === item.id;
            const mapped = BARRIERS_AND_OPPORTUNITIES.filter((b) => item.mappedIds.includes(b.id));
            return (
              <article
                key={item.id}
                className="border-t-[3px] border-[#20231F] pt-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-editorial italic text-4xl leading-none text-[#173F35]">
                      {item.num}
                    </span>
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-[4px] border border-[#20231F]/20 text-[#20231F]"
                      style={{ backgroundColor: item.accent }}
                    >
                      Hypothesis to validate
                    </span>
                  </div>

                  {/* Unique Visual Metaphor per Hypothesis */}
                  <div className="my-3 h-28 px-2 flex items-center justify-center bg-[#EAE5D7]/55 rounded-[10px]">
                    <BarrierScene variant={item.scene} className="w-48 h-24" />
                  </div>

                  <h3 className="text-[19px] font-extrabold text-[#20231F] leading-snug mt-3 lg:min-h-[52px]">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#565A52]">{item.problem}</p>

                  <div className="mt-4 pt-3 border-t border-[#20231F]/12 space-y-1.5 text-xs">
                    <div>
                      <span className="font-bold text-[#173F35]">Growth opportunity: </span>
                      <span className="text-[#20231F] font-medium">{item.opportunity}</span>
                    </div>
                    <div>
                      <span className="font-data text-[11px] text-[#565A52]">
                        Metric: {item.metric}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expandable Underlying Evidence & Missing Fieldwork Details */}
                <div className="mt-4 pt-3 border-t border-[#20231F]/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#173F35] hover:underline cursor-pointer"
                  >
                    <span>
                      {isOpen ? 'Hide underlying barriers' : 'Explore evidence & gaps'}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.24, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 space-y-2.5 text-xs leading-relaxed">
                          {mapped.map((b) => (
                            <div
                              key={b.id}
                              className="bg-[#DCECE2]/55 border-l-2 border-[#173F35] p-3 rounded-r-[6px]"
                            >
                              <div className="font-bold text-[#20231F] flex flex-wrap items-center gap-1.5">
                                <span>{b.barrier}</span>
                                {b.evidenceSourceIds.map((sid) => (
                                  <CitationPopover key={sid} id={sid} />
                                ))}
                              </div>
                              <p className="text-[#565A52] mt-1">{b.supportingEvidence}</p>
                              <p className="text-[#7A2B16] mt-1.5 font-medium">
                                Still to test: {b.evidenceRequired}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            );
          })}
        </div>
      </SectionReveal>
    </section>
  );
}
