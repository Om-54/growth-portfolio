export interface PlaygroundInputs {
  monthlyVisitors: number; // 1,000 - 500,000
  activationPct: number;   // 5 - 80 (%)
  retentionPct: number;    // 5 - 75 (%)
  referralPct: number;     // 0 - 30 (%)
  conversionPct: number;   // 0.5 - 20 (%)
}

export interface PlaygroundPreset {
  id: 'leaky' | 'balanced' | 'strong';
  label: string;
  shortLabel: string;
  description: string;
  inputs: PlaygroundInputs;
}

export interface FunnelMetrics {
  directActivated: number;
  referralVisitors: number;
  totalReach: number;
  totalActivated: number;
  retainedM1: number;
  paidCustomers: number;
  netVisitorToPaidPct: number;
  viralLoopFactor: number;
  steadyStateMultiplier: number | null;
  loopCapped: boolean;
}

export interface LeverSensitivity {
  lever: 'activation' | 'retention' | 'referral' | 'conversion';
  label: string;
  fromPct: number;
  toPct: number;
  paidDeltaPct: number;
  retainedDeltaPct: number;
  paidDeltaUsers: number;
  retainedDeltaUsers: number;
  compoundsUpstream: boolean;
}

export interface SensitivitySummary {
  levers: LeverSensitivity[];
  topPaidLever: LeverSensitivity;
  topRetainedLever: LeverSensitivity;
  activationVsReferralNote: string;
}

export const PLAYGROUND_BOUNDS = {
  monthlyVisitors: { min: 1000, max: 500000, step: 1000 },
  activationPct: { min: 5, max: 80, step: 1 },
  retentionPct: { min: 5, max: 75, step: 1 },
  referralPct: { min: 0, max: 30, step: 0.5 },
  conversionPct: { min: 0.5, max: 20, step: 0.5 },
} as const;

export const PLAYGROUND_PRESETS: PlaygroundPreset[] = [
  {
    id: 'leaky',
    label: 'Leaky Onboarding (Fix Target)',
    shortLabel: 'Leaky Onboarding',
    description: 'High visitor inflow stalling before first value (22% activation, 4% referral).',
    inputs: {
      monthlyVisitors: 25000,
      activationPct: 22,
      retentionPct: 20,
      referralPct: 4,
      conversionPct: 3,
    },
  },
  {
    id: 'balanced',
    label: 'Balanced PLG Baseline',
    shortLabel: 'Balanced Baseline',
    description: 'Moderate product-led baseline across activation, M1 retention, and organic sharing.',
    inputs: {
      monthlyVisitors: 25000,
      activationPct: 35,
      retentionPct: 28,
      referralPct: 8,
      conversionPct: 4,
    },
  },
  {
    id: 'strong',
    label: 'Strong Activation + Loop',
    shortLabel: 'Strong Activation + Loop',
    description: 'Guided onboarding lifts activation to 52% and activates compounding referrals.',
    inputs: {
      monthlyVisitors: 25000,
      activationPct: 52,
      retentionPct: 42,
      referralPct: 15,
      conversionPct: 5.5,
    },
  },
];

export const DEFAULT_PLAYGROUND_INPUTS: PlaygroundInputs = PLAYGROUND_PRESETS[1].inputs;

export function computeFunnelMetrics(inputs: PlaygroundInputs): FunnelMetrics {
  const V = Math.max(0, inputs.monthlyVisitors);
  const a = Math.min(1, Math.max(0, inputs.activationPct / 100));
  const r = Math.min(1, Math.max(0, inputs.retentionPct / 100));
  const kRef = Math.min(1, Math.max(0, inputs.referralPct / 100));
  const c = Math.min(1, Math.max(0, inputs.conversionPct / 100));

  const directActivated = V * a;
  const referralVisitors = directActivated * kRef;
  const totalReach = V + referralVisitors;
  const totalActivated = totalReach * a;
  const retainedM1 = totalActivated * r;
  const paidCustomers = totalActivated * c;
  const netVisitorToPaidPct = V > 0 ? (paidCustomers / V) * 100 : 0;

  const viralLoopFactor = a * kRef;
  const loopCapped = viralLoopFactor >= 0.95;
  const steadyStateMultiplier = loopCapped ? null : 1 / (1 - viralLoopFactor);

  return {
    directActivated,
    referralVisitors,
    totalReach,
    totalActivated,
    retainedM1,
    paidCustomers,
    netVisitorToPaidPct,
    viralLoopFactor,
    steadyStateMultiplier,
    loopCapped,
  };
}

