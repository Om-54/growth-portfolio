import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Search,
  UserCheck,
} from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { EditorialDrawer, EDITORIAL_EASE, SectionReveal } from '../MotionPrimitives';
import { ClosingResearcherScene } from '../illustrations/EditorialCharacters';
import {
  AARRR_MODEL,
  CRITICAL_DISCUSSION_POINTS,
  NORTH_STAR,
  ROADMAP_90_DAYS,
} from '../../data/growthStrategy';
import { ASSUMPTIONS_REGISTER, PROJECT_META, RESEARCH_CHANGELOG } from '../../data/meta';
import { REFERENCES } from '../../data/references';

const STRATEGIC_RECS = [
  {
    num: '01',
    accent: '#DCECE2',
    badgeClass: 'text-[#173F35]',
    title: 'Test flexible access before permanently lowering subscription prices.',
    detail:
      'Academic demand clusters sharply around exams and placements. Non-renewing short passes could convert peak usage without permanently discounting monthly plans.',
  },
  {
    num: '02',
    accent: '#F5D66E',
    badgeClass: 'text-[#4A3500]',
    title: 'Validate student willingness to pay through primary research.',
    detail:
      'Public secondary data cannot distinguish expiring promotional accounts from self-funded payers or establish credible student price bands.',
  },
  {
    num: '03',
    accent: '#DCD5F3',
    badgeClass: 'text-[#3B2B6E]',
    title: 'Evaluate contribution margin, not conversion alone.',
    detail:
      'Every extra paying student consumes AI inference compute. Lower-priced tiers create durable business value only when profit after serving cost increases.',
  },
];

