import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpDown, Check, ChevronRight, Layers } from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { EditorialDrawer, EDITORIAL_EASE, SectionReveal } from '../MotionPrimitives';
import { StorySticker } from '../illustrations/StickerSystem';
import { EXPERIMENTS } from '../../data/experiments';

const FLAGSHIP_IDS = ['exp-01', 'exp-02', 'exp-03'] as const;
type FlagshipId = (typeof FLAGSHIP_IDS)[number];
type SortKey = 'overall' | 'impact' | 'confidence' | 'ease';

/** Small animated calendar SVG for AI Exam Pass */
function ExamCalendarGraphic({ days }: { days: '7' | '14' | '30' }) {
  const reduced = useReducedMotion();
  const filledBlocks = days === '7' ? 2 : days === '14' ? 4 : 6;
  return (
    <svg viewBox="0 0 64 56" className="w-12 h-11 shrink-0" fill="none" aria-hidden="true">
      <rect x="4" y="10" width="56" height="42" rx="6" fill="#F5F2E9" stroke="#20231F" strokeWidth="1.7" />
      <path d="M4 21h56" stroke="#20231F" strokeWidth="1.6" />
      <path d="M18 5v8M46 5v8" stroke="#20231F" strokeWidth="1.8" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const isOn = idx < filledBlocks;
        return (
          <motion.rect
            key={idx}
            x={13 + col * 14}
            y={27 + row * 10}
            width="9"
            height="6"
            rx="1.5"
            animate={{ fill: isOn ? '#173F35' : '#DAD4C4', scale: isOn && !reduced ? 1 : 0.92 }}
            transition={{ duration: 0.2 }}
          />
        );
      })}
    </svg>
  );
}

/** Interactive Prototype 01: AI Exam Pass */
function ExamPassPrototype() {
  const [selectedDays, setSelectedDays] = useState<'7' | '14' | '30'>('14');
  const [activated, setActivated] = useState(false);

  const options = [
    { id: '7' as const, label: '7-Day Sprint', price: '₹79', note: 'Mid-sem crunch' },
    { id: '14' as const, label: '14-Day Finals', price: '₹129', note: 'Full exam window' },
    { id: '30' as const, label: '30-Day Term', price: '₹179', note: 'Labs + internals' },
  ];

  const active = options.find((o) => o.id === selectedDays) ?? options[1];

  return (
    <div className="bg-[#F5F2E9] border-[1.8px] border-[#20231F] rounded-[12px] overflow-hidden shadow-[4px_4px_0_rgba(32,35,31,0.12)]">
      <div className="px-5 py-2.5 bg-[#D7ED91]/55 border-b border-[#20231F]/15 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-bold text-[#173F35]">Illustrative Checkout Concept</span>
        <span className="font-medium text-[#565A52]">Not an actual product feature</span>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-[#20231F]">Temporary Study Access Pass</h3>
            <p className="text-xs text-[#565A52] mt-0.5">
              Prepaid once via UPI. Automatically ends without auto-debit.
            </p>
          </div>
          <ExamCalendarGraphic days={selectedDays} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {options.map((opt) => {
            const isSelected = selectedDays === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSelectedDays(opt.id);
                  setActivated(false);
                }}
                className={`p-3.5 rounded-[9px] text-left border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#173F35] bg-[#DCECE2]'
                    : 'border-[#DAD4C4] bg-white hover:border-[#20231F]'
                }`}
              >
                <div className="text-[11px] font-medium text-[#565A52]">{opt.label}</div>
                <div className="font-data text-2xl font-bold text-[#20231F] mt-1 leading-none">
                  {opt.price}
                </div>
                <div className="text-[11px] text-[#565A52] mt-1.5">{opt.note}</div>
              </button>
            );
          })}
        </div>

        <div className="pt-4 border-t border-[#DAD4C4] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#565A52]">
            {activated
              ? `Preview active: ${active.label} (${active.price}, zero auto-renewal)`
              : `Selected: ${active.label} · ${active.price} upfront`}
          </div>
          <button
            type="button"
            onClick={() => setActivated((v) => !v)}
            className={`px-4 py-2 rounded-[8px] text-xs font-bold transition-colors cursor-pointer ${
              activated
                ? 'bg-[#173F35] text-[#D7ED91]'
                : 'bg-[#20231F] text-[#F5F2E9] hover:bg-[#173F35]'
            }`}
          >
            {activated ? 'Preview Active ✓' : `Preview ${active.price} Pass`}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Interactive Prototype 02: Student Flex Plan */
