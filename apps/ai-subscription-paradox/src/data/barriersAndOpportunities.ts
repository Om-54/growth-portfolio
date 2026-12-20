import type { BarrierOpportunity } from '../types/research';

export const BARRIERS_AND_OPPORTUNITIES: BarrierOpportunity[] = [
  {
    id: 'affordability',
    barrier: 'Affordability & Price Anchoring',
    summary: 'Monthly subscription prices calibrated to global purchasing power strain Indian student discretionary budgets.',
    supportingEvidence:
      'ChatGPT Plus (~₹1,999/mo), Google AI Pro (₹1,950/mo), and Claude Pro (~₹1,999–₹2,399/mo) are ~5–6× higher than India’s localized ₹399/mo entry tiers [R10, R11, R12].',
    evidenceSourceIds: ['R10', 'R11', 'R12'],
    evidenceRequired:
      'Distribution of monthly discretionary spending and Van Westendorp price sensitivity bands from Nagpur students.',
    intervention: 'Test a lower-priced, quota-bounded Student Flex Plan and one-time UPI micro-passes.',
    behaviouralMechanism:
      'Reduces payment pain and shifts the comparison from "20% of pocket money" to "one café outing" without masking price.',
    successMetric: 'Incremental self-funded conversion rate AND positive contribution margin per paying user.',
  },
  {
    id: 'free-alternatives',
    barrier: 'Strong Free & Promotional Alternatives',
    summary: 'Free tiers and 12-month student promos lower the urgency to pay out of pocket.',
    supportingEvidence:
      'Google offers verified Indian students AI Plus free for 12 months (SheerID) [R11]; Airtel ran a 12-month free Perplexity Pro promo until Jan 16, 2026 [R13].',
    evidenceSourceIds: ['R11', 'R13'],
    evidenceRequired:
      'Share of students currently on free promos vs. self-funded plans, and what happens when promos expire.',
    intervention: 'Differentiate on workflow continuity (saved notes, project memory, multi-file study spaces) rather than raw chat access.',
    behaviouralMechanism:
      'Builds legitimate accumulated utility and switching value inside the student’s study workspace.',
    successMetric: 'Post-promo renewal rate and free-to-paid conversion among multi-file workspace users.',
  },
  {
    id: 'perceived-value',
    barrier: 'Unclear Incremental Perceived Value',
    summary: 'Students know paid tiers exist, but may not see what concrete output justifies upgrading.',
    supportingEvidence:
      'Digital Education Council (global) found core use cases remain search (69%), grammar (42%), and summarizing (33%) — tasks free tiers often handle adequately [R2].',
    evidenceSourceIds: ['R2'],
    evidenceRequired:
      'Interview evidence on whether students ever tried paid features or understand tier differences.',
    intervention: 'Introduce an honest AI Value Receipt + contextual upgrade prompt at genuine capability limits.',
    behaviouralMechanism:
      'Replaces abstract feature tables ("10× limits") with concrete, personal utility proof tied to actual completed tasks.',
    successMetric: 'Upgrade-prompt click-to-checkout rate and 30-day subscriber satisfaction score.',
  },
  {
    id: 'subscription-fatigue',
    barrier: 'Subscription Fatigue & Auto-Debit Anxiety',
    summary: 'Recurring monthly mandates trigger cancellation anxiety, even when a student values the tool occasionally.',
    supportingEvidence:
      'RevenueCat industry benchmarks note high early subscription churn and consumer caution around recurring commitments [R15] (mobile app context, not India-specific AI).',
    evidenceSourceIds: ['R15'],
    evidenceRequired:
      'Survey split on student aversion to UPI AutoPay mandates vs. one-time prepaid purchases.',
    intervention: 'Offer non-renewing prepaid passes (Exam Pass, Placement Pass) alongside recurring subscriptions.',
    behaviouralMechanism:
      'Eliminates fear of forgotten charges and lowers the psychological commitment threshold for first-time payers.',
    successMetric: 'First-time payer share choosing prepaid vs. recurring, plus repeat pass purchase rate.',
  },
  {
    id: 'seasonal-usage',
    barrier: 'Seasonal Academic Demand',
    summary: 'Student demand peaks sharply around exams, submissions, and placements, then drops during vacations.',
    supportingEvidence:
      'Hypothesis grounded in academic calendar structure; directional seasonality can be inspected via Google Trends [R16] before fieldwork.',
    evidenceSourceIds: ['R16'],
    evidenceRequired:
      'Self-reported monthly usage variance across semester weeks, exam windows, and summer/winter breaks.',
    intervention: 'Align pricing cadence to academic bursts (7–30 day passes, pause-over-break controls).',
    behaviouralMechanism:
      'Matches payment timing to peak perceived value instead of charging flat fees during low-utility months.',
    successMetric: 'Annualized revenue per student cohort (capturing repeat burst purchases vs. single-month churn).',
  },
  {
    id: 'product-switching',
    barrier: 'Low-Friction Product Switching',
    summary: 'When one tool hits a rate cap, students hop to another free AI tab within seconds.',
    supportingEvidence:
      'Global DEC survey notes students use an average of 2.1 AI tools for coursework [R2]. Indian multi-tool rate requires primary measurement.',
    evidenceSourceIds: ['R2'],
    evidenceRequired:
      'How many AI apps Nagpur students actively rotate between and what triggers tab-switching.',
    intervention: 'Test persistent project context, syllabus uploads, and longitudinal study trackers that reward staying in one workspace.',
    behaviouralMechanism:
      'Makes the product genuinely more accurate over the semester because it remembers prior coursework context.',
    successMetric: 'Multi-week workspace retention and reduction in session abandonment right after rate-limit warnings.',
  },
];
