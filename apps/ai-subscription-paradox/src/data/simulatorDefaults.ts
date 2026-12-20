import type { SimulatorInputs } from '../types/research';

export const DEFAULT_SIMULATOR_INPUTS: SimulatorInputs = {
  activeUsers: 100000,
  baselineConversionPct: 2,
  proposedConversionPct: 5,
  baselinePriceInr: 399,
  proposedPriceInr: 199,
  monthlyChurnPct: 10,
  variableCostPerSubInr: 45,
  paymentProcessingPct: 2.5,
  incrementalCacPerSubInr: 60,
};

export interface ScenarioPreset {
  id: 'conservative' | 'base' | 'optimistic';
  label: string;
  description: string;
  inputs: SimulatorInputs;
}

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'conservative',
    label: 'Conservative',
    description: 'Modest conversion lift, higher churn, heavier variable inference costs.',
    inputs: {
      activeUsers: 100000,
      baselineConversionPct: 2,
      proposedConversionPct: 3.2,
      baselinePriceInr: 399,
      proposedPriceInr: 199,
      monthlyChurnPct: 16,
      variableCostPerSubInr: 65,
      paymentProcessingPct: 2.5,
      incrementalCacPerSubInr: 80,
    },
  },
  {
    id: 'base',
    label: 'Base (Starting Assumptions)',
    description: 'Matches prompt illustrative parameters: 100k MAU, 2% → 5%, ₹399 → ₹199.',
    inputs: DEFAULT_SIMULATOR_INPUTS,
  },
  {
    id: 'optimistic',
    label: 'Optimistic',
    description: 'Strong conversion uplift with lower churn and efficient model routing.',
    inputs: {
      activeUsers: 100000,
      baselineConversionPct: 2,
      proposedConversionPct: 6.5,
      baselinePriceInr: 399,
      proposedPriceInr: 199,
      monthlyChurnPct: 7,
      variableCostPerSubInr: 35,
      paymentProcessingPct: 2.0,
      incrementalCacPerSubInr: 45,
    },
  },
];
