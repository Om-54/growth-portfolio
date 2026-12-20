import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { AnimatedNumber, EDITORIAL_EASE, SectionReveal } from '../MotionPrimitives';
import { StorySticker } from '../illustrations/StickerSystem';
import { DEFAULT_SIMULATOR_INPUTS, SCENARIO_PRESETS } from '../../data/simulatorDefaults';
import type { SimulatorInputs } from '../../types/research';
import {
  calculateSimulation,
  formatInrExact,
  formatNumber,
  formatPct,
} from '../../utils/simulatorMath';

interface DarkControlProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  unit?: string;
  onChange: (v: number) => void;
}

function DarkControl({
  id,
  label,
  value,
  min,
  max,
  step,
  prefix = '',
  unit = '',
  onChange,
}: DarkControlProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-[#DCECE2]">
          {label}
        </label>
        <div className="flex items-center gap-1 border border-[#F5F2E9]/25 bg-[#0F2C24] rounded-[6px] px-2.5 py-1">
          {prefix && <span className="font-data text-[11px] text-[#D7ED91]">{prefix}</span>}
          <input
            type="number"
            inputMode="decimal"
            aria-label={`${label} numeric input`}
            value={Number.isFinite(value) ? value : 0}
            min={0}
            max={max * 5}
            step={step}
            onChange={(e) => {
              const parsed = parseFloat(e.target.value);
              onChange(Number.isFinite(parsed) ? parsed : 0);
            }}
            className="w-20 text-right font-data text-xs text-[#F5F2E9] bg-transparent outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          {unit && <span className="font-data text-[10.5px] text-[#D7ED91] w-7 text-right">{unit}</span>}
        </div>
      </div>
      <input
        id={id}
        type="range"
        className="dark-range"
        min={min}
        max={max}
        step={step}
        value={Math.min(Math.max(value, min), max)}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}

export function RevenueSimulatorSection() {
  const reduced = useReducedMotion();
  const [inputs, setInputs] = useState<SimulatorInputs>(DEFAULT_SIMULATOR_INPUTS);
  const [preset, setPreset] = useState<string>('base');
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const result = useMemo(() => calculateSimulation(inputs), [inputs]);

  const update = (key: keyof SimulatorInputs, value: number) => {
    setPreset('custom');
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const applyPreset = (id: 'conservative' | 'base' | 'optimistic') => {
    const found = SCENARIO_PRESETS.find((p) => p.id === id);
    if (found) {
      setPreset(id);
      setInputs(found.inputs);
    }
  };

  const handleReset = () => {
    setPreset('base');
    setInputs(DEFAULT_SIMULATOR_INPUTS);
  };

  const maxBar = Math.max(
    1,
    result.baselineMrr,
    result.proposedMrr,
    result.baselineContributionMargin,
    result.proposedContributionMargin,
    result.baselineChurnAdjustedMonth2Mrr,
    result.proposedChurnAdjustedMonth2Mrr
  );

  const isNegativeRevenue = result.mrrDelta < 0;
  const isNegativeMargin = result.proposedContributionMargin < result.baselineContributionMargin;

  const comparisonBars = [
    {
      label: 'Monthly Recurring Revenue (MRR)',
      base: result.baselineMrr,
      prop: result.proposedMrr,
      worse: result.proposedMrr < result.baselineMrr,
    },
    {
      label: 'Contribution Margin (After Inference & Fees)',
      base: result.baselineContributionMargin,
      prop: result.proposedContributionMargin,
      worse: isNegativeMargin,
    },
    {
      label: `Month-2 Churn-Adjusted MRR (${inputs.monthlyChurnPct}% churn)`,
      base: result.baselineChurnAdjustedMonth2Mrr,
      prop: result.proposedChurnAdjustedMonth2Mrr,
      worse: result.proposedChurnAdjustedMonth2Mrr < result.baselineChurnAdjustedMonth2Mrr,
    },
  ];

  return (
    <section
      id="simulator"
      className="scroll-mt-20 dark-surface bg-[#173F35] text-[#F5F2E9] py-8 md:py-10"
    >
      <div className="editorial-container px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            stepIndex={4}
            threadLabel="Evaluating business impact"
            title="Can a cheaper subscription create a better business?"
            status="illustrative"
            customStatusLabel="Illustrative model — not actual company performance"
            dark
          />

          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-7">
            <div className="inline-flex border border-[#F5F2E9]/20 rounded-[8px] overflow-hidden divide-x divide-[#F5F2E9]/20">
              {SCENARIO_PRESETS.map((p) => {
                const active = preset === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p.id)}
                    title={p.description}
                    className={`px-3 sm:px-3.5 py-1.5 font-data text-[10.5px] sm:text-[11px] uppercase tracking-[0.05em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D7ED91] text-[#20231F] font-bold'
                        : 'bg-transparent text-[#DCECE2] hover:bg-[#F5F2E9]/10'
                    }`}
                  >
                    {p.id === 'base' ? 'Base' : p.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:block">
                <StorySticker text="Not actual results." tone="yellow" rotate={-1.5} delay={0.1} />
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 font-data text-[11px] uppercase tracking-[0.05em] text-[#DCECE2] hover:text-[#D7ED91] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left (5 cols): Interactive Controls */}
            <div className="lg:col-span-5 space-y-5 lg:pr-8 lg:border-r lg:border-[#F5F2E9]/15">
              <DarkControl
                id="sim-mau"
                label={`Monthly active students (${formatNumber(inputs.activeUsers)})`}
                value={inputs.activeUsers}
                min={10000}
                max={300000}
                step={5000}
                unit="MAU"
                onChange={(v) => update('activeUsers', v)}
              />
              <DarkControl
                id="sim-base-conv"
                label="Baseline paid conversion"
                value={inputs.baselineConversionPct}
                min={0}
                max={15}
                step={0.1}
                unit="%"
                onChange={(v) => update('baselineConversionPct', v)}
              />
              <DarkControl
                id="sim-prop-conv"
                label="Proposed paid conversion"
                value={inputs.proposedConversionPct}
                min={0}
                max={20}
                step={0.1}
                unit="%"
                onChange={(v) => update('proposedConversionPct', v)}
              />
              <DarkControl
                id="sim-prop-price"
                label="Proposed subscription price"
                value={inputs.proposedPriceInr}
                min={0}
                max={1999}
                step={1}
                prefix="₹"
                onChange={(v) => update('proposedPriceInr', v)}
              />

              <div className="pt-3 border-t border-[#F5F2E9]/15">
                <button
                  type="button"
                  onClick={() => setAdvancedOpen((v) => !v)}
                  aria-expanded={advancedOpen}
                  className="w-full flex items-center justify-between gap-2 py-1 font-data text-[10.5px] uppercase tracking-[0.05em] text-[#DCECE2] hover:text-[#D7ED91] transition-colors cursor-pointer text-left"
                >
                  <span>Advanced (Baseline ₹{inputs.baselinePriceInr}, churn &amp; AI costs)</span>
                  {advancedOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                <AnimatePresence>
                  {advancedOpen && (
                    <motion.div
                      initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 space-y-3.5">
                        <DarkControl
                          id="sim-base-price"
                          label="Baseline subscription price"
                          value={inputs.baselinePriceInr}
                          min={0}
                          max={2500}
                          step={1}
                          prefix="₹"
                          onChange={(v) => update('baselinePriceInr', v)}
                        />
                        <DarkControl
                          id="sim-churn"
                          label="Monthly subscriber churn"
                          value={inputs.monthlyChurnPct}
                          min={0}
                          max={40}
                          step={0.5}
                          unit="%"
                          onChange={(v) => update('monthlyChurnPct', v)}
                        />
                        <DarkControl
                          id="sim-var-cost"
                          label="Variable AI & support cost / sub"
                          value={inputs.variableCostPerSubInr}
                          min={0}
                          max={300}
                          step={5}
                          prefix="₹"
                          onChange={(v) => update('variableCostPerSubInr', v)}
                        />
                        <DarkControl
                          id="sim-fee"
                          label="Payment processing fee"
                          value={inputs.paymentProcessingPct}
                          min={0}
                          max={15}
                          step={0.1}
                          unit="%"
                          onChange={(v) => update('paymentProcessingPct', v)}
                        />
                        <DarkControl
                          id="sim-cac"
                          label="Incremental CAC / paid sub"
                          value={inputs.incrementalCacPerSubInr}
                          min={0}
                          max={400}
                          step={5}
                          prefix="₹"
                          onChange={(v) => update('incrementalCacPerSubInr', v)}
                        />
                        <pre className="bg-[#0F2C24] border border-[#F5F2E9]/15 rounded-[6px] p-3 font-data text-[10px] text-[#DCECE2] overflow-x-auto leading-relaxed">
{`MRR = MAU × Conv × Price
Uplift % = (Prop MRR − Base MRR) ÷ Base MRR × 100
Break-even Conv = Base MRR ÷ (MAU × Prop Price)
Contrib. Margin = MRR − (Subs × Var Cost) − (MRR × Fee %)`}
                        </pre>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right (7 cols): Live Financial Outcomes */}
            <div className="lg:col-span-7 space-y-6">
              {!result.isValid ? (
                <div className="border border-[#F1A58C] bg-[#0F2C24] rounded-[8px] p-4 text-sm text-[#F1A58C]">
                  {result.validationMessage}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 pb-5 border-b border-[#F5F2E9]/15 items-end">
                    <div className="sm:col-span-7">
                      <p className="font-data text-[10.5px] uppercase tracking-[0.08em] text-[#DCECE2]">
                        Proposed Monthly Revenue (MRR)
                      </p>
                      <div className="flex flex-wrap items-baseline gap-3 mt-1">
                        <span className="font-data text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F2E9]">
                          <AnimatedNumber value={result.proposedMrr} formatter={formatInrExact} />
                        </span>
                        <span
                          className={`font-data text-sm sm:text-base font-bold px-2.5 py-0.5 rounded-[6px] ${
                            isNegativeRevenue
                              ? 'bg-[#F1A58C]/25 text-[#F1A58C]'
                              : 'bg-[#D7ED91]/20 text-[#D7ED91]'
                          }`}
                        >
                          {result.revenueUpliftPct === null ? (
                            'N/A'
                          ) : (
                            <AnimatedNumber
                              value={result.revenueUpliftPct}
                              formatter={(v) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`}
                            />
                          )}
                        </span>
                      </div>
                      <p className="font-data text-[11px] text-[#DCECE2]/85 mt-1.5">
                        {formatNumber(result.proposedSubs)} paying students @ ₹{inputs.proposedPriceInr}/mo{' '}
                        <span className="whitespace-nowrap">
                          (vs. {formatNumber(result.baselineSubs)} @ ₹{inputs.baselinePriceInr})
                        </span>
                      </p>
                    </div>

                    <div className="sm:col-span-5 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <p className="font-data text-[9.5px] uppercase tracking-[0.06em] text-[#DCECE2]/80">
                          Baseline MRR
                        </p>
                        <p className="font-data text-sm sm:text-base font-semibold text-[#F5F2E9] mt-0.5">
                          <AnimatedNumber value={result.baselineMrr} formatter={formatInrExact} />
                        </p>
                      </div>
                      <div>
                        <p className="font-data text-[9.5px] uppercase tracking-[0.06em] text-[#DCECE2]/80">
                          Revenue Δ
                        </p>
                        <p
                          className={`font-data text-sm sm:text-base font-semibold mt-0.5 ${
                            isNegativeRevenue ? 'text-[#F1A58C]' : 'text-[#D7ED91]'
                          }`}
                        >
                          {result.mrrDelta >= 0 ? '+' : ''}
                          <AnimatedNumber value={result.mrrDelta} formatter={formatInrExact} />
                        </p>
                      </div>
                      <div>
                        <p className="font-data text-[9.5px] uppercase tracking-[0.06em] text-[#DCECE2]/80">
                          Revenue Parity
                        </p>
                        <p className="font-data text-sm sm:text-base font-semibold text-[#F5F2E9] mt-0.5">
                          {result.breakEvenConversionPct === null ? (
                            'N/A'
                          ) : (
                            <AnimatedNumber
                              value={result.breakEvenConversionPct}
                              formatter={(v) => `${v.toFixed(2)}%`}
                            />
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="font-data text-[9.5px] uppercase tracking-[0.06em] text-[#DCECE2]/80">
                          Margin Parity
                        </p>
                        <p className="font-data text-sm sm:text-base font-semibold text-[#F5D66E] mt-0.5">
                          {result.marginBreakEvenConversionPct === null ? (
                            'N/A'
                          ) : (
                            <AnimatedNumber
                              value={result.marginBreakEvenConversionPct}
                              formatter={(v) => `${v.toFixed(2)}%`}
                            />
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-data text-[10px] uppercase tracking-[0.08em] text-[#DCECE2]">
                      <span>Baseline vs. Proposed</span>
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#F5F2E9]/40" /> Baseline
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#D7ED91]" /> Proposed
                        </span>
                      </div>
                    </div>

                    {comparisonBars.map((bar) => {
                      const bPct = Math.max(0, Math.min(100, (bar.base / maxBar) * 100));
                      const pPct = Math.max(0, Math.min(100, (bar.prop / maxBar) * 100));
                      const propFill = bar.worse ? '#F1A58C' : '#D7ED91';

                      return (
                        <div key={bar.label} className="space-y-1.5">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-2 text-xs">
                            <span className="text-[#F5F2E9]">{bar.label}</span>
                            <span className="font-data text-[11px] shrink-0">
                              <span className="text-[#DCECE2]/80">{formatInrExact(bar.base)}</span>
                              <span className="mx-1.5 text-[#F5F2E9]/40">→</span>
                              <strong style={{ color: propFill }}>{formatInrExact(bar.prop)}</strong>
                            </span>
                          </div>
                          <div className="space-y-1">
                            <div className="h-1.5 w-full bg-[#0F2C24] rounded-full overflow-hidden sim-bar-track">
                              <motion.div
                                animate={{ width: `${bPct}%` }}
                                transition={{ duration: reduced ? 0 : 0.25, ease: EDITORIAL_EASE }}
                                className="h-full bg-[#F5F2E9]/45 rounded-full sim-bar-fill"
                              />
                            </div>
                            <div className="h-2.5 w-full bg-[#0F2C24] rounded-full overflow-hidden sim-bar-track">
                              <motion.div
                                animate={{ width: `${pPct}%` }}
                                transition={{ duration: reduced ? 0 : 0.25, ease: EDITORIAL_EASE }}
                                style={{ backgroundColor: propFill }}
                                className="h-full rounded-full sim-bar-fill"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Distinct Profitability Clarification Box */}
                  <div
                    className={`rounded-[10px] border p-4 text-xs leading-relaxed ${
                      isNegativeRevenue || isNegativeMargin
                        ? 'bg-[#F1A58C]/15 border-[#F1A58C]/45 text-[#F1A58C]'
                        : 'bg-[#0F2C24] border-[#F5F2E9]/15 text-[#DCECE2]'
                    }`}
                  >
                    <strong className="text-[#F5F2E9]">Why revenue parity ≠ contribution-margin parity:</strong>{' '}
                    Lowering price from ₹{inputs.baselinePriceInr} to ₹{inputs.proposedPriceInr} reduces revenue per paying student, requiring{' '}
                    <strong>{formatPct(result.breakEvenConversionPct, 2)}</strong> conversion for revenue parity—but{' '}
                    <strong className="text-[#F5D66E]">{formatPct(result.marginBreakEvenConversionPct, 2)}</strong> to match baseline contribution margin once variable AI inference, processing fees, churn, refunds, and recurring cannibalization are factored in.{' '}
                    {isNegativeRevenue ? (
                      <>
                        Proposed conversion ({inputs.proposedConversionPct}%) currently cuts MRR by{' '}
                        <strong>{formatInrExact(Math.abs(result.mrrDelta))}/mo</strong>.
                      </>
                    ) : isNegativeMargin ? (
                      <>
                        Even with +{formatInrExact(result.mrrDelta)}/mo revenue uplift, <strong>contribution margin falls</strong> by{' '}
                        <strong>
                          {formatInrExact(result.baselineContributionMargin - result.proposedContributionMargin)}/mo
                        </strong>.
                      </>
                    ) : (
                      <>
                        Under current inputs, contribution margin reaches{' '}
                        <strong className="text-[#D7ED91]">{formatInrExact(result.proposedContributionMargin)}/mo</strong> ({formatPct(result.proposedContributionPct)}) vs. {formatInrExact(result.baselineContributionMargin)}/mo baseline; net after incremental CAC is{' '}
                        <strong className="text-[#D7ED91]">{formatInrExact(result.proposedNetAfterCac)}/mo</strong>.
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