function StudentFlexPrototype() {
  const [tier, setTier] = useState<'free' | 'flex' | 'pro'>('flex');
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const specs = {
    free: {
      name: 'Free Plan',
      price: '₹0 / month',
      badge: 'Daily starter caps',
      quotaPct: 22,
      limits: ['Peak-hour query limits', '2 document uploads per day', 'No vacation pause control'],
    },
    flex: {
      name: 'Student Flex Plan',
      price: '₹149–₹199 / mo*',
      badge: 'Student verified',
      quotaPct: 64,
      limits: ['5× everyday study & PDF upload quota', 'Guided exam quiz & citation mode', 'One-click pause over semester breaks'],
    },
    pro: {
      name: 'Full Pro Tier',
      price: '₹1,950–₹1,999 / mo',
      badge: 'Heavy builder tier',
      quotaPct: 100,
      limits: ['Frontier reasoning & coding models', 'Priority peak capacity', 'Sustained long-context sessions'],
    },
  }[tier];

  return (
    <div className="bg-[#F5F2E9] border-[1.8px] border-[#20231F] rounded-[12px] overflow-hidden shadow-[4px_4px_0_rgba(32,35,31,0.12)]">
      <div className="px-5 py-2.5 bg-[#D7ED91]/55 border-b border-[#20231F]/15 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-bold text-[#173F35]">Illustrative Plan Comparison Concept</span>
        <span className="font-medium text-[#565A52]">Not an actual product feature</span>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-3 border border-[#DAD4C4] rounded-[8px] overflow-hidden bg-white p-1 gap-1">
          {(['free', 'flex', 'pro'] as const).map((t) => {
            const active = tier === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTier(t)}
                className={`relative py-2 rounded-[6px] text-xs font-bold transition-colors cursor-pointer ${
                  active ? 'text-[#F5F2E9]' : 'text-[#565A52] hover:text-[#20231F]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="flex-tier-active"
                    transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 bg-[#173F35] rounded-[6px]"
                  />
                )}
                <span className="relative z-10">
                  {t === 'free' ? 'Free' : t === 'flex' ? 'Flex' : 'Full Pro'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-[#DAD4C4] rounded-[10px] p-4 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="text-base font-extrabold text-[#20231F]">{specs.name}</span>
              <span className="ml-2 text-[11px] font-semibold text-[#173F35]">{specs.badge}</span>
            </div>
            <span className="font-data text-sm font-bold text-[#20231F]">{specs.price}</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-[#565A52]">
              <span>Illustrative study quota allowance</span>
              <span className="font-data font-semibold text-[#20231F]">{specs.quotaPct}%</span>
            </div>
            <div className="h-2.5 w-full bg-[#EAE5D7] rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${specs.quotaPct}%` }}
                transition={{ duration: reduced ? 0 : 0.3, ease: EDITORIAL_EASE }}
                className="h-full bg-[#173F35] rounded-full"
              />
            </div>
          </div>

          <ul className="space-y-1.5 text-xs text-[#20231F] pt-1">
            {specs.limits.map((l) => (
              <li key={l} className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#173F35] shrink-0" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="text-[#565A52]">
            *Illustrative price band only — requires willingness-to-pay validation.
          </span>
          {tier === 'flex' && (
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              className={`px-3 py-1 rounded-[6px] border font-bold cursor-pointer transition-colors ${
                paused
                  ? 'bg-[#173F35] text-[#D7ED91] border-[#173F35]'
                  : 'bg-white text-[#173F35] border-[#173F35]/35 hover:border-[#173F35]'
              }`}
            >
              {paused ? 'Vacation Pause Enabled' : 'Test Break Pause'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Interactive Prototype 03: AI Value Receipt */
function ValueReceiptPrototype() {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<'treatment' | 'control'>('treatment');
  const [action, setAction] = useState<'none' | 'upgrade' | 'free'>('none');

  return (
    <div className="bg-[#F5F2E9] border-[1.8px] border-[#20231F] rounded-[12px] overflow-hidden shadow-[4px_4px_0_rgba(32,35,31,0.12)]">
      <div className="px-5 py-2.5 bg-[#D7ED91]/55 border-b border-[#20231F]/15 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-bold text-[#173F35]">Illustrative Usage Receipt Concept</span>
        <span className="font-medium text-[#565A52]">Not an actual product feature</span>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setMode('treatment');
              setAction('none');
            }}
            className={`relative px-3 py-1.5 rounded-[7px] border cursor-pointer transition-colors ${
              mode === 'treatment'
                ? 'text-[#F5F2E9] border-[#173F35]'
                : 'bg-white text-[#565A52] border-[#DAD4C4] hover:text-[#20231F]'
            }`}
          >
            {mode === 'treatment' && (
              <motion.span
                layoutId="receipt-mode-active"
                transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
                className="absolute inset-0 bg-[#173F35] rounded-[6px]"
              />
            )}
            <span className="relative z-10">Treatment: Value Receipt</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('control');
              setAction('none');
            }}
            className={`relative px-3 py-1.5 rounded-[7px] border cursor-pointer transition-colors ${
              mode === 'control'
                ? 'text-[#F5F2E9] border-[#20231F]'
                : 'bg-white text-[#565A52] border-[#DAD4C4] hover:text-[#20231F]'
            }`}
          >
            {mode === 'control' && (
              <motion.span
                layoutId="receipt-mode-active"
                transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
                className="absolute inset-0 bg-[#20231F] rounded-[6px]"
              />
            )}
            <span className="relative z-10">Control: Standard Prompt</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'treatment' ? (
            <motion.div
              key="receipt"
              initial={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 100% 0)', opacity: 0.4 }}
              animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduced ? 0 : 0.36, ease: EDITORIAL_EASE }}
              className="bg-white border border-dashed border-[#20231F]/35 rounded-[10px] p-4 space-y-3"
            >
              <div className="flex items-baseline justify-between font-data text-[10.5px] text-[#173F35] uppercase border-b border-dashed border-[#DAD4C4] pb-2">
                <span>Monthly Study Summary (Sample)</span>
                <span>Honest counts only</span>
              </div>

              <div className="divide-y divide-dashed divide-[#DAD4C4] text-xs text-[#20231F]">
                <div className="py-2 flex justify-between">
                  <span>Lecture PDFs reviewed</span>
                  <strong className="font-data">18 documents</strong>
                </div>
                <div className="py-2 flex justify-between">
                  <span>Practice quizzes generated</span>
                  <strong className="font-data">6 sets</strong>
                </div>
                <div className="py-2 flex justify-between text-[#9E3E26]">
                  <span>Daily upload limits hit</span>
                  <strong className="font-data">4 interruptions</strong>
                </div>
              </div>

              <p className="text-[11.5px] text-[#565A52]">
                Free limits reset automatically in 4 hours, or explore expanded uploads if exam prep needs it.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setAction('upgrade')}
                  className="px-3.5 py-1.5 rounded-[7px] bg-[#173F35] text-[#F5F2E9] text-xs font-bold cursor-pointer"
                >
                  {action === 'upgrade' ? 'Opened Plan Options ✓' : 'Compare Paid Plans'}
                </button>
                <button
                  type="button"
                  onClick={() => setAction('free')}
                  className="px-3.5 py-1.5 rounded-[7px] border border-[#DAD4C4] bg-[#F5F2E9] text-[#565A52] text-xs font-semibold cursor-pointer"
                >
                  {action === 'free' ? 'Continuing Free ✓' : 'Wait 4h for Free Reset'}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="control"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: EDITORIAL_EASE }}
              className="border border-[#DAD4C4] bg-white rounded-[10px] p-5 space-y-2.5"
            >
              <h3 className="text-base font-bold text-[#20231F]">
                Upgrade to unlock 10× higher usage limits
              </h3>
              <p className="text-xs text-[#565A52] leading-relaxed">
                Standard paywall message shown without reflecting what study tasks the student actually accomplished this month.
              </p>
              <div className="text-xs font-semibold text-[#9E3E26] pt-1">
                Control hypothesis: abstract capacity numbers fail to motivate upgrades.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function GrowthExperimentsSection() {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState<FlagshipId>('exp-01');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('overall');
  const [sortDesc, setSortDesc] = useState(true);
  const [drawerExpId, setDrawerExpId] = useState<string>('exp-01');

  const flagship = useMemo(
    () => FLAGSHIP_IDS.map((id) => EXPERIMENTS.find((e) => e.id === id)!),
    []
  );
  const activeExp = flagship.find((e) => e.id === activeId) ?? flagship[0];
  const activeIce = (
    (activeExp.ice.impact + activeExp.ice.confidence + activeExp.ice.ease) /
    3
  ).toFixed(1);

  const allSorted = useMemo(() => {
    const withAvg = EXPERIMENTS.map((e) => ({
      ...e,
      overall: Math.round(((e.ice.impact + e.ice.confidence + e.ice.ease) / 3) * 10) / 10,
    }));
    withAvg.sort((a, b) => {
      const av = sortKey === 'overall' ? a.overall : a.ice[sortKey];
      const bv = sortKey === 'overall' ? b.overall : b.ice[sortKey];
      return sortDesc ? bv - av : av - bv;
    });
    return withAvg;
  }, [sortKey, sortDesc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDesc((v) => !v);
    else {
      setSortKey(key);
      setSortDesc(true);
    }
  };

  const compactSubtitles: Record<FlagshipId, string> = {
    'exp-01': 'Fixed 7–30 day prepaid exam pass',
    'exp-02': 'Quota-bounded verified student plan',
    'exp-03': 'Usage proof shown before upgrade prompt',
  };

  return (
    <section
      id="experiments"
      className="scroll-mt-20 bg-[#DCD5F3]/42 border-y border-[#20231F]/12 py-8 md:py-10"
    >
      <div className="editorial-container px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            stepIndex={3}
            threadLabel="Testing potential interventions"
            title="What if AI subscriptions worked differently?"
            status="proposed"
            customStatusLabel="Proposed · None executed"
          />

          {/* Left Strategy Selector & Spec | Right Interactive Product Prototype */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-2" role="tablist" aria-label="Flagship growth experiments">
                {flagship.map((exp) => {
                  const isSelected = exp.id === activeId;
                  const avg = ((exp.ice.impact + exp.ice.confidence + exp.ice.ease) / 3).toFixed(1);
                  return (
                    <button
                      key={exp.id}
                      id={`exp-tab-${exp.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="exp-tabpanel"
                      onClick={() => setActiveId(exp.id as FlagshipId)}
                      className={`relative w-full text-left p-3.5 rounded-[10px] border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'text-[#F5F2E9] border-[#173F35]'
                          : 'border-[#20231F]/15 bg-[#F5F2E9]/80 text-[#20231F] hover:border-[#20231F]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="experiment-selector-pill"
                          transition={{ duration: reduced ? 0 : 0.24, ease: EDITORIAL_EASE }}
                          className="absolute inset-0 bg-[#173F35] rounded-[9px]"
                        />
                      )}
                      <div className="relative z-10 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-data text-[10.5px] font-bold ${
                              isSelected ? 'text-[#D7ED91]' : 'text-[#3B2B6E]'
                            }`}
                          >
                            {exp.code}
                          </span>
                          <span className="text-base font-bold">{exp.name}</span>
                        </div>
                        <p
                          className={`text-xs mt-0.5 leading-snug ${
                            isSelected ? 'text-[#DCECE2]' : 'text-[#565A52]'
                          }`}
                        >
                          {compactSubtitles[exp.id as FlagshipId] ?? exp.tagline}
                        </p>
                      </div>
                      <div className="relative z-10 flex items-center gap-2 shrink-0">
                        <span
                          className={`font-data text-[10.5px] font-semibold ${
                            isSelected ? 'text-[#F5D66E]' : 'text-[#3B2B6E]'
                          }`}
                        >
                          ICE {avg}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp.id}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                  transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
                  className="bg-[#F5F2E9]/90 border border-[#20231F]/15 rounded-[12px] p-4 sm:p-5 space-y-3 text-xs leading-relaxed"
                >
                  <dl className="space-y-3">
                    <div>
                      <dt className="font-bold text-[#565A52]">Problem</dt>
                      <dd className="text-[#20231F] mt-0.5">{activeExp.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#173F35]">Hypothesis</dt>
                      <dd className="text-[#20231F] font-medium mt-0.5">{activeExp.hypothesis}</dd>
                    </div>
                  </dl>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2.5 border-t border-[#DAD4C4]">
                    <div>
                      <dt className="font-bold text-[#173F35]">Primary KPI</dt>
                      <dd className="text-[#20231F] mt-0.5">{activeExp.primaryMetric}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#9E3E26]">Key Risk</dt>
                      <dd className="text-[#565A52] mt-0.5">{activeExp.risks[0]}</dd>
                    </div>
                  </dl>
                </motion.div>
              </AnimatePresence>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#20231F] font-semibold">
                    Subjective ICE estimate · {activeIce}/10
                  </span>
                  <span className="font-data text-[#20231F]">
                    I:{activeExp.ice.impact} · C:{activeExp.ice.confidence} · E:{activeExp.ice.ease}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 h-2">
                  {[
                    { v: activeExp.ice.impact, color: '#173F35' },
                    { v: activeExp.ice.confidence, color: '#3B2B6E' },
                    { v: activeExp.ice.ease, color: '#B5492B' },
                  ].map((bar, i) => (
                    <div key={i} className="bg-[#F5F2E9] border border-[#20231F]/10 rounded-full overflow-hidden">
                      <motion.div
                        animate={{ width: `${bar.v * 10}%` }}
                        transition={{ duration: reduced ? 0 : 0.28, ease: EDITORIAL_EASE }}
                        style={{ backgroundColor: bar.color }}
                        className="h-full rounded-full"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerExpId(activeExp.id);
                      setDrawerOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#173F35] hover:underline cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>View all 7 proposed experiments (ICE matrix)</span>
                  </button>
                  <span className="font-data text-[10.5px] text-[#565A52]">Subjective planning scores</span>
                </div>
                <p className="text-[11px] text-[#565A52] leading-snug">
                  General ICE ranks <strong>EXP-05 (7.7)</strong> and <strong>EXP-03 (7.3)</strong> highest on cross-user ease; <strong>EXP-01 (7.0)</strong> is recommended first to test student exam-season willingness to pay.
                </p>
              </div>
            </div>

            {/* Right Pane (7 cols): Interactive Device Stage + Validation Spec Strip */}
            <div
              id="exp-tabpanel"
              role="tabpanel"
              aria-labelledby={`exp-tab-${activeExp.id}`}
              className="lg:col-span-7 space-y-3.5"
            >
              {/* Separate top annotation header prevents sticker overlap across 1024-1920px */}
              <div className="flex items-center justify-between gap-3 px-0.5 pb-0.5">
                <span className="font-data text-[10.5px] uppercase tracking-[0.06em] text-[#3B2B6E] font-bold">
                  Interactive Product Concept ({activeExp.code})
                </span>
                <StorySticker text="Hypothesis to test." tone="lavender" rotate={1.5} delay={0.08} />
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp.id}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: reduced ? 0 : 0.25, ease: EDITORIAL_EASE }}
                >
                  {activeExp.id === 'exp-01' && <ExamPassPrototype />}
                  {activeExp.id === 'exp-02' && <StudentFlexPrototype />}
                  {activeExp.id === 'exp-03' && <ValueReceiptPrototype />}
                </motion.div>
              </AnimatePresence>

              {/* Balances vertical weight & surfaces test rigor directly */}
              <div className="bg-[#F5F2E9]/75 border border-[#20231F]/15 rounded-[10px] p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs leading-snug">
                <div>
                  <span className="font-data text-[10px] uppercase text-[#3B2B6E] font-bold block">
                    Control Experience
                  </span>
                  <p className="text-[#20231F] mt-0.5">{activeExp.controlExperience}</p>
                </div>
                <div>
                  <span className="font-data text-[10px] uppercase text-[#173F35] font-bold block">
                    Planned Test Window
                  </span>
                  <p className="text-[#20231F] mt-0.5">{activeExp.testDuration}</p>
                </div>
                <div>
                  <span className="font-data text-[10px] uppercase text-[#7A2B16] font-bold block">
                    Key Guardrail
                  </span>
                  <p className="text-[#20231F] mt-0.5">{activeExp.guardrailMetrics[0]}</p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>

      {/* Full 7-Experiment Library Drawer */}
      <EditorialDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        eyebrow="Full Experiment Library · None Executed"
        title="All 7 Proposed Experiments & Specs"
      >
        <div className="space-y-5">
          <div className="bg-[#DCD5F3]/55 border border-[#3B2B6E]/20 rounded-[8px] p-3.5 space-y-1.5 text-xs text-[#20231F] leading-relaxed">
            <p>
              Includes all seven proposed experiments (EXP-01 through EXP-07). <strong>None of these tests have been executed.</strong>
            </p>
            <p className="text-[#565A52]">
              All ICE ratings are subjective planning estimates, not empirical findings. While general product-funnel ease pushes EXP-05 (7.7) and EXP-03 (7.3) higher across all users, the strategic recommendation tests EXP-01 (7.0) first to isolate student exam-season monetization directly.
            </p>
          </div>

          <div className="overflow-x-auto table-scroll border border-[#DAD4C4] rounded-[8px]">
            <table className="w-full min-w-[520px] text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#EAE5D7] border-b border-[#DAD4C4] font-data text-[10px] uppercase text-[#565A52]">
                  <th className="py-2.5 px-3">Experiment</th>
                  {(
                    [
                      { k: 'impact', l: 'I' },
                      { k: 'confidence', l: 'C' },
                      { k: 'ease', l: 'E' },
                      { k: 'overall', l: 'Avg' },
                    ] as const
                  ).map((col) => (
                    <th key={col.k} className="py-2.5 px-2 text-right">
                      <button
                        type="button"
                        onClick={() => handleSort(col.k)}
                        className={`inline-flex items-center gap-0.5 cursor-pointer ${
                          sortKey === col.k ? 'text-[#173F35] font-semibold' : ''
                        }`}
                      >
                        {col.l}
                        <ArrowUpDown className="w-2.5 h-2.5" />
                      </button>
                    </th>
                  ))}
                  <th className="py-2.5 px-3">Effort</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE5D7]">
                {allSorted.map((e) => (
                  <tr
                    key={e.id}
                    onClick={() => setDrawerExpId(e.id)}
                    className={`cursor-pointer transition-colors ${
                      drawerExpId === e.id ? 'bg-[#DCECE2]/70' : 'hover:bg-[#EAE5D7]/50'
                    }`}
                  >
                    <td className="py-2.5 px-3">
                      <span className="font-data text-[#3B2B6E] mr-1.5">{e.code}</span>
                      <span className="font-semibold text-[#20231F]">{e.name}</span>
                    </td>
                    <td className="py-2.5 px-2 text-right font-data">{e.ice.impact}</td>
                    <td className="py-2.5 px-2 text-right font-data">{e.ice.confidence}</td>
                    <td className="py-2.5 px-2 text-right font-data">{e.ice.ease}</td>
                    <td className="py-2.5 px-2 text-right font-data font-bold text-[#173F35]">
                      {e.overall.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-3 font-data text-[10.5px] text-[#565A52]">
                      {e.estimatedEffort}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {(() => {
            const exp = allSorted.find((x) => x.id === drawerExpId) ?? allSorted[0];
            return (
              <div className="border border-[#DAD4C4] bg-[#F5F2E9] rounded-[8px] p-4 space-y-2.5 text-xs leading-relaxed">
                <div className="pb-2 border-b border-[#DAD4C4] flex items-baseline justify-between">
                  <h3 className="text-lg font-bold text-[#20231F]">
                    {exp.code}: {exp.name}
                  </h3>
                  <span className="font-data text-[10.5px] text-[#173F35]">{exp.testDuration}</span>
                </div>
                <p><strong>Hypothesis:</strong> {exp.hypothesis}</p>
                <p><strong>Target Segment:</strong> {exp.targetSegment}</p>
                <p>
                  <strong>Control:</strong> {exp.controlExperience}
                  <br />
                  <strong>Treatment:</strong> {exp.treatmentExperience}
                </p>
                <p><strong>Primary Metric:</strong> {exp.primaryMetric}</p>
                <div>
                  <strong>Guardrails:</strong>
                  <ul className="mt-1 space-y-0.5 text-[#565A52]">
                    {exp.guardrailMetrics.map((g) => (
                      <li key={g}>• {g}</li>
                    ))}
                  </ul>
                </div>
                <p><strong>Validation &amp; Power Methodology:</strong> {exp.sampleSizeApproach}</p>
                <p><strong>Success Criteria:</strong> {exp.successCriteria}</p>
                <div>
                  <strong>Risks:</strong>
                  <ul className="mt-1 space-y-0.5 text-[#9E3E26]">
                    {exp.risks.map((r) => (
                      <li key={r}>• {r}</li>
                    ))}
                  </ul>
                </div>
                <p className="bg-[#DCECE2]/65 p-2.5 border-l-2 border-[#173F35]">
                  <strong>Next Action:</strong> {exp.nextAction}
                </p>
              </div>
            );
          })()}
        </div>
      </EditorialDrawer>
    </section>
  );
}
