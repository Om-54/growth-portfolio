import assert from 'node:assert/strict';
import {
  PLAYGROUND_PRESETS,
  computeBottleneckSensitivity,
  computeFunnelMetrics,
} from './playgroundMath.ts';

// 1. Verify Leaky Onboarding preset deterministic math & Agent 01 sensitivity benchmark
const leaky = PLAYGROUND_PRESETS[0].inputs;
const leakyMetrics = computeFunnelMetrics(leaky);

assert.equal(Math.round(leakyMetrics.directActivated), 5500);
assert.equal(Math.round(leakyMetrics.referralVisitors), 220);
assert.equal(Math.round(leakyMetrics.totalReach), 25220);
assert.ok(Math.abs(leakyMetrics.totalActivated - 5548.4) < 0.01);
assert.ok(Math.abs(leakyMetrics.retainedM1 - 1109.68) < 0.01);
assert.ok(Math.abs(leakyMetrics.paidCustomers - 166.452) < 0.01);

const leakySens = computeBottleneckSensitivity(leaky);
const actLev = leakySens.levers.find((l) => l.lever === 'activation')!;
const refLev = leakySens.levers.find((l) => l.lever === 'referral')!;

assert.equal(actLev.paidDeltaPct.toFixed(1), '23.0');
assert.equal(refLev.paidDeltaPct.toFixed(1), '1.1');
assert.equal(leakySens.topPaidLever.lever, 'conversion');
assert.equal(leakySens.topRetainedLever.lever, 'retention');

// 2. Verify zero-referral edge case
const zeroRef = computeFunnelMetrics({
  monthlyVisitors: 10000,
  activationPct: 40,
  retentionPct: 30,
  referralPct: 0,
  conversionPct: 5,
});
assert.equal(zeroRef.referralVisitors, 0);
assert.equal(zeroRef.totalReach, 10000);
assert.equal(zeroRef.totalActivated, 4000);
assert.equal(zeroRef.retainedM1, 1200);
assert.equal(zeroRef.paidCustomers, 200);
assert.equal(zeroRef.steadyStateMultiplier, 1);
assert.equal(zeroRef.loopCapped, false);

// 3. Verify steady-state multiplier guard when a * k_ref >= 0.95
const cappedLoop = computeFunnelMetrics({
  monthlyVisitors: 10000,
  activationPct: 100,
  retentionPct: 50,
  referralPct: 96,
  conversionPct: 5,
});
assert.equal(cappedLoop.loopCapped, true);
assert.equal(cappedLoop.steadyStateMultiplier, null);

// 4. Verify Balanced baseline preset steady-state multiplier (0.35 * 0.08 = 0.028 => 1 / 0.972 = 1.0288...)
const balancedMetrics = computeFunnelMetrics(PLAYGROUND_PRESETS[1].inputs);
assert.ok(
  balancedMetrics.steadyStateMultiplier !== null &&
    Math.abs(balancedMetrics.steadyStateMultiplier - 1 / (1 - 0.35 * 0.08)) < 1e-6,
);

console.log('✓ All Growth Playground funnel & sensitivity assertions passed.');
