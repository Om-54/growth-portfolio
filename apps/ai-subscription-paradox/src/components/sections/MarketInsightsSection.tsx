import { lazy, Suspense, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, ExternalLink, FlaskConical, Trash2, Upload } from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { CitationPopover } from '../CitationPopover';
import { EditorialDrawer, EDITORIAL_EASE, SectionReveal } from '../MotionPrimitives';
import { PersonaAvatarMini, PersonaIllustration } from '../illustrations/EditorialCharacters';

const PrimaryResearchCharts = lazy(() =>
  import('../charts/PrimaryResearchCharts').then((m) => ({ default: m.PrimaryResearchCharts }))
);
const VanWestendorpChart = lazy(() =>
  import('../charts/VanWestendorpChart').then((m) => ({ default: m.VanWestendorpChart }))
);
import { COMPETITORS, PRICING_VERIFIED_DATE } from '../../data/marketLandscape';
import {
  DEC_GLOBAL_2024,
  FICCI_EY_FREQUENCY_2026,
  MAHARASHTRA_JISEM_2025,
  SPRINGER_SPAIN_2025,
} from '../../data/secondaryResearch';
import { STUDENT_SEGMENTS } from '../../data/segments';
import { PROJECT_META } from '../../data/meta';
import type { PrimarySurveyRow } from '../../types/research';
import { parseSurveyFile } from '../../utils/csvParser';

function BrandMark({ id }: { id: string }) {
  const styles: Record<string, { ch: string; bg: string; fg: string }> = {
    chatgpt: { ch: 'G', bg: 'bg-[#DCECE2]', fg: 'text-[#173F35]' },
    gemini: { ch: '✦', bg: 'bg-[#DCD5F3]', fg: 'text-[#3B2B6E]' },
    claude: { ch: 'A', bg: 'bg-[#F5D66E]/70', fg: 'text-[#4A3500]' },
    perplexity: { ch: 'P', bg: 'bg-[#F1A58C]/55', fg: 'text-[#7A2B16]' },
  };
  const m = styles[id] ?? { ch: '•', bg: 'bg-[#EAE5D7]', fg: 'text-[#20231F]' };
  return (
    <span
      aria-hidden="true"
      className={`w-6 h-6 rounded-[6px] border border-[#20231F]/15 inline-flex items-center justify-center text-xs font-bold shrink-0 ${m.bg} ${m.fg}`}
    >
      {m.ch}
    </span>
  );
}

const BAND_COLORS = ['#173F35', '#2F6B58', '#D7ED91', '#F1A58C'];

