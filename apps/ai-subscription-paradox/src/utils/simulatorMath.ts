import type { SimulatorInputs, SimulatorResult } from '../types/research';

/**
 * Pure financial simulation engine for Chapter 10.
 *
 * Core Formulas:
 *   Baseline MRR  = Active users × (Baseline conversion / 100) × Baseline price
 *   Proposed MRR  = Active users × (Proposed conversion / 100) × Proposed price
 *   Revenue uplift % = ((Proposed MRR - Baseline MRR) / Baseline MRR) × 100
 *   Break-even conversion % = (Baseline MRR / (Active users × Proposed price)) × 100
 *   Contribution margin = MRR - (Subscribers × Variable cost) - (MRR × Payment processing %)
 */
export function calculateSimulation(inputs: SimulatorInputs): SimulatorResult {
  const {
    activeUsers,
    baselineConversionPct,
    proposedConversionPct,
    baselinePriceInr,
    proposedPriceInr,
    monthlyChurnPct,
    variableCostPerSubInr,
    paymentProcessingPct,
    incrementalCacPerSubInr,
  } = inputs;

  const values = [
    activeUsers,
    baselineConversionPct,
    proposedConversionPct,
    baselinePriceInr,
    proposedPriceInr,
    monthlyChurnPct,
    variableCostPerSubInr,
    paymentProcessingPct,
    incrementalCacPerSubInr,
  ];

  if (values.some((v) => !Number.isFinite(v))) {
    return emptyInvalidResult('All simulator inputs must be valid finite numbers.');
  }
  if (activeUsers < 0 || baselinePriceInr < 0 || proposedPriceInr < 0) {
    return emptyInvalidResult('Active users and prices cannot be negative.');
  }
  if (
    baselineConversionPct < 0 ||
    baselineConversionPct > 100 ||
    proposedConversionPct < 0 ||
    proposedConversionPct > 100
  ) {
    return emptyInvalidResult('Conversion rates must be between 0% and 100%.');
  }
  if (monthlyChurnPct < 0 || monthlyChurnPct > 100) {
    return emptyInvalidResult('Monthly churn must be between 0% and 100%.');
  }
  if (paymentProcessingPct < 0 || paymentProcessingPct > 100) {
    return emptyInvalidResult('Payment processing fee must be between 0% and 100%.');
  }
  if (variableCostPerSubInr < 0 || incrementalCacPerSubInr < 0) {
    return emptyInvalidResult('Costs cannot be negative.');
  }

  const baselineSubs = activeUsers * (baselineConversionPct / 100);
  const proposedSubs = activeUsers * (proposedConversionPct / 100);

  const baselineMrr = baselineSubs * baselinePriceInr;
  const proposedMrr = proposedSubs * proposedPriceInr;

  const baselineArr = baselineMrr * 12;
  const proposedArr = proposedMrr * 12;

  const mrrDelta = proposedMrr - baselineMrr;
  const revenueUpliftPct = baselineMrr > 0 ? (mrrDelta / baselineMrr) * 100 : null;

  const breakEvenDenom = activeUsers * proposedPriceInr;
  const breakEvenConversionPct =
    breakEvenDenom > 0 ? (baselineMrr / breakEvenDenom) * 100 : null;

  const feeRate = paymentProcessingPct / 100;

  const baselineContributionMargin =
    baselineMrr - baselineSubs * variableCostPerSubInr - baselineMrr * feeRate;
  const proposedContributionMargin =
    proposedMrr - proposedSubs * variableCostPerSubInr - proposedMrr * feeRate;

  const baselineContributionPct =
    baselineMrr > 0 ? (baselineContributionMargin / baselineMrr) * 100 : null;
  const proposedContributionPct =
    proposedMrr > 0 ? (proposedContributionMargin / proposedMrr) * 100 : null;

  const baselineNetAfterCac =
    baselineContributionMargin - baselineSubs * incrementalCacPerSubInr;
  const proposedNetAfterCac =
    proposedContributionMargin - proposedSubs * incrementalCacPerSubInr;

  const retentionFactor = 1 - monthlyChurnPct / 100;
  const baselineChurnAdjustedMonth2Mrr = baselineMrr * retentionFactor;
  const proposedChurnAdjustedMonth2Mrr = proposedMrr * retentionFactor;

  const churnRate = monthlyChurnPct / 100;
  const baselineGrossPerSub =
    baselinePriceInr * (1 - feeRate) - variableCostPerSubInr;
  const proposedGrossPerSub =
    proposedPriceInr * (1 - feeRate) - variableCostPerSubInr;

  const marginBreakEvenDenom = activeUsers * proposedGrossPerSub;
  const marginBreakEvenConversionPct =
    marginBreakEvenDenom > 0 && baselineContributionMargin >= 0
      ? (baselineContributionMargin / marginBreakEvenDenom) * 100
      : null;

  const baselineLtvProxy = churnRate > 0 ? baselineGrossPerSub / churnRate : null;
  const proposedLtvProxy = churnRate > 0 ? proposedGrossPerSub / churnRate : null;

  return {
    isValid: true,
    baselineSubs,
    proposedSubs,
    baselineMrr,
    proposedMrr,
    baselineArr,
    proposedArr,
    mrrDelta,
    revenueUpliftPct,
    breakEvenConversionPct,
    marginBreakEvenConversionPct,
    baselineContributionMargin,
    proposedContributionMargin,
    baselineContributionPct,
    proposedContributionPct,
    baselineNetAfterCac,
    proposedNetAfterCac,
    baselineChurnAdjustedMonth2Mrr,
    proposedChurnAdjustedMonth2Mrr,
    baselineLtvProxy,
    proposedLtvProxy,
  };
}

function emptyInvalidResult(validationMessage: string): SimulatorResult {
  return {
    isValid: false,
    validationMessage,
    baselineSubs: 0,
    proposedSubs: 0,
    baselineMrr: 0,
    proposedMrr: 0,
    baselineArr: 0,
    proposedArr: 0,
    mrrDelta: 0,
    revenueUpliftPct: null,
    breakEvenConversionPct: null,
    marginBreakEvenConversionPct: null,
    baselineContributionMargin: 0,
    proposedContributionMargin: 0,
    baselineContributionPct: null,
    proposedContributionPct: null,
    baselineNetAfterCac: 0,
    proposedNetAfterCac: 0,
    baselineChurnAdjustedMonth2Mrr: 0,
    proposedChurnAdjustedMonth2Mrr: 0,
    baselineLtvProxy: null,
    proposedLtvProxy: null,
  };
}

export function formatInr(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '−' : '';
  if (abs >= 10000000) {
    return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
  }
  if (abs >= 100000) {
    return `${sign}₹${(abs / 100000).toFixed(2)} L`;
  }
  return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
}

export function formatInrExact(amount: number): string {
  const sign = amount < 0 ? '−' : '';
  return `${sign}₹${Math.round(Math.abs(amount)).toLocaleString('en-IN')}`;
}

export function formatNumber(n: number): string {
  return Math.round(n).toLocaleString('en-IN');
}

export function formatPct(n: number | null, digits = 1): string {
  if (n === null || !Number.isFinite(n)) return 'N/A';
  return `${n.toFixed(digits)}%`;
}
