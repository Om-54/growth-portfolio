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
import { useRecruiterMode } from '../utils/recruiterMode';
import { LightbulbPrinciple, useOffscreenPause } from './growth-pack/GrowthPackWidgets';
import { PipCharacter } from './growth-pack/PipCharacter';
import {
  AnimatedNumber,
  DELTA_POP_SPRING,
  DIAL_SPRING,
  EDITORIAL_EASE,
  SectionReveal,
  TACTILE_SPRING,
} from './MotionPrimitives';
import { assetUrl } from '../utils/routes';

const formatInt = (v: number) => Math.round(v).toLocaleString('en-US');
const formatPct1 = (v: number) => `${v.toFixed(1)}%`;
const formatPct2 = (v: number) => `${v.toFixed(2)}%`;

function formatSignedDeltaPct(live: number, base: number): { label: string; tone: 'pos' | 'neg' | 'flat' } {
  if (base <= 0) return { label: '—', tone: 'flat' };
  const pct = ((live - base) / base) * 100;
  if (Math.abs(pct) < 0.05) return { label: 'Baseline', tone: 'flat' };
  return {
    label: `${pct > 0 ? '+' : ''}${pct.toFixed(1)}%`,
    tone: pct > 0 ? 'pos' : 'neg',
  };
}

export function GrowthPlayground() {
  const reduced = useReducedMotion();
  const { recruiterMode } = useRecruiterMode();
  const { ref: sectionRef, inView } = useOffscreenPause<HTMLElement>();
  const [inputs, setInputs] = useState<PlaygroundInputs>(DEFAULT_PLAYGROUND_INPUTS);
  const [activePresetId, setActivePresetId] = useState<'leaky' | 'balanced' | 'strong' | 'custom'>(
    'balanced',
  );
  const [mathOpen, setMathOpen] = useState(false);
  const [loopCycles, setLoopCycles] = useState<1 | 2>(1);
  const [interactionCount, setInteractionCount] = useState(0);
  const [resetSpin, setResetSpin] = useState(0);

  const baselineMetrics = useMemo(() => computeFunnelMetrics(DEFAULT_PLAYGROUND_INPUTS), []);
  const metrics = useMemo(() => computeFunnelMetrics(inputs), [inputs]);
  const sensitivity = useMemo(() => computeBottleneckSensitivity(inputs), [inputs]);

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

  const activePreset = PLAYGROUND_PRESETS.find((p) => p.id === activePresetId);
  const pipPose = interactionCount >= 3 ? 'celebrating' : interactionCount >= 1 ? 'experimenting' : 'observing';
  const animateAmbient = inView && !reduced && !recruiterMode;

  const applyPreset = (id: 'leaky' | 'balanced' | 'strong', isReset = false) => {
    const preset = PLAYGROUND_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setInputs(preset.inputs);
    setActivePresetId(id);
    if (isReset) {
      setResetSpin((s) => s + 1);
    } else {
      setInteractionCount((c) => c + 1);
    }
  };

  const updateField = <K extends keyof PlaygroundInputs>(key: K, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
    setActivePresetId('custom');
    setInteractionCount((c) => c + 1);
  };

  const maxReachScale = Math.max(1, metrics.totalReach, baselineMetrics.totalReach);

  const funnelBars = [
    {
      id: 'visitors',
      label: 'Base Monthly Visitors',
      value: inputs.monthlyVisitors,
      baseVal: DEFAULT_PLAYGROUND_INPUTS.monthlyVisitors,
      liveScale: inputs.monthlyVisitors / maxReachScale,
      baseScale: DEFAULT_PLAYGROUND_INPUTS.monthlyVisitors / maxReachScale,
      fill: '#C9D6CE',
      note: 'Organic + direct entry',
    },
    {
      id: 'referral',
      label: '+ Referral Visitors (1-Cycle)',
      value: metrics.referralVisitors,
      baseVal: baselineMetrics.referralVisitors,
      liveScale: metrics.referralVisitors / maxReachScale,
      baseScale: baselineMetrics.referralVisitors / maxReachScale,
      fill: '#D7ED91',
      note: `${inputs.referralPct.toFixed(1)}% of direct activated`,
    },
    {
      id: 'activated',
      label: 'Total Activated Users',
      value: metrics.totalActivated,
      baseVal: baselineMetrics.totalActivated,
      liveScale: metrics.totalActivated / maxReachScale,
      baseScale: baselineMetrics.totalActivated / maxReachScale,
      fill: '#8CE0B4',
      note: `${inputs.activationPct}% reaching first value`,
    },
    {
      id: 'retained',
      label: 'M1 Retained Cohort',
      value: metrics.retainedM1,
      baseVal: baselineMetrics.retainedM1,
      liveScale: metrics.retainedM1 / maxReachScale,
      baseScale: baselineMetrics.retainedM1 / maxReachScale,
      fill: '#F5D66E',
      note: `${inputs.retentionPct}% of activated returning`,
    },
    {
      id: 'paid',
      label: 'Projected Paid Users',
      value: metrics.paidCustomers,
      baseVal: baselineMetrics.paidCustomers,
      liveScale: metrics.paidCustomers / maxReachScale,
      baseScale: baselineMetrics.paidCustomers / maxReachScale,
      fill: '#F1A58C',
      note: `${inputs.conversionPct.toFixed(1)}% paid conversion`,
    },
  ];

  const kpiItems = [
    {
      id: 'reach',
      label: 'Effective Reach',
      value: metrics.totalReach,
      base: baselineMetrics.totalReach,
      fmt: formatInt,
      color: 'text-[#F5F2E9]',
    },
    {
      id: 'act',
      label: 'Activated Users',
      value: metrics.totalActivated,
      base: baselineMetrics.totalActivated,
      fmt: formatInt,
      color: 'text-[#8CE0B4]',
    },
    {
      id: 'ret',
      label: 'M1 Retained',
      value: metrics.retainedM1,
      base: baselineMetrics.retainedM1,
      fmt: formatInt,
      color: 'text-[#F5D66E]',
    },
    {
      id: 'paid',
      label: 'Projected Paid',
      value: metrics.paidCustomers,
      base: baselineMetrics.paidCustomers,
      fmt: formatInt,
      color: 'text-[#D7ED91]',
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
    formatter: (v: number) => string;
  }> = [
    {
      key: 'monthlyVisitors',
      label: 'Monthly Visitors (V)',
      helper: 'Top-of-funnel monthly visits entering the product.',
      ...PLAYGROUND_BOUNDS.monthlyVisitors,
      display: formatInt(inputs.monthlyVisitors),
      formatter: formatInt,
    },
    {
      key: 'activationPct',
      label: 'Activation Rate (a)',
      helper: '% of visitors reaching first meaningful value.',
      ...PLAYGROUND_BOUNDS.activationPct,
      display: `${inputs.activationPct}%`,
      formatter: (v) => `${v}%`,
    },
    {
      key: 'retentionPct',
      label: 'Month-1 Retention Rate (r)',
      helper: '% of activated users returning at Month 1.',
      ...PLAYGROUND_BOUNDS.retentionPct,
      display: `${inputs.retentionPct}%`,
      formatter: (v) => `${v}%`,
    },
    {
      key: 'referralPct',
      label: 'Referral Rate (k_ref)',
      helper: '% of activated users bringing a new visitor.',
      ...PLAYGROUND_BOUNDS.referralPct,
      display: `${inputs.referralPct.toFixed(1)}%`,
      formatter: (v) => `${v.toFixed(1)}%`,
    },
    {
      key: 'conversionPct',
      label: 'Paid Conversion Rate (c)',
      helper: '% of activated users converting to a paid tier.',
      ...PLAYGROUND_BOUNDS.conversionPct,
      display: `${inputs.conversionPct.toFixed(1)}%`,
      formatter: (v) => `${v.toFixed(1)}%`,
    },
  ];

  // Dynamic band scaleY values clamped for readable schematic funnel shape
  const bandActScale = Math.max(0.35, Math.min(0.92, inputs.activationPct / 70));
  const bandRetScale = Math.max(0.26, Math.min(0.75, (inputs.activationPct / 80) * (inputs.retentionPct / 65)));
  const bandPaidScale = Math.max(0.2, Math.min(0.55, (inputs.conversionPct / 15) * 0.8 + 0.14));

  return (
    <section
      ref={sectionRef}
      data-in-view={inView ? 'true' : 'false'}
      id="playground"
      className="scroll-mt-24 py-14 sm:py-18 border-b border-[#DAD4C4]"
    >
      <div className="lab-container px-4 sm:px-6 lg:px-10">
        <SectionReveal>
          <div className="dark-surface rounded-[18px] bg-[#173F35] text-[#F5F2E9] border-[1.5px] border-[#20231F] lab-grid-dark p-5 sm:p-8 lg:p-10 shadow-[6px_6px_0_rgba(32,35,31,0.14)]">
            {/* Header & Hypothetical Disclaimer */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#F5F2E9]/15">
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
                  onClick={() => applyPreset('balanced', true)}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-[8px] border border-[#F5F2E9]/25 bg-[#112F27] text-[12px] font-bold text-[#F5F2E9] hover:border-[#D7ED91] cursor-pointer"
                >
                  <RotateCcw
                    className="w-3.5 h-3.5 text-[#D7ED91] transition-transform duration-300"
                    style={{ transform: `rotate(${-resetSpin * 180}deg)` }}
                    aria-hidden="true"
                  />
                  <span>Reset Baseline</span>
                </button>
              </div>
            </div>

            {/* Mandatory Hypothetical Hairline Banner */}
            <div className="mt-4 py-2.5 border-b border-[#F5D66E]/35 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#F5D66E] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-data text-[11.5px] leading-relaxed text-[#F5D66E]">
                HYPOTHETICAL MODEL — Synthetic inputs demonstrating how activation, retention,
                referrals, and conversion compound. Compare your experiment against the locked{' '}
                <strong>Balanced Baseline</strong> tick marks below.
              </p>
            </div>

            {/* Quick Scenario Presets with sliding layoutId pill + rendered preset.description */}
            <div className="mt-5 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5">
                <span className="font-data text-[11px] uppercase tracking-[0.05em] text-[#C9D6CE] sm:mr-1">
                  Scenarios:
                </span>
                <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-1.5 p-1 rounded-[10px] bg-[#112F27] border border-[#F5F2E9]/15">
                  {PLAYGROUND_PRESETS.map((preset) => {
                    const isActive = activePresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset.id)}
                        aria-pressed={isActive}
                        className={`relative min-h-[40px] px-3.5 py-2 rounded-[7px] text-[12.5px] font-bold text-left sm:text-center transition-colors cursor-pointer ${
                          isActive ? 'text-[#20231F]' : 'text-[#F5F2E9] hover:text-[#D7ED91]'
                        }`}
                      >
                        {isActive && (
                          <m.span
                            layoutId="playground-preset-pill"
                            transition={reduced || recruiterMode ? { duration: 0 } : TACTILE_SPRING}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-[7px] bg-[#D7ED91]"
                          />
                        )}
                        <span className="relative z-10">{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="font-data text-[11.5px] text-[#C9D6CE]">
                {activePreset
                  ? `${activePreset.shortLabel}: ${activePreset.description}`
                  : 'Custom Experiment: Compare your live assumptions against Balanced Baseline (25k visits, 35% act., 28% M1 ret., 8% ref., 4% conv. → 360 paid / 2,519 retained).'}
              </p>
            </div>

            {/* Open Dark-Grid KPI Readout Strip (replaces 4 nested boxes) */}
            <div className="mt-6 py-4 border-y border-[#F5F2E9]/15 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#F5F2E9]/15">
              {kpiItems.map((kpi, idx) => {
                const delta = formatSignedDeltaPct(kpi.value, kpi.base);
                return (
                  <div key={kpi.id} className={idx > 0 ? 'lg:pl-6' : 'lg:pr-6'}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-data text-[10.5px] uppercase tracking-[0.05em] text-[#C9D6CE]">
                        {kpi.label}
                      </span>
                      <m.span
                        key={`${kpi.id}-${delta.label}`}
                        initial={reduced ? false : { scale: 0.88, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={DELTA_POP_SPRING}
                        className={`font-data text-[10.5px] font-bold tabular-nums ${
                          delta.tone === 'pos'
                            ? 'text-[#D7ED91]'
                            : delta.tone === 'neg'
                            ? 'text-[#F1A58C]'
                            : 'text-[#C9D6CE]/70'
                        }`}
                      >
                        {delta.label}
                      </m.span>
                    </div>
                    <div className={`font-data text-[24px] sm:text-[28px] font-bold tabular-nums mt-1 ${kpi.color}`}>
                      <AnimatedNumber value={kpi.value} formatter={kpi.fmt} durationMs={180} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Main Interactive Split (flattened — single surface separation) */}
            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Panel: 5 Exact Sliders */}
              <div className="lg:col-span-5 lg:border-r lg:border-[#F5F2E9]/15 lg:pr-8 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F5F2E9]/15 pb-2.5">
                  <span className="font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#D7ED91]">
                    Funnel Parameters
                  </span>
                  <span className="font-data text-[11px] text-[#C9D6CE]">
                    {activePresetId === 'custom' ? 'Experiment Modified' : 'Preset Active'}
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
                        <span className="font-data tabular-nums ml-2 shrink-0 opacity-80">
                          {cfg.formatter(DEFAULT_PLAYGROUND_INPUTS[cfg.key])} base
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Context-Aware Pip Assistant */}
                <div className="pt-4 border-t border-[#F5F2E9]/15 flex items-center gap-3">
                  <PipCharacter
                    pose={pipPose}
                    size={46}
                    bubbleSide="right"
                    inView={inView}
                  />
                  <div className="font-data text-[11px] leading-snug text-[#C9D6CE]">
                    {interactionCount >= 3 ? (
                      <span className="text-[#D7ED91]">
                        Hypothesis locked. Now check if contribution margin survives compute!
                      </span>
                    ) : interactionCount >= 1 ? (
                      <span>
                        Experiment active ({interactionCount}/3 tweaks). Watch ghost ticks for
                        baseline delta.
                      </span>
                    ) : (
                      <span>Drag any slider to test how upstream activation shifts the loop.</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Panel: Animated Schematic Funnel + Dual Baseline/Live Bars + Sensitivity Ledger */}
              <div className="lg:col-span-7 space-y-6">
                {/* Dynamic GPU-Scaled Cascading Funnel Schematic */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#D7ED91]">
                      {loopCycles === 1 ? '1-Cycle Funnel & Baseline Tick' : '2-Cycle Compounding Comparison'}
                    </span>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <div
                        role="group"
                        aria-label="Toggle referral compounding cycles"
                        className="inline-flex rounded-[7px] border border-[#F5F2E9]/20 bg-[#112F27] p-0.5 gap-0.5"
                      >
                        {([1, 2] as const).map((cycle) => {
                          const active = loopCycles === cycle;
                          return (
                            <button
                              key={cycle}
                              type="button"
                              onClick={() => setLoopCycles(cycle)}
                              aria-pressed={active}
                              className={`relative min-h-[30px] px-2.5 rounded-[5px] font-data text-[10.5px] font-bold cursor-pointer transition-colors ${
                                active ? 'text-[#20231F]' : 'text-[#C9D6CE] hover:text-[#F5F2E9]'
                              }`}
                            >
                              {active && (
                                <m.span
                                  layoutId="playground-cycle-thumb"
                                  transition={reduced || recruiterMode ? { duration: 0 } : TACTILE_SPRING}
                                  aria-hidden="true"
                                  className="absolute inset-0 rounded-[5px] bg-[#D7ED91]"
                                />
                              )}
                              <span className="relative z-10">
                                {cycle}-Cycle{cycle === 2 ? ' Loop' : ''}
                              </span>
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

                  {/* Proportional GPU Funnel Shape with subtle moving flow dots */}
                  <div className="relative mb-4 h-16 grid grid-cols-4 gap-1.5 items-center overflow-hidden" aria-hidden="true">
                    {animateAmbient && (
                      <svg
                        viewBox="0 0 400 64"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-full h-full pointer-events-none z-20"
                      >
                        <circle
                          cx="12"
                          cy="20"
                          r="2.4"
                          fill="#D7ED91"
                          className="ambient-anim gl-funnel-dot"
                          style={{ '--fx': '372px', '--fy': '12px', animationDelay: '0s' } as React.CSSProperties}
                        />
                        <circle
                          cx="12"
                          cy="44"
                          r="2.2"
                          fill="#F5D66E"
                          className="ambient-anim gl-funnel-dot"
                          style={{ '--fx': '276px', '--fy': '-12px', animationDelay: '1.15s' } as React.CSSProperties}
                        />
                        <circle
                          cx="12"
                          cy="32"
                          r="2"
                          fill="#FAF8F2"
                          className="ambient-anim gl-funnel-dot"
                          style={{ '--fx': '372px', '--fy': '0px', animationDelay: '2.25s' } as React.CSSProperties}
                        />
                      </svg>
                    )}
                    {[
                      { label: 'REACH', scaleY: 1, bg: 'bg-[#C9D6CE]/35 border-[#C9D6CE]/60' },
                      { label: 'ACTIVATE', scaleY: bandActScale, bg: 'bg-[#8CE0B4]/35 border-[#8CE0B4]/70' },
                      { label: 'RETAIN', scaleY: bandRetScale, bg: 'bg-[#F5D66E]/35 border-[#F5D66E]/70' },
                      { label: 'PAID', scaleY: bandPaidScale, bg: 'bg-[#F1A58C]/40 border-[#F1A58C]/80' },
                    ].map((band) => (
                      <div key={band.label} className="relative h-full flex items-center justify-center">
                        <m.div
                          className={`absolute inset-x-0 h-full rounded-[5px] border ${band.bg} origin-center`}
                          animate={{ scaleY: band.scaleY }}
                          transition={reduced ? { duration: 0 } : DIAL_SPRING}
                        />
                        <span className="relative z-10 font-data text-[9.5px] font-bold tracking-[0.05em] text-[#F5F2E9]">
                          {band.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Dual Baseline vs. Experiment Bars */}
                  <div className="space-y-3.5">
                    {funnelBars.map((bar) => {
                      const liveScale = Math.max(0.02, Math.min(1, bar.liveScale));
                      const baseTickPct = Math.max(2, Math.min(99, bar.baseScale * 100));
                      const delta = formatSignedDeltaPct(bar.value, bar.baseVal);
                      return (
                        <div key={bar.id} className="space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12px]">
                            <span className="font-semibold text-[#F5F2E9]">{bar.label}</span>
                            <span className="font-data text-[#C9D6CE] tabular-nums">
                              <strong className="text-[#F5F2E9]">{formatInt(bar.value)}</strong>{' '}
                              {delta.tone !== 'flat' && (
                                <span className={delta.tone === 'pos' ? 'text-[#D7ED91]' : 'text-[#F1A58C]'}>
                                  ({delta.label})
                                </span>
                              )}{' '}
                              · {bar.note}
                            </span>
                          </div>
                          <div className="relative h-3 w-full rounded-full bg-[#112F27] border border-[#F5F2E9]/12 overflow-hidden">
                            {/* Ghost Baseline Layer */}
                            <div
                              className="absolute inset-y-0 left-0 w-full bg-[#F5F2E9]/14 origin-left"
                              style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, bar.baseScale)).toFixed(4)})` }}
                            />
                            {/* Live Experimental Layer */}
                            <m.div
                              className="relative h-full w-full rounded-full origin-left"
                              animate={{ scaleX: liveScale }}
                              transition={reduced ? { duration: 0 } : DIAL_SPRING}
                              style={{ backgroundColor: bar.fill }}
                            />
                            {/* Baseline Reference Tick */}
                            <span
                              aria-hidden="true"
                              className="absolute top-0 bottom-0 w-[2px] bg-[#F5F2E9]/85 z-10 pointer-events-none"
                              style={{ left: `${baseTickPct.toFixed(1)}%` }}
                              title={`Balanced baseline: ${formatInt(bar.baseVal)}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {loopCycles === 2 && (
                    <div className="mt-4 pt-3 border-t border-[#D7ED91]/35 font-data text-[11px] leading-relaxed text-[#C9D6CE]">
                      <strong className="text-[#D7ED91]">Cycle-2 Echo (bars show 1-cycle base):</strong>{' '}
                      +{formatInt(twoCycleComparison.refCycle2)} extra referral visits →{' '}
                      <strong className="text-[#F5F2E9]">
                        {formatInt(twoCycleComparison.totalReach2)}
                      </strong>{' '}
                      total reach (+{formatInt(twoCycleComparison.extraActivated)} extra activated
                      users). <em>Why compare cycles?</em> Small activation lifts compound twice because
                      referred visitors must also activate before referring again. Formula:{' '}
                      <code>ref₂ = ref₁ × a × k_ref</code>.
                    </div>
                  )}
                </div>

                {/* Marginal Bottleneck Sensitivity — Flattened Tabular Hairline Ledger */}
                <div className="pt-5 border-t border-[#F5F2E9]/15">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="font-data text-[11px] font-bold uppercase tracking-[0.05em] text-[#D7ED91]">
                      Marginal Bottleneck Sensitivity (+5 pp Single-Lever Test)
                    </span>
                    <span className="font-data text-[10.5px] text-[#F5D66E]">
                      Net Paid / Visit: {formatPct2(metrics.netVisitorToPaidPct)}
                    </span>
                  </div>

                  <p className="text-[13px] leading-relaxed text-[#F5F2E9] mb-3">
                    {sensitivity.activationVsReferralNote}
                  </p>

                  <div className="divide-y divide-[#F5F2E9]/12 border-y border-[#F5F2E9]/12">
                    {sensitivity.levers.map((lev) => {
                      const isWinner =
                        lev.lever === sensitivity.topPaidLever.lever ||
                        lev.lever === sensitivity.topRetainedLever.lever;
                      return (
                        <div
                          key={lev.lever}
                          className={`py-2.5 px-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[12px] ${
                            isWinner ? 'border-l-2 border-[#D7ED91] bg-[#112F27]/60' : 'border-l-2 border-transparent'
                          }`}
                        >
                          <div className="font-data font-bold text-[#F5F2E9] flex items-center gap-2.5">
                            <span>{lev.label}</span>
                            <span className="text-[11px] font-normal text-[#C9D6CE] tabular-nums">
                              {lev.fromPct}% → {lev.toPct}%
                            </span>
                          </div>
                          <div className="flex items-center gap-4 font-data text-[11.5px] tabular-nums">
                            <span className="text-[#C9D6CE]">
                              Paid: <strong className="text-[#D7ED91]">+{formatPct1(lev.paidDeltaPct)}</strong>
                            </span>
                            <span className="text-[#C9D6CE]">
                              M1 Ret: <strong className="text-[#F5D66E]">+{formatPct1(lev.retainedDeltaPct)}</strong>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-2.5 font-data text-[10.5px] leading-relaxed text-[#C9D6CE]">
                    <strong className="text-[#F5D66E]">Reading note:</strong> +5 pp tests equal
                    absolute jumps—not equal real-world effort. Lifting Paid Conv. from 4% → 9% is
                    a +125% relative leap (rare), whereas Activation 35% → 40% (+14.3% relative)
                    compounds across retention, referrals, and paid users simultaneously.
                  </p>
                </div>

                {/* Collapsible Plain-English Math Drawer */}
                <div className="border-t border-[#F5F2E9]/15 pt-2">
                  <button
                    type="button"
                    onClick={() => setMathOpen((v) => !v)}
                    aria-expanded={mathOpen}
                    className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left text-[13px] font-bold text-[#F5F2E9] hover:text-[#D7ED91] cursor-pointer"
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
                        className="overflow-hidden"
                      >
                        <div className="pt-2 pb-1 space-y-3 text-[12.5px] leading-relaxed text-[#C9D6CE]">
                          <p>
                            Because <strong className="text-[#F5F2E9]">Activation (a)</strong> sits
                            upstream of M1 Retention, Referral generation, and Paid Conversion,
                            lifting Activation compounds across both direct visitors and the
                            referred visitors they invite.
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-data text-[11px] bg-[#112F27] p-3 rounded-[8px] border border-[#F5F2E9]/12">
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
                          <a
                            href={assetUrl('case-studies/ai-subscription-paradox/#simulator')}
                            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-[8px] bg-[#D7ED91] text-[#20231F] font-bold text-[12px] hover:bg-[#F5D66E] transition-colors"
                          >
                            <span>Explore Real INR Unit Economics &amp; Margin Break-Even</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </a>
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