function pctLift(next: number, base: number): number {
  if (base <= 0) return next > 0 ? 100 : 0;
  return ((next - base) / base) * 100;
}

export function computeBottleneckSensitivity(inputs: PlaygroundInputs): SensitivitySummary {
  const base = computeFunnelMetrics(inputs);

  const scenarios: Array<{
    lever: LeverSensitivity['lever'];
    label: string;
    fromPct: number;
    toPct: number;
    nextInputs: PlaygroundInputs;
    compoundsUpstream: boolean;
  }> = [
    {
      lever: 'activation',
      label: '+5 pp Activation',
      fromPct: inputs.activationPct,
      toPct: Math.min(100, inputs.activationPct + 5),
      nextInputs: { ...inputs, activationPct: Math.min(100, inputs.activationPct + 5) },
      compoundsUpstream: true,
    },
    {
      lever: 'retention',
      label: '+5 pp M1 Retention',
      fromPct: inputs.retentionPct,
      toPct: Math.min(100, inputs.retentionPct + 5),
      nextInputs: { ...inputs, retentionPct: Math.min(100, inputs.retentionPct + 5) },
      compoundsUpstream: false,
    },
    {
      lever: 'referral',
      label: '+5 pp Referral',
      fromPct: inputs.referralPct,
      toPct: Math.min(100, inputs.referralPct + 5),
      nextInputs: { ...inputs, referralPct: Math.min(100, inputs.referralPct + 5) },
      compoundsUpstream: true,
    },
    {
      lever: 'conversion',
      label: '+5 pp Paid Conv.',
      fromPct: inputs.conversionPct,
      toPct: Math.min(100, inputs.conversionPct + 5),
      nextInputs: { ...inputs, conversionPct: Math.min(100, inputs.conversionPct + 5) },
      compoundsUpstream: false,
    },
  ];

  const levers: LeverSensitivity[] = scenarios.map((s) => {
    const m = computeFunnelMetrics(s.nextInputs);
    return {
      lever: s.lever,
      label: s.label,
      fromPct: s.fromPct,
      toPct: s.toPct,
      paidDeltaPct: pctLift(m.paidCustomers, base.paidCustomers),
      retainedDeltaPct: pctLift(m.retainedM1, base.retainedM1),
      paidDeltaUsers: m.paidCustomers - base.paidCustomers,
      retainedDeltaUsers: m.retainedM1 - base.retainedM1,
      compoundsUpstream: s.compoundsUpstream,
    };
  });

  const topPaidLever = [...levers].sort((a, b) => b.paidDeltaPct - a.paidDeltaPct)[0];
  const topRetainedLever = [...levers].sort((a, b) => b.retainedDeltaPct - a.retainedDeltaPct)[0];

  const actLever = levers[0];
  const refLever = levers[2];
  const retLever = levers[1];

  let activationVsReferralNote: string;
  if (actLever.paidDeltaPct >= refLever.paidDeltaPct) {
    activationVsReferralNote = `At ${inputs.activationPct}% activation and ${inputs.referralPct}% referral, fixing onboarding (+5 pp Activation) lifts both Paid Customers and M1 Retained by +${actLever.paidDeltaPct.toFixed(1)}% vs. +${refLever.paidDeltaPct.toFixed(1)}% from a +5 pp referral bump—fix the activation leak before scaling referral asks.`;
  } else {
    activationVsReferralNote = `With activation at ${inputs.activationPct}%, a +5 pp referral boost lifts downstream volume by +${refLever.paidDeltaPct.toFixed(1)}%, while +5 pp retention adds +${retLever.retainedDeltaPct.toFixed(1)}% to Month-1 retained users.`;
  }

  return {
    levers,
    topPaidLever,
    topRetainedLever,
    activationVsReferralNote,
  };
}
