import { useMemo, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronUp, Info, RotateCcw } from 'lucide-react';
import {
  DEFAULT_PLAYGROUND_INPUTS,
  PLAYGROUND_BOUNDS,
  PLAYGROUND_PRESETS,
  computeBottleneckSensitivity,
  computeFunnelMetrics,
  type PlaygroundInputs,
} from '../utils/playgroundMath';
import { LightbulbPrinciple } from './growth-pack/GrowthPackWidgets';
import { PipCharacter } from './growth-pack/PipCharacter';
import { AnimatedNumber, EDITORIAL_EASE, SectionReveal } from './MotionPrimitives';
import { assetUrl } from '../utils/routes';

const formatInt = (v: number) => Math.round(v).toLocaleString('en-US');
const formatPct1 = (v: number) => `${v.toFixed(1)}%`;
const formatPct2 = (v: number) => `${v.toFixed(2)}%`;

export function GrowthPlayground() {
  const reduced = useReducedMotion();
  const [inputs, setInputs] = useState<PlaygroundInputs>(DEFAULT_PLAYGROUND_INPUTS);
  const [activePresetId, setActivePresetId] = useState<'leaky' | 'balanced' | 'strong' | 'custom'>(
    'balanced',
  );
  const [mathOpen, setMathOpen] = useState(false);
  const [loopCycles, setLoopCycles] = useState<1 | 2>(1);
  const [interactionCount, setInteractionCount] = useState(0);

  const metrics = useMemo(() => computeFunnelMetrics(inputs), [inputs]);
  const sensitivity = useMemo(() => computeBottleneckSensitivity(inputs), [inputs]);

  // Transparent 2-cycle compounding comparison (does not mutate baseline 1-cycle metrics)
  const twoCycleComparison = useMemo(() => {
    const a = inputs.activationPct / 100;
    const kRef = inputs.referralPct / 100;
    const refCycle2 = metrics.referralVisitors * a * kRef;
    const totalReach2 = inputs.monthlyVisitors + metrics.referralVisitors + refCycle2;
    const totalActivated2 = totalReach2 * a;
    return {
      refCycle2,
      totalReach2,
      totalActivated2,
      extraActivated: totalActivated2 - metrics.totalActivated,
    };
  }, [inputs.activationPct, inputs.monthlyVisitors, inputs.referralPct, metrics.referralVisitors, metrics.totalActivated]);

  const pipCelebrating = interactionCount >= 3;

  const applyPreset = (id: 'leaky' | 'balanced' | 'strong') => {
    const preset = PLAYGROUND_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setInputs(preset.inputs);
    setActivePresetId(id);
    setInteractionCount((c) => c + 1);
  };

  const updateField = <K extends keyof PlaygroundInputs>(key: K, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
    setActivePresetId('custom');
    setInteractionCount((c) => c + 1);
  };

  const funnelBars = [
    {
      id: 'visitors',
      label: 'Base Monthly Visitors',
      value: inputs.monthlyVisitors,
      pctOfReach: (inputs.monthlyVisitors / Math.max(1, metrics.totalReach)) * 100,
      fill: '#C9D6CE',
      note: 'Organic + direct entry',
    },
    {
      id: 'referral',
      label: '+ Referral Visitors (1-Cycle)',
      value: metrics.referralVisitors,
      pctOfReach: (metrics.referralVisitors / Math.max(1, metrics.totalReach)) * 100,
      fill: '#D7ED91',
      note: `${inputs.referralPct.toFixed(1)}% of direct activated`,
    },
    {
      id: 'activated',
      label: 'Total Activated Users',
      value: metrics.totalActivated,
      pctOfReach: (metrics.totalActivated / Math.max(1, metrics.totalReach)) * 100,
      fill: '#8CE0B4',
      note: `${inputs.activationPct}% reaching first value`,
    },
    {
      id: 'retained',
      label: 'M1 Retained Cohort',
      value: metrics.retainedM1,
      pctOfReach: (metrics.retainedM1 / Math.max(1, metrics.totalReach)) * 100,
      fill: '#F5D66E',
      note: `${inputs.retentionPct}% of activated returning`,
    },
    {
      id: 'paid',
      label: 'Projected Paid Users',
      value: metrics.paidCustomers,
      pctOfReach: (metrics.paidCustomers / Math.max(1, metrics.totalReach)) * 100,
      fill: '#F1A58C',
      note: `${inputs.conversionPct.toFixed(1)}% paid conversion`,
    },
  ];

  const sliderConfigs: Array<{
    key: keyof PlaygroundInputs;
    label: string;
    helper: string;
    min: number;
    max: number;
    step: number;
    display: string;
  }> = [
    {
      key: 'monthlyVisitors',
      label: 'Monthly Visitors (V)',
      helper: 'Top-of-funnel monthly visits entering the product.',
      ...PLAYGROUND_BOUNDS.monthlyVisitors,
      display: formatInt(inputs.monthlyVisitors),
    },
    {
      key: 'activationPct',
      label: 'Activation Rate (a)',
      helper: '% of visitors reaching first meaningful value.',
      ...PLAYGROUND_BOUNDS.activationPct,
      display: `${inputs.activationPct}%`,
    },
    {
      key: 'retentionPct',
      label: 'Month-1 Retention Rate (r)',
      helper: '% of activated users returning at Month 1.',
      ...PLAYGROUND_BOUNDS.retentionPct,
      display: `${inputs.retentionPct}%`,
    },
    {
      key: 'referralPct',
      label: 'Referral Rate (k_ref)',
      helper: '% of activated users bringing a new visitor.',
      ...PLAYGROUND_BOUNDS.referralPct,
      display: `${inputs.referralPct.toFixed(1)}%`,
    },
    {
      key: 'conversionPct',
      label: 'Paid Conversion Rate (c)',
      helper: '% of activated users converting to a paid tier.',
      ...PLAYGROUND_BOUNDS.conversionPct,
      display: `${inputs.conversionPct.toFixed(1)}%`,
    },
  ];

  return (
    <section id="playground" className="scroll-mt-24 py-14 sm:py-18 border-b border-[#DAD4C4]">
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <div className="dark-surface rounded-[20px] bg-[#173F35] text-[#F5F2E9] border-[1.5px] border-[#20231F] lab-grid-dark p-5 sm:p-8 lg:p-10 shadow-[6px_6px_0_rgba(32,35,31,0.14)]">
            {/* Header & Hypothetical Disclaimer */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#F5F2E9]/15">
              <div>
                <div className="inline-flex items-center gap-2 font-data text-[11px] font-bold tracking-[0.06em] uppercase text-[#D7ED91] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#D7ED91]" aria-hidden="true" />
                  <span>03 / INTERACTIVE SANDBOX</span>
                </div>
                <h2 className="font-editorial section-heading text-[#F5F2E9]">
                  Growth Funnel &amp; Loop Playground
                </h2>
              </div>

              <div className="flex items-center gap-3 self-start lg:self-auto">
                <LightbulbPrinciple principle="goodhart" tone="dark" />
                <button
                  type="button"
                  onClick={() => applyPreset('balanced')}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-[8px] border border-[#F5F2E9]/25 bg-[#112F27] text-[12px] font-bold text-[#F5F2E9] hover:border-[#D7ED91] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#D7ED91]" aria-hidden="true" />
                  <span>Reset Baseline</span>
                </button>
              </div>
            </div>

            {/* Mandatory Hypothetical Banner */}
            <div className="mt-5 rounded-[10px] bg-[#112F27] border border-[#F5D66E]/45 px-4 py-3 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#F5D66E] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-data text-[11.5px] sm:text-[12px] leading-relaxed text-[#F5D66E]">
                HYPOTHETICAL MODEL — Uses synthetic inputs to illustrate how activation, retention,
                referrals, and conversion interact across a product funnel. Not derived from
                proprietary company data.
              </p>
            </div>

            {/* Quick Scenario Presets */}
            <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5">
              <span className="font-data text-[11px] uppercase tracking-[0.05em] text-[#C9D6CE] sm:mr-1">
                Presets:
              </span>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2">
                {PLAYGROUND_PRESETS.map((preset) => {
                  const isActive = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      aria-pressed={isActive}
                      className={`min-h-[44px] px-3.5 py-2 rounded-[9px] border text-[12.5px] font-bold text-left sm:text-center transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#D7ED91] text-[#20231F] border-[#D7ED91]'
                          : 'bg-[#112F27] text-[#F5F2E9] border-[#F5F2E9]/20 hover:border-[#D7ED91]/70'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Interactive Split */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Panel: 5 Exact Sliders */}
              <div className="lg:col-span-5 rounded-[14px] bg-[#112F27]/90 border border-[#F5F2E9]/15 p-4 sm:p-5 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F5F2E9]/12 pb-2.5">
                  <span className="font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#D7ED91]">
                    Funnel Parameters
                  </span>
                  <span className="font-data text-[11px] text-[#C9D6CE]">
                    {activePresetId === 'custom' ? 'Custom Values' : 'Preset Active'}
                  </span>
                </div>

                {sliderConfigs.map((cfg) => {
                  const sliderId = `playground-${cfg.key}`;
                  return (
                    <div key={cfg.key} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor={sliderId}
                          className="text-[13px] font-bold text-[#F5F2E9] cursor-pointer"
                        >
                          {cfg.label}
                        </label>
                        <span className="font-data text-[14px] font-bold text-[#D7ED91] tabular-nums">
                          {cfg.display}
                        </span>
                      </div>
                      <input
                        id={sliderId}
                        type="range"
                        min={cfg.min}
                        max={cfg.max}
                        step={cfg.step}
                        value={inputs[cfg.key]}
                        aria-valuetext={cfg.display}
                        onChange={(e) => updateField(cfg.key, Number(e.target.value))}
                        className="dark-range"
                      />
                      <div className="flex items-center justify-between text-[11px] text-[#C9D6CE]">
                        <span>{cfg.helper}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Panel: Live KPIs + Funnel Waterfall + Bottleneck Sensitivity */}
              <div className="lg:col-span-7 space-y-5">
                {/* 4 Top KPI Telemetry Tiles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-[12px] bg-[#112F27] border border-[#F5F2E9]/15 p-3.5">
                    <div className="font-data text-[11px] text-[#C9D6CE]">Effective Reach</div>
                    <div className="font-data text-[22px] sm:text-[24px] font-bold text-[#F5F2E9] mt-1 tabular-nums">
                      <AnimatedNumber value={metrics.totalReach} formatter={formatInt} />
                    </div>
                    <div className="font-data text-[11px] text-[#D7ED91] mt-1 tabular-nums">
                      +{formatInt(metrics.referralVisitors)} referrals
                    </div>
                  </div>

                  <div className="rounded-[12px] bg-[#112F27] border border-[#F5F2E9]/15 p-3.5">
                    <div className="font-data text-[11px] text-[#C9D6CE]">Activated Users</div>
                    <div className="font-data text-[22px] sm:text-[24px] font-bold text-[#F5F2E9] mt-1 tabular-nums">
                      <AnimatedNumber value={metrics.totalActivated} formatter={formatInt} />
                    </div>
                    <div className="font-data text-[11px] text-[#C9D6CE] mt-1 tabular-nums">
                      Direct: {formatInt(metrics.directActivated)}
                    </div>
                  </div>

                  <div className="rounded-[12px] bg-[#112F27] border border-[#F5F2E9]/15 p-3.5">
                    <div className="font-data text-[11px] text-[#C9D6CE]">M1 Retained</div>
                    <div className="font-data text-[22px] sm:text-[24px] font-bold text-[#F5D66E] mt-1 tabular-nums">
                      <AnimatedNumber value={metrics.retainedM1} formatter={formatInt} />
                    </div>
                    <div className="font-data text-[11px] text-[#C9D6CE] mt-1 tabular-nums">
                      {inputs.retentionPct}% of activated
                    </div>
                  </div>

                  <div className="rounded-[12px] bg-[#112F27] border border-[#D7ED91]/35 p-3.5">
                    <div className="font-data text-[11px] text-[#D7ED91]">Projected Paid</div>
                    <div className="font-data text-[22px] sm:text-[24px] font-bold text-[#D7ED91] mt-1 tabular-nums">
                      <AnimatedNumber value={metrics.paidCustomers} formatter={formatInt} />
                    </div>
                    <div className="font-data text-[11px] text-[#F1A58C] mt-1 tabular-nums">
                      <AnimatedNumber
                        value={metrics.netVisitorToPaidPct}
                        formatter={(v) => `${formatPct2(v)} net`}
                      />
                    </div>
                  </div>
                </div>

                {/* Live Funnel Waterfall + Referral Loop Feedback */}
                <div className="rounded-[14px] bg-[#112F27]/90 border border-[#F5F2E9]/15 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#D7ED91]">
                      {loopCycles === 1 ? '1-Cycle Funnel & Referral' : '2-Cycle Compounding Comparison'}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <div
                        role="group"
                        aria-label="Toggle referral compounding cycles"
                        className="inline-flex rounded-[7px] border border-[#F5F2E9]/20 bg-[#173F35] p-0.5 gap-0.5"
                      >
                        {([1, 2] as const).map((cycle) => {
                          const active = loopCycles === cycle;
                          return (
                            <button
                              key={cycle}
                              type="button"
                              onClick={() => setLoopCycles(cycle)}
                              aria-pressed={active}
                              className={`min-h-[28px] px-2.5 rounded-[5px] font-data text-[10.5px] font-bold cursor-pointer transition-colors ${
                                active
                                  ? 'bg-[#D7ED91] text-[#20231F]'
                                  : 'text-[#C9D6CE] hover:text-[#F5F2E9]'
                              }`}
                            >
                              {cycle}-Cycle{cycle === 2 ? ' Loop' : ''}
                            </button>
                          );
                        })}
                      </div>
                      <span className="font-data text-[11px] text-[#C9D6CE] tabular-nums">
                        M:{' '}
                        <strong className="text-[#F5F2E9]">
                          {metrics.loopCapped || metrics.steadyStateMultiplier === null
                            ? 'Capped'
                            : `${metrics.steadyStateMultiplier.toFixed(3)}×`}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {funnelBars.map((bar) => {
                      const scaleVal = Math.max(0.02, Math.min(1, bar.pctOfReach / 100));
                      return (
                        <div key={bar.id} className="space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12px]">
                            <span className="font-semibold text-[#F5F2E9]">{bar.label}</span>
                            <span className="font-data text-[#C9D6CE] tabular-nums">
                              <strong className="text-[#F5F2E9]">{formatInt(bar.value)}</strong> ·{' '}
                              {bar.note}
                            </span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-[#173F35] border border-[#F5F2E9]/10 overflow-hidden">
                            <div
                              className="h-full w-full rounded-full origin-left transition-transform duration-300 ease-out will-change-transform"
                              style={{
                                transform: `scaleX(${scaleVal.toFixed(4)})`,
                                backgroundColor: bar.fill,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {loopCycles === 2 && (
                    <div className="mt-4 rounded-[9px] bg-[#173F35] border border-[#D7ED91]/40 px-3.5 py-2.5 font-data text-[11px] leading-relaxed text-[#C9D6CE]">
                      <strong className="text-[#D7ED91]">Cycle-2 Echo (transparent math):</strong>{' '}
                      +{formatInt(twoCycleComparison.refCycle2)} extra referral visits →{' '}
                      <strong className="text-[#F5F2E9]">
                        {formatInt(twoCycleComparison.totalReach2)}
                      </strong>{' '}
                      total reach (+{formatInt(twoCycleComparison.extraActivated)} extra activated
                      users vs. 1-cycle view). Formula: <code>ref₂ = ref₁ × a × k_ref</code>.
                    </div>
                  )}

                  {/* Compact SVG Loop Return Indicator + Pip Assistant */}
                  <div className="mt-4 pt-3.5 border-t border-[#F5F2E9]/12 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[12px] text-[#C9D6CE]">
                      <svg
                        viewBox="0 0 38 24"
                        className="w-9 h-6 shrink-0"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 18 C 4 6, 30 6, 32 14"
                          stroke="#D7ED91"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M28 13 L 33 17 L 35 11"
                          stroke="#D7ED91"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>
                        <strong className="text-[#D7ED91]">
                          +{formatInt(metrics.referralVisitors)}
                        </strong>{' '}
                        referral visitors feed back into total monthly reach ({formatInt(metrics.totalReach)}).
                      </span>
                    </div>

                    <div className="flex items-center gap-2 rounded-[9px] bg-[#173F35] border border-[#F5F2E9]/15 px-2.5 py-1.5">
                      <PipCharacter
                        pose={pipCelebrating ? 'celebrating' : 'observing'}
                        size={38}
                        bubbleSide="left"
                      />
                      <span className="font-data text-[10.5px] leading-snug text-[#F5F2E9] max-w-[200px]">
                        {pipCelebrating
                          ? 'Hypothesis locked. Now check if contribution margin survives compute!'
                          : `Tweaks: ${interactionCount}/3 — drag sliders to test leverage.`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Marginal Bottleneck Sensitivity Engine (+5 pp) */}
                <div className="rounded-[14px] bg-[#112F27] border border-[#D7ED91]/40 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#D7ED91]">
                      Marginal Bottleneck Sensitivity (+5 pp Single-Lever Test)
                    </span>
                    <span className="font-data text-[11px] px-2 py-0.5 rounded bg-[#D7ED91] text-[#20231F] font-bold">
                      Diagnostic Live
                    </span>
                  </div>

                  <p className="text-[13px] leading-relaxed text-[#F5F2E9] mb-4">
                    {sensitivity.activationVsReferralNote}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {sensitivity.levers.map((lev) => {
                      const isTopUpstream =
                        lev.lever === sensitivity.topPaidLever.lever ||
                        lev.lever === sensitivity.topRetainedLever.lever;
                      return (
                        <div
                          key={lev.lever}
                          className={`rounded-[10px] p-3 border ${
                            isTopUpstream
                              ? 'bg-[#173F35] border-[#D7ED91]'
                              : 'bg-[#173F35]/55 border-[#F5F2E9]/15'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-data text-[11.5px] font-bold text-[#F5F2E9]">
                              {lev.label}
                            </span>
                            <span className="font-data text-[11px] text-[#C9D6CE] tabular-nums">
                              {lev.fromPct}% → {lev.toPct}%
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-data text-[11.5px] tabular-nums">
                            <span className="text-[#C9D6CE]">
                              Paid lift:{' '}
                              <strong className="text-[#D7ED91]">
                                +{formatPct1(lev.paidDeltaPct)}
                              </strong>
                            </span>
                            <span className="text-[#C9D6CE]">
                              M1 Ret lift:{' '}
                              <strong className="text-[#F5D66E]">
                                +{formatPct1(lev.retainedDeltaPct)}
                              </strong>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Collapsible Plain-English Math Drawer */}
                <div className="rounded-[12px] bg-[#112F27]/80 border border-[#F5F2E9]/15">
                  <button
                    type="button"
                    onClick={() => setMathOpen((v) => !v)}
                    aria-expanded={mathOpen}
                    className="w-full min-h-[46px] px-4 py-3 flex items-center justify-between gap-2 text-left text-[13px] font-bold text-[#F5F2E9] hover:text-[#D7ED91] cursor-pointer"
                  >
                    <span>How the math works (deterministic funnel &amp; loop equations)</span>
                    {mathOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-[#D7ED91]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-[#D7ED91]" aria-hidden="true" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {mathOpen && (
                      <m.div
                        initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.22, ease: EDITORIAL_EASE }}
                        className="overflow-hidden border-t border-[#F5F2E9]/12"
                      >
                        <div className="p-4 space-y-3 text-[12.5px] leading-relaxed text-[#C9D6CE]">
                          <p>
                            Because <strong className="text-[#F5F2E9]">Activation (a)</strong> sits
                            upstream of M1 Retention, Referral generation, and Paid Conversion,
                            lifting Activation compounds across both direct visitors and the
                            referred visitors they invite.
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-data text-[11px] bg-[#173F35] p-3 rounded-[8px] border border-[#F5F2E9]/10">
                            <div>Activated_direct = V × a</div>
                            <div>Referral_visitors = Activated_direct × k_ref</div>
                            <div>V_total = V + Referral_visitors</div>
                            <div>Activated_total = V_total × a</div>
                            <div>Retained_M1 = Activated_total × r</div>
                            <div>Paid_customers = Activated_total × c</div>
                            <div className="sm:col-span-2 text-[#D7ED91]">
                              Steady-state theoretical multiplier M = 1 / (1 − a·k_ref) when a·k_ref
                              &lt; 0.95
                            </div>
                          </div>
                          <div className="pt-1">
                            <a
                              href={assetUrl('case-studies/ai-subscription-paradox/#simulator')}
                              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-[8px] bg-[#D7ED91] text-[#20231F] font-bold text-[12px] hover:bg-[#F5D66E] transition-colors"
                            >
                              <span>Explore Real INR Unit Economics &amp; Margin Break-Even</span>
                              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
