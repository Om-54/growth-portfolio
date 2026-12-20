export type DataStatus =
  | 'verified'
  | 'provisional'
  | 'hypothesis'
  | 'pending'
  | 'illustrative'
  | 'proposed';

export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  status: DataStatus;
}

export interface ReferenceItem {
  id: string; // e.g., "R1"
  organization: string;
  title: string;
  authors?: string;
  publicationDate: string;
  url?: string;
  doi?: string;
  geography: string;
  sampleSize?: string;
  category:
    | 'Adoption & Readiness'
    | 'Higher Education Survey'
    | 'Official Pricing'
    | 'Growth & Analytics Framework'
    | 'National & Benchmark Data';
  verificationStatus: 'Verified' | 'Partially Verified' | 'Reference Framework';
  relevantFinding: string;
  limitations: string;
  dateAccessed: string;
}

export interface CompetitorPlan {
  tier: string;
  priceDisplay: string;
  monthlyInrNumeric: number | null; // null if USD-billed without fixed INR checkout
  billingNote: string;
  highlights: string;
}

export interface CompetitorProfile {
  id: 'chatgpt' | 'gemini' | 'claude' | 'perplexity';
  name: string;
  company: string;
  verifiedDate: string;
  sourceIds: string[];
  freeOffering: string;
  paidOfferingsSummary: string;
  indiaPricing: string;
  billingFrequency: string;
  paymentMethods: string;
  studentOffer: string;
  upgradeTriggers: string;
  premiumFeatures: string;
  positioning: string;
  productEcosystem: string;
  monetizationStrategy: string;
  plans: CompetitorPlan[];
}

export interface StudentSegment {
  id: string;
  name: string;
  shortLabel: string;
  jtbd: string;
  coreMotivation: string;
  usageBehaviour: string;
  conversionBarrier: string;
  relevantPremiumFeature: string;
  monetizationApproach: string;
  statusNote: string;
}

export interface BarrierOpportunity {
  id: string;
  barrier: string;
  summary: string;
  supportingEvidence: string;
  evidenceSourceIds: string[];
  evidenceRequired: string;
  intervention: string;
  behaviouralMechanism: string;
  successMetric: string;
}

export interface ExperimentItem {
  id: string;
  code: string;
  name: string;
  tagline: string;
  problem: string;
  hypothesis: string;
  targetSegment: string;
  controlExperience: string;
  treatmentExperience: string;
  primaryMetric: string;
  guardrailMetrics: string[];
  estimatedEffort: 'Low' | 'Medium' | 'High';
  testDuration: string;
  sampleSizeApproach: string;
  successCriteria: string;
  risks: string[];
  nextAction: string;
  // Clearly labelled subjective ICE scores (1–10)
  ice: {
    impact: number;
    confidence: number;
    ease: number;
    rationale: string;
  };
}

export interface SimulatorInputs {
  activeUsers: number;
  baselineConversionPct: number; // e.g., 2 means 2%
  proposedConversionPct: number; // e.g., 5 means 5%
  baselinePriceInr: number;
  proposedPriceInr: number;
  monthlyChurnPct: number; // e.g., 8 means 8%
  variableCostPerSubInr: number; // AI inference + support
  paymentProcessingPct: number; // e.g., 2.5 means 2.5%
  incrementalCacPerSubInr: number; // blended per new paid user
}

export interface SimulatorResult {
  isValid: boolean;
  validationMessage?: string;
  baselineSubs: number;
  proposedSubs: number;
  baselineMrr: number;
  proposedMrr: number;
  baselineArr: number;
  proposedArr: number;
  mrrDelta: number;
  revenueUpliftPct: number | null;
  breakEvenConversionPct: number | null;
  marginBreakEvenConversionPct: number | null;
  baselineContributionMargin: number;
  proposedContributionMargin: number;
  baselineContributionPct: number | null;
  proposedContributionPct: number | null;
  baselineNetAfterCac: number;
  proposedNetAfterCac: number;
  baselineChurnAdjustedMonth2Mrr: number;
  proposedChurnAdjustedMonth2Mrr: number;
  baselineLtvProxy: number | null;
  proposedLtvProxy: number | null;
}

/**
 * Schema for future anonymized primary survey CSV / JSON import.
 * Do NOT populate with synthetic records in production.
 */
export interface PrimarySurveyRow {
  respondent_id: string;
  degree_level: string;
  discipline: string;
  city_region: string;
  usage_frequency: string;
  primary_platform: string;
  platforms_used: string; // semicolon-separated
  subscription_status: string;
  monthly_spend_band: string;
  not_subscribing_reasons: string; // semicolon-separated
  preferred_premium_features: string; // semicolon-separated
  wtp_monthly_inr: number | null;
  switched_platforms_recently: string;
  vw_too_cheap_inr: number | null;
  vw_good_value_inr: number | null;
  vw_expensive_inr: number | null;
  vw_too_expensive_inr: number | null;
}
