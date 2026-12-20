import assert from 'node:assert/strict';
import { calculateSimulation } from './simulatorMath.ts';
import { DEFAULT_SIMULATOR_INPUTS } from '../data/simulatorDefaults.ts';

// 1. Default prompt scenario: 100k MAU, 2% @ ₹399 vs 5% @ ₹199
const base = calculateSimulation(DEFAULT_SIMULATOR_INPUTS);
assert.equal(base.isValid, true);
assert.equal(base.baselineSubs, 2000);
assert.equal(base.proposedSubs, 5000);
assert.equal(base.baselineMrr, 798000);
assert.equal(base.proposedMrr, 995000);
assert.equal(base.mrrDelta, 197000);
assert.ok(base.revenueUpliftPct !== null && Math.abs(base.revenueUpliftPct - 24.6867) < 0.01);
assert.ok(base.breakEvenConversionPct !== null && Math.abs(base.breakEvenConversionPct - 4.01) < 0.01);
assert.equal(base.baselineArr, 798000 * 12);
assert.equal(base.proposedArr, 995000 * 12);

// Contribution margin & margin break-even check:
// Baseline: 798,000 - (2,000 * 45) - (798,000 * 0.025) = 688,050
assert.equal(base.baselineContributionMargin, 688050);
// Proposed: 995,000 - (5,000 * 45) - (995,000 * 0.025) = 745,125
assert.equal(base.proposedContributionMargin, 745125);
// Margin break-even conversion: 688,050 / (100,000 * (199*0.975 - 45)) * 100 = 4.617%
assert.ok(
  base.marginBreakEvenConversionPct !== null &&
    Math.abs(base.marginBreakEvenConversionPct - 4.617) < 0.01
);

// 2. Division by zero protection: 0 proposed price & 0 baseline conversion
const zeroDiv = calculateSimulation({
  ...DEFAULT_SIMULATOR_INPUTS,
  baselineConversionPct: 0,
  proposedPriceInr: 0,
  monthlyChurnPct: 0,
});
assert.equal(zeroDiv.isValid, true);
assert.equal(zeroDiv.revenueUpliftPct, null);
assert.equal(zeroDiv.breakEvenConversionPct, null);
assert.equal(zeroDiv.marginBreakEvenConversionPct, null);
assert.equal(zeroDiv.baselineLtvProxy, null);

// 3. Invalid negative input protection
const invalid = calculateSimulation({
  ...DEFAULT_SIMULATOR_INPUTS,
  activeUsers: -10,
});
assert.equal(invalid.isValid, false);

console.log('✓ All simulator math assertions passed.');