function RoadmapSymbol({ kind }: { kind: 'validate' | 'experiment' | 'evaluate' }) {
  if (kind === 'validate') {
    return (
      <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="9" fill="#F5D66E" stroke="#20231F" strokeWidth="1.7" />
        <path d="M23 23l7 7" stroke="#20231F" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'experiment') {
    return (
      <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
        <path
          d="M14 6h8M15 6v8l-6 12a3 3 0 0 0 2.7 4.3h12.6A3 3 0 0 0 27 26l-6-12V6"
          fill="#DCD5F3"
          stroke="#20231F"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
      <rect x="6" y="18" width="5" height="10" rx="1" fill="#DCECE2" stroke="#20231F" strokeWidth="1.5" />
      <rect x="15" y="13" width="5" height="15" rx="1" fill="#D7ED91" stroke="#20231F" strokeWidth="1.5" />
      <rect x="24" y="7" width="5" height="21" rx="1" fill="#173F35" stroke="#20231F" strokeWidth="1.5" />
    </svg>
  );
}

const ROADMAP_PHASES: Array<{
  kind: 'validate' | 'experiment' | 'evaluate';
  step: string;
  window: string;
  desc: string;
}> = [
  {
    kind: 'validate',
    step: 'Validate',
    window: 'Days 1–30',
    desc: 'Collect n = 100 Nagpur surveys & 8–10 student interviews',
  },
  {
    kind: 'experiment',
    step: 'Experiment',
    window: 'Days 31–60',
    desc: 'Test Van Westendorp pricing & concept prototypes',
  },
  {
    kind: 'evaluate',
    step: 'Evaluate',
    window: 'Days 61–90',
    desc: 'Assess contribution margin vs. cannibalization trade-offs',
  },
];

export function RecommendationsSection({
  onOpenSummary,
  importedCount,
}: {
  onOpenSummary: () => void;
  importedCount: number;
}) {
  const reduced = useReducedMotion();
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const [notesDrawerOpen, setNotesDrawerOpen] = useState(false);
  const [refDrawerOpen, setRefDrawerOpen] = useState(false);
  const [refQuery, setRefQuery] = useState('');
  const [refCategory, setRefCategory] = useState('All');

  const categories = [
    'All',
    'Adoption & Readiness',
    'Higher Education Survey',
    'Official Pricing',
    'National & Benchmark Data',
    'Growth & Analytics Framework',
  ];

  const filteredRefs = useMemo(() => {
    const q = refQuery.trim().toLowerCase();
    return REFERENCES.filter((r) => {
      if (refCategory !== 'All' && r.category !== refCategory) return false;
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.organization.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.relevantFinding.toLowerCase().includes(q)
      );
    });
  }, [refQuery, refCategory]);

  return (
    <section id="recommendations" className="scroll-mt-20 py-8 md:py-10">
      <SectionReveal>
        <SectionHeader
          stepIndex={5}
          threadLabel="Strategic conclusion"
          title="Good monetization starts before the paywall."
          lede="Secondary evidence establishes rapid Indian student adoption (44%→84% [R1]) and frequent weekly use [R3], while willingness to pay remains unmeasured. Next: validate student price bands before changing core monthly subscriptions."
          status="provisional"
          customStatusLabel="Conditional on primary validation"
        />

        {/* 1. Three Unboxed Connected Strategic Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-7">
          {STRATEGIC_RECS.map((rec) => (
            <div key={rec.num} className="border-t-[2.5px] border-[#20231F] pt-4">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`font-data text-xs font-bold px-2 py-0.5 rounded-[4px] border border-[#20231F]/15 ${rec.badgeClass}`}
                  style={{ backgroundColor: rec.accent }}
                >
                  {rec.num}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-[#20231F] leading-snug mb-2">
                {rec.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#565A52]">{rec.detail}</p>
            </div>
          ))}
        </div>

        {/* 2. Decision Leadership ("If I were leading...") + Authorship Attribution ("My contribution") */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-7 items-stretch">
          <div className="lg:col-span-7 bg-[#F5F2E9] border-[1.8px] border-[#20231F] rounded-[14px] p-5 sm:p-6 shadow-[4px_4px_0_rgba(32,35,31,0.08)] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#20231F]/12">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#20231F]">
                  If I were leading this growth initiative…
                </h3>
                <span className="font-data text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-[#D7ED91] text-[#173F35] border border-[#20231F]/15">
                  Proposed sequencing · Not executed
                </span>
              </div>

              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#20231F]">
                <p>
                  <strong className="text-[#173F35]">Priority reconciliation (General ICE vs. Student Fit):</strong> Subjective planning scores rank <strong>EXP-05 Contextual Upgrade (7.7)</strong> and <strong>EXP-03 Value Receipt (7.3)</strong> highest on broad product-funnel ease. However, I would run <strong>EXP-01 AI Exam Pass (7.0)</strong> as our <strong>first student-specific monetization experiment</strong> because it directly tests seasonal UPI willingness to pay without lowering recurring monthly ARPU.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="bg-[#DCECE2]/45 border border-[#173F35]/15 rounded-[8px] p-3">
                    <span className="font-data text-[10px] uppercase font-bold text-[#173F35] block mb-1">
                      Required Evidence &amp; Primary Metric
                    </span>
                    Collect Nagpur survey duration split, Van Westendorp bands, and promo vs. self-funded share first. Judge test success by <strong>incremental contribution margin per eligible exam user</strong>.
                  </div>
                  <div className="bg-[#F1A58C]/25 border border-[#7A2B16]/20 rounded-[8px] p-3">
                    <span className="font-data text-[10px] uppercase font-bold text-[#7A2B16] block mb-1">
                      Guardrails &amp; Stop Conditions
                    </span>
                    Track recurring renewals among exposed monthly payers, compute burn, and refunds. <strong>Stop or revise</strong> if recurring cohort renewal drops &gt;10% relative to control (cannibalization) or unit margin turns negative.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#EAE5D7]/65 border border-[#DAD4C4] rounded-[14px] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-3 border-b border-[#20231F]/12">
                <UserCheck className="w-4 h-4 text-[#173F35]" />
                <h3 className="text-base font-extrabold text-[#20231F]">My contribution</h3>
              </div>
              <dl className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
                <div>
                  <dt className="font-bold text-[#173F35]">Research, strategy &amp; creative direction (Omprakash Rahangdale)</dt>
                  <dd className="text-[#20231F] mt-0.5">
                    Framed the central research question and direction, audited public adoption/pricing sources ([R1]–[R20]), formulated hypotheses across 5 provisional personas, structured 7 experiments and ICE logic, defined revenue &amp; margin formulas, and directed the visual narrative.
                  </dd>
                </div>
                <div className="pt-2 border-t border-[#20231F]/10">
                  <dt className="font-bold text-[#565A52]">AI-assisted execution &amp; limits disclosure</dt>
                  <dd className="text-[#565A52] mt-0.5">
                    LLMs assisted with copy refinement, interactive UI/SVG scaffolding, and frontend QA under direct human review; no survey data or conversion results are fabricated or claimed completed.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* 3. Illustrated Visual Roadmap + What Remains Unknown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-7 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h3 className="text-base font-extrabold text-[#20231F]">
                Proposed validation roadmap (not executed)
              </h3>
              <button
                type="button"
                onClick={() => setRoadmapOpen((v) => !v)}
                aria-expanded={roadmapOpen}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#173F35] hover:underline cursor-pointer"
              >
                <span>{roadmapOpen ? 'Hide 90-day plan & North Star' : '90-day plan & North Star'}</span>
                {roadmapOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ROADMAP_PHASES.map((p) => (
                <div
                  key={p.step}
                  className="bg-[#EAE5D7]/60 border border-[#DAD4C4] rounded-[12px] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <RoadmapSymbol kind={p.kind} />
                    <span className="font-data text-[10px] font-bold text-[#173F35]">
                      {p.window}
                    </span>
                  </div>
                  <div className="text-base font-extrabold text-[#20231F]">{p.step}</div>
                  <p className="text-xs text-[#565A52] leading-snug">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#DCECE2]/45 border border-[#20231F]/15 rounded-[14px] p-5 flex flex-col sm:flex-row items-start gap-4">
            <ClosingResearcherScene className="w-36 h-auto shrink-0 mx-auto sm:mx-0" />
            <div className="text-xs leading-relaxed text-left">
              <div className="font-bold text-[#7A2B16] mb-1">What remains unknown</div>
              <p className="text-[#20231F]">
                {importedCount > 0
                  ? `Primary survey active (n=${importedCount} rows). Pricing elasticities and experiment outcomes remain projections until live cohort tests run.`
                  : 'Nagpur primary fieldwork (n = 100 student surveys and 8–10 interviews) is still pending (n = 0). No conversion lift is claimed before data collection.'}
              </p>
              <button
                type="button"
                onClick={() => setNotesDrawerOpen(true)}
                className="mt-3 text-left text-xs font-bold text-[#173F35] hover:underline cursor-pointer"
              >
                Research methodology, limitations &amp; AI <span className="whitespace-nowrap">disclosure →</span>
              </button>
            </div>
          </div>
        </div>

        {/* Expandable 90-Day Detail + North Star */}
        <AnimatePresence>
          {roadmapOpen && (
            <motion.div
              initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.24, ease: EDITORIAL_EASE }}
              className="overflow-hidden"
            >
              <div className="mb-10 pb-8 border-b border-[#DAD4C4] space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {ROADMAP_90_DAYS.map((col) => (
                    <div key={col.phase} className="bg-[#F5F2E9] border border-[#DAD4C4] rounded-[10px] p-4">
                      <div className="font-data text-[10px] uppercase text-[#173F35] font-bold">
                        {col.phase} · {col.title}
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-[#20231F]">
                        {col.items.map((it) => (
                          <li key={it}>• {it}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="bg-[#DCECE2]/60 border border-[#173F35]/20 rounded-[12px] p-4 text-xs space-y-2">
                  <div className="font-bold text-[#173F35]">Proposed North Star &amp; AARRR Model</div>
                  <p className="font-extrabold text-[#20231F] text-sm">{NORTH_STAR.metric}</p>
                  <p className="text-[#565A52] leading-relaxed">{NORTH_STAR.whyNotVolume}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
                    {AARRR_MODEL.map((stage) => (
                      <div key={stage.stage} className="bg-[#F5F2E9] border border-[#DAD4C4] rounded-[6px] p-2.5">
                        <div className="font-bold text-[#173F35]">{stage.stage}</div>
                        <p className="text-[11px] text-[#565A52] mt-0.5">{stage.keyMetric}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact 60-Second Recruiter Note & Previous/Next Case Study Bar */}
        <div className="mb-6 rounded-[14px] border-[1.5px] border-[#173F35]/35 bg-[#DCECE2]/45 p-4 sm:p-5 no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="font-data text-[10.5px] font-bold uppercase tracking-[0.05em] text-[#173F35]">
              60-Second Recruiter Note · Case Study 01 of 02
            </div>
            <p className="text-xs leading-relaxed text-[#20231F]">
              <strong>Bottom line:</strong> Secondary data shows fast student AI adoption
              (44%→84% [R1]), yet pricing parity breaks below contribution margin unless compute
              and churn stay bounded. Next step is Nagpur fieldwork (n=100) before changing core
              monthly tiers.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={PROJECT_META.portfolioUrl}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-[8px] border border-[#20231F]/25 bg-[#F5F2E9] text-[#20231F] text-xs font-bold hover:border-[#20231F] whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Portfolio Home</span>
            </a>
            <a
              href="../linkedin-user-growth/"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-[8px] bg-[#1D56B8] text-[#F5F2E9] text-xs font-bold hover:bg-[#174494] whitespace-nowrap"
            >
              <span>Next: LinkedIn Growth Study →</span>
            </a>
          </div>
        </div>

        {/* 4. Refined Compact Editorial Signature Footer */}
        <footer className="pt-6 border-t border-[#DAD4C4] flex flex-col gap-4">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div>
              <p className="text-lg font-extrabold text-[#20231F]">{PROJECT_META.author}</p>
              <p className="text-xs text-[#565A52] mt-0.5">
                Independent Growth Research &amp; Strategy · <span className="whitespace-nowrap">Updated {PROJECT_META.lastUpdated}</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 no-print">
              <a
                href={PROJECT_META.portfolioUrl}
                className="group inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-[#DAD4C4] text-[#20231F] text-xs font-bold hover:border-[#20231F] transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>Back to portfolio</span>
              </a>
              <a
                href="../linkedin-user-growth/"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-[#1D56B8]/30 bg-[#E6EEF9]/65 text-[#1D56B8] text-xs font-bold hover:border-[#1D56B8] transition-colors whitespace-nowrap"
              >
                <span>LinkedIn Case Study →</span>
              </a>
              <button
                type="button"
                onClick={() => setRefDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-[#DAD4C4] text-[#20231F] text-xs font-bold hover:border-[#20231F] transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#173F35]" />
                <span>References ({REFERENCES.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setNotesDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-[#DAD4C4] text-[#20231F] text-xs font-bold hover:border-[#20231F] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Methodology &amp; notes</span>
              </button>
              <button
                type="button"
                onClick={onOpenSummary}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#173F35] text-[#F5F2E9] text-xs font-bold hover:bg-[#112F27] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#D7ED91]" />
                <span>Download 1-page summary</span>
              </button>
            </div>
          </div>

          <p className="font-editorial italic text-xl sm:text-2xl text-[#565A52] text-center sm:text-left pt-1">
            Good monetization design listens before it puts up a paywall.
          </p>
        </footer>
      </SectionReveal>

      {/* Research Notes Drawer */}
      <EditorialDrawer
        open={notesDrawerOpen}
        onClose={() => setNotesDrawerOpen(false)}
        eyebrow="Research Notes & Integrity Register"
        title="Methodology, Limitations & Disclosures"
      >
        <div className="space-y-6 text-xs leading-relaxed text-[#20231F]">
          <div>
            <h4 className="font-bold text-[#173F35] mb-1.5">Research Status &amp; Methodology</h4>
            <p>
              <strong>Status:</strong> {PROJECT_META.statusLabel}. Target fieldwork in Nagpur &amp; region covers n = {PROJECT_META.primaryResearchTargets.surveyTarget} student surveys and {PROJECT_META.primaryResearchTargets.interviewTargetLabel} semi-structured interviews starting December 2026. Distinct external populations ([R1]–[R6]) are never combined into a single conversion funnel.
            </p>
            <p className="font-data text-[10.5px] text-[#565A52] mt-1.5">
              Changelog: {RESEARCH_CHANGELOG[0].date} ({RESEARCH_CHANGELOG[0].version}) — {RESEARCH_CHANGELOG[0].note}
            </p>
          </div>

          <div className="pt-4 border-t border-[#DAD4C4]">
            <h4 className="font-bold text-[#173F35] mb-1.5">Independence &amp; AI Assistance Disclosure</h4>
            <p className="mb-2">{PROJECT_META.independenceStatement}</p>
            <p>{PROJECT_META.aiAssistanceDisclosure}</p>
          </div>

          <div className="pt-4 border-t border-[#DAD4C4]">
            <h4 className="font-bold text-[#9E3E26] mb-2">Assumptions Register (A1–A5)</h4>
            <div className="space-y-2">
              {ASSUMPTIONS_REGISTER.map((a) => (
                <div key={a.id} className="bg-[#EAE5D7]/70 border border-[#DAD4C4] rounded-[6px] p-2.5">
                  <div>
                    <span className="font-data font-bold text-[#173F35] mr-1.5">{a.id}</span>
                    <strong>{a.area}:</strong> {a.assumption}
                  </div>
                  <div className="text-[#565A52] mt-0.5">
                    Invalidated if: {a.invalidationCondition}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#DAD4C4]">
            <h4 className="font-bold text-[#9E3E26] mb-2">Limitations &amp; Falsification Risks</h4>
            <div className="grid grid-cols-1 gap-2">
              {CRITICAL_DISCUSSION_POINTS.map((pt, i) => (
                <div key={pt.topic} className="border-b border-[#EAE5D7] pb-2">
                  <span className="font-data text-[#9E3E26] mr-1.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <strong className="text-[#20231F]">{pt.topic}:</strong>{' '}
                  <span className="text-[#565A52]">{pt.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </EditorialDrawer>

      {/* Searchable Reference Library Drawer */}
      <EditorialDrawer
        open={refDrawerOpen}
        onClose={() => setRefDrawerOpen(false)}
        eyebrow="Verified & Partially Verified Sources"
        title={`Reference Library (${REFERENCES.length} Sources)`}
      >
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#565A52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={refQuery}
              onChange={(e) => setRefQuery(e.target.value)}
              placeholder="Search sources by ID, org, title, or keyword..."
              aria-label="Search source library"
              className="w-full pl-9 pr-3 py-2 bg-[#F5F2E9] border border-[#DAD4C4] rounded-[6px] text-sm text-[#20231F] outline-none focus:border-[#173F35]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setRefCategory(cat)}
                className={`px-2.5 py-1 rounded-[5px] text-[10.5px] font-semibold border cursor-pointer ${
                  refCategory === cat
                    ? 'bg-[#173F35] text-[#F5F2E9] border-[#173F35]'
                    : 'bg-[#EAE5D7] text-[#565A52] border-[#DAD4C4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[#DAD4C4] border-y border-[#DAD4C4]">
            {filteredRefs.map((r) => (
              <article key={r.id} className="py-4 text-xs space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-data font-bold text-[#173F35]">[{r.id}]</span>
                  <span
                    className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-[5px] border ${
                      r.verificationStatus === 'Verified'
                        ? 'bg-[#DCECE2] border-[#173F35]/20 text-[#173F35]'
                        : r.verificationStatus === 'Partially Verified'
                        ? 'bg-[#F1A58C]/35 border-[#9E3E26]/25 text-[#9E3E26]'
                        : 'bg-[#EAE5D7] border-[#DAD4C4] text-[#565A52]'
                    }`}
                  >
                    {r.verificationStatus}
                  </span>
                </div>
                <h4 className="font-bold text-[#20231F] text-sm leading-snug">
                  {r.organization} — {r.title}
                </h4>
                {r.authors && <p className="text-[#565A52]">Authors: {r.authors}</p>}
                <p className="font-data text-[10.5px] text-[#565A52]">
                  {r.publicationDate} · {r.geography}
                  {r.sampleSize ? ` · ${r.sampleSize}` : ''} · Accessed {r.dateAccessed}
                </p>
                <p className="text-[#20231F] leading-relaxed">{r.relevantFinding}</p>
                <p className="text-[#565A52]">
                  <strong>Limitations:</strong> {r.limitations}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {r.url && (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-data text-[11px] text-[#173F35] hover:underline"
                    >
                      {r.url}
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  )}
                  {r.doi && <span className="font-data text-[10px] text-[#565A52]">DOI: {r.doi}</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </EditorialDrawer>
    </section>
  );
}