export function MarketInsightsSection({
  rows,
  onImportRows,
  onClearRows,
}: {
  rows: PrimarySurveyRow[];
  onImportRows: (rows: PrimarySurveyRow[]) => void;
  onClearRows: () => void;
}) {
  const reduced = useReducedMotion();
  const [selectedSegId, setSelectedSegId] = useState(STUDENT_SEGMENTS[0].id);
  const [hoveredBand, setHoveredBand] = useState<string | null>(null);
  const [highlightedCompId, setHighlightedCompId] = useState<string | null>(null);
  const [marketDrawerOpen, setMarketDrawerOpen] = useState(false);
  const [researchDrawerOpen, setResearchDrawerOpen] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSource, setUploadSource] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const activeSeg = STUDENT_SEGMENTS.find((s) => s.id === selectedSegId) ?? STUDENT_SEGMENTS[0];

  const handleFile = async (file: File) => {
    setUploadError(null);
    const text = await file.text();
    const res = parseSurveyFile(file.name, text);
    if (res.error) {
      setUploadError(res.error);
      return;
    }
    setUploadSource(file.name);
    onImportRows(res.rows);
  };

  const entrySummary: Record<string, string> = {
    chatgpt: 'Free · ₹399 Go (UPI) · ₹1,999 Plus',
    gemini: 'Free · ₹399 Plus (₹0×12mo student)',
    claude: 'Free · ~₹1,999–₹2,399 Pro',
    perplexity: 'Free · US$10 Edu Pro (promo ended)',
  };

  return (
    <section id="insights" className="scroll-mt-20 py-8 md:py-10">
      <SectionReveal>
        <SectionHeader
          stepIndex={1}
          threadLabel="Understanding the users"
          title="AI adoption is rising. Monetization is still an open question."
          status="verified"
        />

        {/* 1. Editorial Data Story (7 cols) Beside India Competitor Pricing Snapshot (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-8 items-start">
          {/* Left 7 cols: Usage Frequency Graphic + Separated Study Population Strip */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#20231F]/15">
                <h3 className="text-base font-extrabold text-[#20231F]">
                  Indian student usage frequency (excluding Hero trend)
                </h3>
                <span className="font-data text-[11px] text-[#565A52]">
                  FICCI &amp; EY-Parthenon · Oct 2026 <CitationPopover id="R3" /> <CitationPopover id="R4" />
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {FICCI_EY_FREQUENCY_2026.map((band, idx) => {
                  const active = hoveredBand === band.band;
                  const fill = BAND_COLORS[idx] ?? '#173F35';
                  return (
                    <div
                      key={band.band}
                      onMouseEnter={() => setHoveredBand(band.band)}
                      onMouseLeave={() => setHoveredBand(null)}
                      className="group"
                    >
                      <div className="flex items-baseline justify-between text-xs mb-1">
                        <span className="font-semibold text-[#20231F]">{band.band}</span>
                        <span className="font-data font-bold text-[#173F35]">
                          {band.display}
                        </span>
                      </div>
                      <div className="h-3.5 w-full rounded-full bg-[#EAE5D7] border border-[#20231F]/10 overflow-hidden">
                        <motion.div
                          initial={reduced ? { width: `${band.percent}%` } : { width: 0 }}
                          whileInView={{ width: `${band.percent}%` }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: reduced ? 0 : 0.55, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                          className="h-full rounded-full transition-opacity"
                          style={{
                            backgroundColor: fill,
                            opacity: hoveredBand && !active ? 0.72 : 1,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-3 text-[11.5px] leading-relaxed text-[#565A52]">
                {hoveredBand
                  ? FICCI_EY_FREQUENCY_2026.find((b) => b.band === hoveredBand)?.detail
                  : '66% of surveyed Indian higher-ed students interact daily (~23%) or several times weekly (~43%). *~33% occasional remainder derived against ~1% non-users across 23+ campuses [R3, R4].'}
              </p>
            </div>

            {/* Distinct Non-Merged Comparative Population Benchmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#20231F]/12">
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#173F35]">
                  <span>Global · {DEC_GLOBAL_2024.sampleSize.toLocaleString('en-US')} students</span>
                  <CitationPopover id="R2" />
                </div>
                <p className="font-data text-[17px] xl:text-[18px] font-bold text-[#20231F] mt-0.5 tracking-tight whitespace-nowrap">
                  {DEC_GLOBAL_2024.usingAiInStudiesPct}% use · {DEC_GLOBAL_2024.weeklyUsePct}% wkly
                </p>
                <p className="text-[11px] text-[#565A52] mt-0.5 leading-snug">
                  16-country DEC benchmark; global context only.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#173F35]">
                  <span>Maharashtra · n={MAHARASHTRA_JISEM_2025.sampleSize}</span>
                  <CitationPopover id="R6" />
                </div>
                <p className="font-data text-[17px] xl:text-[18px] font-bold text-[#20231F] mt-0.5 tracking-tight whitespace-nowrap">
                  {MAHARASHTRA_JISEM_2025.chatgptSharePct}% ChatGPT
                </p>
                <p className="text-[11px] text-[#565A52] mt-0.5 leading-snug">
                  {MAHARASHTRA_JISEM_2025.expectGrowingImportancePct}% expect AI importance to grow.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#7A2B16]">
                  <span>Spain · n={SPRINGER_SPAIN_2025.sampleSize}</span>
                  <CitationPopover id="R5" />
                </div>
                <p className="font-data text-[17px] xl:text-[18px] font-bold text-[#20231F] mt-0.5 tracking-tight whitespace-nowrap">
                  {SPRINGER_SPAIN_2025.usedChatGptPct}% try · {SPRINGER_SPAIN_2025.paidSubscriptionPct}% pay
                </p>
                <p className="text-[11px] text-[#7A2B16] mt-0.5 leading-snug">
                  Spanish cohort — not extrapolated to India.
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Refined Editorial Pricing Comparison */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#20231F]/12 lg:pl-7">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#20231F]/15">
              <h3 className="text-base font-extrabold text-[#20231F]">India price wall</h3>
              <span className="font-data text-[10.5px] text-[#565A52] whitespace-nowrap">
                {PRICING_VERIFIED_DATE} snapshot
              </span>
            </div>

            <div className="divide-y divide-[#20231F]/10 mt-1">
              {COMPETITORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setHighlightedCompId(c.id);
                    setMarketDrawerOpen(true);
                  }}
                  className="w-full py-3 px-2 text-left group flex items-start justify-between gap-3 hover:bg-[#DCECE2]/40 rounded-[6px] transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <BrandMark id={c.id} />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#20231F] leading-snug">
                        {c.name}
                      </div>
                      <p className="font-data text-[11.5px] text-[#173F35] font-semibold mt-0.5">
                        {entrySummary[c.id]}
                      </p>
                      <p className="text-[11.5px] text-[#565A52] leading-snug mt-0.5">
                        {c.id === 'chatgpt' && 'Everyday default assistant with Go UPI entry'}
                        {c.id === 'gemini' && 'Google Workspace bundle & 12-month student promo'}
                        {c.id === 'claude' && 'Long-context writing, synthesis & software workflow'}
                        {c.id === 'perplexity' && 'Cited answer search; Airtel promo ended Jan 2026'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#565A52] group-hover:text-[#173F35] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                </button>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-[#20231F]/12 flex items-center justify-between gap-2">
              <span className="text-[11.5px] text-[#565A52]">
                Live pricing subject to updates
              </span>
              <button
                type="button"
                onClick={() => {
                  setHighlightedCompId(null);
                  setMarketDrawerOpen(true);
                }}
                className="text-xs font-bold text-[#173F35] hover:underline cursor-pointer whitespace-nowrap"
              >
                Full ladder &amp; [R9]–[R13] →
              </button>
            </div>
          </div>
        </div>

        {/* 2. Interactive 5-Character Student Persona Explorer */}
        <div className="bg-[#DCECE2]/45 border border-[#20231F]/15 rounded-[14px] p-5 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#20231F]/12">
            <div>
              <span className="text-[11px] font-bold tracking-[0.04em] uppercase text-[#173F35] whitespace-nowrap">
                Provisional Student Cast
              </span>
              <h3 className="text-xl font-extrabold text-[#20231F] mt-0.5">
                Five ways students rely on free AI — and hesitate at the paywall
              </h3>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F5D66E]/70 text-[#4A3500] border border-[#20231F]/15">
              Unvalidated until Nagpur survey (n=100)
            </span>
          </div>

          <div className="pt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left 4 cols: Character Selector Roster with Expressive Bust Avatars */}
            <div className="lg:col-span-4 space-y-1.5" role="tablist" aria-label="Student persona explorer">
              {STUDENT_SEGMENTS.map((seg, i) => {
                const isSelected = seg.id === selectedSegId;
                return (
                  <button
                    key={seg.id}
                    id={`persona-tab-${seg.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="persona-tabpanel"
                    onClick={() => setSelectedSegId(seg.id)}
                    className={`relative w-full text-left px-3 py-2.5 rounded-[10px] flex items-center gap-3 transition-colors cursor-pointer ${
                      isSelected ? 'text-[#F5F2E9]' : 'text-[#20231F] hover:bg-[#F5F2E9]/70'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="persona-tab-pill"
                        transition={{ duration: reduced ? 0 : 0.24, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 bg-[#173F35] rounded-[10px]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-3 min-w-0 w-full">
                      <PersonaAvatarMini id={seg.id} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-data opacity-75">
                          PERSONA 0{i + 1}
                        </span>
                        <span className="block text-[13px] font-bold leading-snug">{seg.name}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Center 4 + Right 4 cols as ARIA Tabpanel using natural intrinsic alignment */}
            <div
              id="persona-tabpanel"
              role="tabpanel"
              aria-labelledby={`persona-tab-${activeSeg.id}`}
              className="lg:col-span-8 grid grid-cols-1 lg:grid-cols-8 gap-6 items-center"
            >
              {/* Center 4 cols: Large Illustrated Student Character */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSeg.id}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -6 }}
                    transition={{ duration: reduced ? 0 : 0.25, ease: EDITORIAL_EASE }}
                    className="w-full max-w-[270px] flex flex-col items-center text-center"
                  >
                    <PersonaIllustration id={activeSeg.id} className="w-full h-auto" />
                    <p className="font-editorial italic text-lg text-[#173F35] mt-1">
                      “{activeSeg.shortLabel}”
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right 4 cols: Contextual Motivation, Friction & Opportunity */}
              <div className="lg:col-span-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSeg.id}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, x: -6 }}
                    transition={{ duration: reduced ? 0 : 0.24, ease: EDITORIAL_EASE }}
                    className="space-y-3"
                  >
                    <div className="border-t-2 border-[#173F35] pt-2.5">
                      <span className="text-[10.5px] font-data uppercase text-[#173F35] font-bold">
                        Study Context (Hypothesis)
                      </span>
                      <p className="text-[13px] text-[#20231F] leading-snug mt-0.5">{activeSeg.jtbd}</p>
                    </div>
                    <div className="border-t border-[#20231F]/15 pt-2.5">
                      <span className="text-[10.5px] font-data uppercase text-[#565A52] font-bold">
                        Motivation
                      </span>
                      <p className="text-[13px] text-[#20231F] leading-snug mt-0.5">
                        {activeSeg.coreMotivation}
                      </p>
                    </div>
                    <div className="border-t border-[#20231F]/15 pt-2.5">
                      <span className="text-[10.5px] font-data uppercase text-[#7A2B16] font-bold">
                        Payment Barrier
                      </span>
                      <p className="text-[13px] text-[#20231F] leading-snug mt-0.5">
                        {activeSeg.conversionBarrier}
                      </p>
                    </div>
                    <div className="bg-[#D7ED91]/65 border border-[#20231F]/15 rounded-[8px] px-3 py-2.5">
                      <span className="text-[10.5px] font-data uppercase text-[#173F35] font-bold block">
                        Monetization Hypothesis
                      </span>
                      <p className="text-[13px] font-semibold text-[#20231F] leading-snug mt-0.5">
                        {activeSeg.monetizationApproach}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Integrated Primary Research Status Strip */}
          <div className="mt-5 pt-4 border-t border-[#20231F]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#20231F]">
              <FlaskConical className="w-4 h-4 text-[#173F35] shrink-0" />
              <span>
                <strong>Nagpur Fieldwork Status:</strong>{' '}
                {rows.length > 0
                  ? `${rows.length} anonymized student records imported — charts live in drawer.`
                  : 'Primary research in progress (n = 0; Target: 100 student surveys + 8–10 interviews).'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setResearchDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#173F35] hover:underline shrink-0 cursor-pointer"
            >
              <span>Import CSV/JSON &amp; inspect Van Westendorp PSM</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </SectionReveal>

      {/* Market Detail Drawer */}
      <EditorialDrawer
        open={marketDrawerOpen}
        onClose={() => setMarketDrawerOpen(false)}
        eyebrow={`Competitive Pricing Audit · Verified ${PRICING_VERIFIED_DATE}`}
        title="Full Tiers, Student Offers & Billing"
      >
        <div className="space-y-5">
          <p className="text-xs leading-relaxed text-[#565A52] bg-[#DCECE2]/65 border-l-2 border-[#173F35] p-3">
            Checkout totals vary by billing channel (web vs. mobile app stores) and 18% GST. Note that the Airtel–Perplexity 12-month free promo closed to new claims on January 16, 2026 [R13].
          </p>
          {COMPETITORS.map((c) => {
            const isHighlighted = highlightedCompId === c.id;
            return (
              <div
                key={c.id}
                className={`border-b border-[#DAD4C4] pb-5 space-y-2.5 transition-colors ${
                  isHighlighted ? 'bg-[#DCECE2]/45 p-3 -mx-3 rounded-[8px] border-l-2 border-l-[#173F35]' : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-lg font-bold text-[#20231F] flex items-center gap-2">
                    <BrandMark id={c.id} />
                    <span>{c.name}</span>
                    <span className="text-xs font-normal text-[#565A52]">({c.company})</span>
                  </h4>
                  <div className="flex gap-1">
                    {c.sourceIds.map((sid) => (
                      <a
                        key={sid}
                        href="#recommendations"
                        onClick={() => setMarketDrawerOpen(false)}
                        className="font-data text-[10px] px-1.5 py-0.5 bg-[#DCECE2] text-[#173F35] rounded-[4px] inline-flex items-center gap-0.5"
                      >
                        {sid} <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {c.plans.map((p) => (
                    <div key={p.tier} className="bg-[#EAE5D7]/70 border border-[#DAD4C4] rounded-[6px] p-2.5">
                      <div className="flex justify-between font-data text-[10.5px]">
                        <span className="text-[#565A52] uppercase">{p.tier}</span>
                        <span className="text-[#20231F] font-semibold">{p.priceDisplay}</span>
                      </div>
                      <p className="text-[11px] text-[#173F35] mt-0.5">{p.billingNote}</p>
                      <p className="text-[11.5px] text-[#20231F] mt-1">{p.highlights}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#565A52]">
                  <strong className="text-[#20231F]">Student offer:</strong> {c.studentOffer}
                </p>
                <p className="text-xs text-[#565A52]">
                  <strong className="text-[#20231F]">Strategy:</strong> {c.monetizationStrategy}
                </p>
              </div>
            );
          })}
        </div>
      </EditorialDrawer>

      {/* Primary Research & Van Westendorp Drawer */}
      <EditorialDrawer
        open={researchDrawerOpen}
        onClose={() => setResearchDrawerOpen(false)}
        eyebrow="Nagpur Fieldwork · Pending Primary Data"
        title="Primary Research Importer & Pricing PSM"
      >
        <div className="space-y-6">
          <div className="bg-[#F5D66E]/45 border border-[#20231F]/15 rounded-[8px] p-3.5 text-xs text-[#20231F] leading-relaxed">
            <strong>Status:</strong>{' '}
            {rows.length > 0
              ? `Loaded ${rows.length} anonymized responses${uploadSource ? ` from ${uploadSource}` : ''}.`
              : `Primary research in progress (n = 0; Target: ${PROJECT_META.primaryResearchTargets.surveyTarget} student surveys + ${PROJECT_META.primaryResearchTargets.interviewTargetLabel} interviews in Nagpur). No fake responses are displayed.`}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="./sample-survey-template.csv"
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] border border-[#20231F] text-[#20231F] text-xs font-semibold hover:bg-[#20231F] hover:text-[#F5F2E9] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download Empty CSV Template
            </a>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] bg-[#173F35] text-[#F5F2E9] text-xs font-semibold hover:bg-[#112F27] transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Import Anonymized CSV / JSON
            </button>
            {rows.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setUploadSource(null);
                  setUploadError(null);
                  onClearRows();
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-[7px] border border-[#9E3E26] text-[#9E3E26] text-xs font-semibold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear Data
              </button>
            )}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept=".csv,.json,text/csv,application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
              e.target.value = '';
            }}
          />

          {uploadError && (
            <p className="text-xs font-data text-[#9E3E26] bg-[#F1A58C]/35 border border-[#9E3E26]/30 p-2.5 rounded-[6px]">
              {uploadError}
            </p>
          )}

          <Suspense
            fallback={
              <div className="p-4 border border-[#DAD4C4] rounded-[8px] text-xs text-[#565A52]">
                Loading research charts…
              </div>
            }
          >
            {rows.length > 0 && <PrimaryResearchCharts rows={rows} />}

            <div className="pt-4 border-t border-[#DAD4C4]">
              <h4 className="text-lg font-bold text-[#20231F] mb-2">
                Van Westendorp Price Sensitivity Meter
              </h4>
              <p className="text-xs text-[#565A52] mb-3">
                Evaluates four cumulative willingness-to-pay thresholds (Too Cheap, Good Value, Expensive, Too Expensive). Curves render automatically after ≥5 valid responses are imported.
              </p>
              <VanWestendorpChart rows={rows} />
            </div>
          </Suspense>
        </div>
      </EditorialDrawer>
    </section>
  );
}
