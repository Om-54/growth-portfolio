import type { ExperimentItem } from '../types/research';

/**
 * PROPOSED experiments only — NONE have been executed.
 * ICE scores (1–10) are clearly labelled subjective planning estimates
 * intended to structure sequencing before primary research validates demand.
 */
export const EXPERIMENTS: ExperimentItem[] = [
  {
    id: 'exp-01',
    code: 'EXP-01',
    name: 'AI Exam Pass',
    tagline: 'Short-duration, non-renewing premium access aligned to exam weeks.',
    problem:
      'Exam-focused students hit peak demand for 2–3 weeks but resist committing to a full auto-renewing monthly subscription.',
    hypothesis:
      'If seasonal users are offered a fixed-duration prepaid Exam Pass (e.g., 14-day or 30-day non-renewing) at a lower ticket price, purchase intent and paid conversion will rise relative to standard monthly auto-renew.',
    targetSegment: 'Examination-Focused Users',
    controlExperience: 'Standard recurring monthly subscription prompt at full entry price.',
    treatmentExperience: 'Prepaid, clearly expiring Exam Pass offered via UPI alongside the standard monthly plan.',
    primaryMetric: 'Incremental paid conversion rate among eligible exam-window active users.',
    guardrailMetrics: [
      'Revenue cannibalization from existing monthly subscribers',
      'Support tickets & refund requests',
      'Academic integrity flags (e.g., verbatim assignment copying complaints)',
    ],
    estimatedEffort: 'Medium',
    testDuration: '4 weeks spanning one mid-semester or final exam cycle',
    sampleSizeApproach:
      'Use a two-proportion z-test (α = 0.05, power = 80%). Example planning check: detecting a lift from 2.0% to 3.0% requires ~3,800 eligible users per arm (~7,600 total). Run qualitative smoke test first if campus sample is smaller.',
    successCriteria:
      'Statistically significant lift in net revenue per eligible user without >10% relative cannibalization of recurring subscribers (measured as decline in Month-1 renewal vs. held-out control) and positive contribution margin after inference costs.',
    risks: [
      'Existing monthly payers downgrade to cheaper short passes during exams.',
      'Heavy PDF upload bursts spike per-user inference costs during a single week.',
    ],
    nextAction: 'Validate preferred pass duration (7 / 14 / 30 days) and price anchors inside Nagpur survey before building billing.',
    ice: {
      impact: 8,
      confidence: 6,
      ease: 7,
      rationale: 'Strong behavioural fit with Indian academic calendars and UPI prepaid habits; pricing cannibalization remains the main unknown.',
    },
  },
  {
    id: 'exp-02',
    code: 'EXP-02',
    name: 'Student Flex Plan',
    tagline: 'A quota-bounded monthly plan priced for verified Indian students.',
    problem:
      'Global-anchored prices (₹1,950–₹2,399/mo) and even ₹399/mo may exceed discretionary willingness to pay for non-power student users.',
    hypothesis:
      'A SheerID- or .edu-verified monthly plan with balanced daily caps and a lower INR price point will expand net-new paying subscribers enough to offset lower ARPU.',
    targetSegment: 'Budget-Conscious Everyday Users & light Coding Students',
    controlExperience: 'Standard localized entry tier (₹399/mo benchmark).',
    treatmentExperience: 'Verified Student Flex Plan with transparent weekly/monthly quotas at a test price band informed by Van Westendorp research.',
    primaryMetric: 'Contribution margin per eligible active student (not just raw subscriber count).',
    guardrailMetrics: [
      'Month-2 renewal retention',
      'Verification drop-off rate',
      'Abuse / account-sharing rate',
      'Gross margin after inference & payment fees',
    ],
    estimatedEffort: 'High',
    testDuration: '8–12 weeks (to observe at least two renewal cycles)',
    sampleSizeApproach:
      'Cohort power analysis on paid conversion plus unit-economics margin test; requires multi-campus eligibility pool (~10,000+ eligible users for tight margin intervals).',
    successCriteria:
      'Positive incremental contribution margin per eligible user vs. control by Day 60, with <15% voluntary downgrade from standard paid tier.',
    risks: [
      'Verification friction causes drop-off (many Indian colleges lack .edu/.ac.in email domains).',
      'Unit economics break if variable inference cost approaches the lower subscription price.',
    ],
    nextAction: 'Collect Van Westendorp curves in Ch 07 before locking any candidate price band.',
    ice: {
      impact: 9,
      confidence: 5,
      ease: 4,
      rationale: 'Potentially large volume unlock, but high operational complexity (verification + inference cost risk + cannibalization).',
    },
  },
  {
    id: 'exp-03',
    code: 'EXP-03',
    name: 'AI Value Receipt',
    tagline: 'Transparent usage recap shown prior to presenting an upgrade prompt.',
    problem:
      'Free users underestimate how frequently they rely on AI and struggle to translate abstract tier quotas into personal value.',
    hypothesis:
      'Showing an honest, verifiable monthly summary (tasks completed, documents analyzed, study sessions) before offering a relevant upgrade will improve perceived value and upgrade CTR without dark patterns.',
    targetSegment: 'Habitual Free Users & Multi-Platform Free Users',
    controlExperience: 'Generic upgrade banner highlighting feature limits and pricing.',
    treatmentExperience: 'Personalized Value Receipt card summarizing actual logged usage (no inflated time-saved claims) + contextual option to keep using free tier or upgrade.',
    primaryMetric: 'Upgrade-prompt CTR and 14-day free-to-paid conversion rate.',
    guardrailMetrics: [
      'Dismissal / annoyance rate',
      'Weekly active retention post-prompt',
      'Refund rate within 7 days',
    ],
    estimatedEffort: 'Low',
    testDuration: '3–4 weeks',
    sampleSizeApproach:
      'Two-proportion z-test on upgrade prompt impressions (α = 0.05, power = 80%). Easier to reach significance on CTR; conversion requires larger impression volume.',
    successCriteria:
      'Higher CTR and conversion with zero measurable drop in W1/W4 active user retention or satisfaction.',
    risks: [
      'Exaggerated "hours saved" estimates erode user trust instantly.',
      'Users may realize their usage is low and feel reaffirmed in staying free.',
    ],
    nextAction: 'Draft transparent receipt copy and test comprehension in 8–10 student interviews.',
    ice: {
      impact: 6,
      confidence: 7,
      ease: 9,
      rationale: 'Low engineering lift, high transparency, and zero pricing risk — strong candidate for early experimentation.',
    },
  },
  {
    id: 'exp-04',
    code: 'EXP-04',
    name: 'Campus Access (B2B2C)',
    tagline: 'Institution-sponsored group licensing via colleges and departments.',
    problem:
      'Individual students face affordability hurdles while Indian higher education institutions face rising pressure to build AI readiness [R3, R4].',
    hypothesis:
      'Bundling discounted seat licenses into college IT/library budgets reduces student-side price friction to zero while unlocking larger predictable contracts.',
    targetSegment: 'Entire Enrolled Campus Cohorts (multi-discipline)',
    controlExperience: 'Direct-to-student consumer acquisition only.',
    treatmentExperience: 'Institutional pilot proposal (e.g., 1 department or engineering cohort) with admin usage safeguards and faculty onboarding.',
    primaryMetric: 'Institutional pilot conversion, active seat utilization, and annual contract margin.',
    guardrailMetrics: [
      'Sales cycle length & onboarding cost',
      'Faculty satisfaction & academic-integrity controls',
      'Data privacy compliance (DPDP alignment)',
    ],
    estimatedEffort: 'High',
    testDuration: '1 full academic semester (4–6 months)',
    sampleSizeApproach:
      'Qualitative B2B pilot validation across 3–5 partner departments before designing scaled pricing tiers.',
    successCriteria:
      'Positive renewal intent from institutional buyer and ≥50% monthly active student seat utilization.',
    risks: [
      'Long procurement cycles and tight budgets in tier-2/tier-3 Indian colleges.',
      'Risk of "shelfware" where licenses are bought but underutilized.',
    ],
    nextAction: 'Speak with 2–3 department heads or training & placement officers in Nagpur to map budget realities.',
    ice: {
      impact: 9,
      confidence: 4,
      ease: 3,
      rationale: 'Strong strategic fit with FICCI/EY readiness agenda, but procurement cycles and institutional budgets are slow and uncertain.',
    },
  },
  {
    id: 'exp-05',
    code: 'EXP-05',
    name: 'Contextual Upgrade',
    tagline: 'Offer the specific feature needed right when a genuine limit occurs.',
    problem:
      'Generic paywalls interrupt users who are not hitting a real constraint, leading to dismissal blindness.',
    hypothesis:
      'Presenting a concise, task-matched upgrade option at the exact moment a user encounters a real capability wall (e.g., large PDF limit or coding context cap) will outperform static paywall banners.',
    targetSegment: 'Coding & Project-Intensive Users; Exam-Focused Users',
    controlExperience: 'Static header upgrade button and generic modal wall.',
    treatmentExperience: 'Task-specific contextual card explaining the exact limit hit, when the free quota resets, and the smallest paid option that solves it.',
    primaryMetric: 'Conversion rate from limit-hit event to paid activation.',
    guardrailMetrics: [
      'Post-limit session abandonment & churn',
      'Competitor tab-switching indicator (return latency)',
      'Perceived fairness rating',
    ],
    estimatedEffort: 'Low',
    testDuration: '3–4 weeks',
    sampleSizeApproach:
      'Event-triggered A/B test on users hitting a defined free cap; power calculated from baseline limit-hit conversion rate.',
    successCriteria:
      'Improved limit-to-paid conversion without increasing 7-day churn among free users who decline.',
    risks: [
      'Artificially tightening free limits just to trigger prompts would feel manipulative and drive switching.',
    ],
    nextAction: 'Map exact upgrade triggers across competing apps during competitor UX teardown.',
    ice: {
      impact: 7,
      confidence: 8,
      ease: 8,
      rationale: 'Classic product-growth leverage point with honest UX guardrails and low build cost.',
    },
  },
  {
    id: 'exp-06',
    code: 'EXP-06',
    name: 'Placement Pass',
    tagline: 'A 60–90 day career-focused bundle for final-year students.',
    problem:
      'Students may decline paying for general study chat yet spend money on interview prep, resume reviews, and placement readiness.',
    hypothesis:
      'Reframing AI from a generic chat subscription to an outcome-linked Placement Pass (resume audit, JD tailoring, mock interviews) unlocks higher willingness to pay among final-year students.',
    targetSegment: 'Career & Placement-Focused Users',
    controlExperience: 'General AI subscription offer shown to final-year students.',
    treatmentExperience: 'Role-tailored 60-day Placement Pass landing experience with transparent deliverable examples and one-time payment.',
    primaryMetric: 'Conversion rate and average order value among verified pre-final/final-year cohorts.',
    guardrailMetrics: [
      'Refund/dissatisfaction rate',
      'Perceived output accuracy on domain interviews',
      'Post-placement retention or referral rate',
    ],
    estimatedEffort: 'Medium',
    testDuration: '6–8 weeks aligned to campus placement season',
    sampleSizeApproach:
      'Pre-validation via painted-door / waitlist landing page test + qualitative pricing interviews before building full bundle.',
    successCriteria:
      'Higher revenue per eligible final-year user and stronger perceived ROI scores than generic plan.',
    risks: [
      'Highly seasonal demand limited to 2–3 peak placement windows.',
      'Users expect guaranteed placement outcomes if messaging overpromises.',
    ],
    nextAction: 'Interview final-year students in Nagpur about current spending on mock tests, courses, and resume tools.',
    ice: {
      impact: 7,
      confidence: 6,
      ease: 6,
      rationale: 'Clear ROI narrative anchored to real career urgency; requires honest positioning so it never overpromises jobs.',
    },
  },
  {
    id: 'exp-07',
    code: 'EXP-07',
    name: 'Pay-as-you-go Credits',
    tagline: 'Prepaid usage credits that do not expire at month-end.',
    problem:
      'Occasional heavy users refuse recurring subscriptions because unused quota vanishes every 30 days.',
    hypothesis:
      'Offering small prepaid credit packs for compute-heavy tasks (deep research, large PDFs, image gen, long code reviews) captures spend from low-frequency users who convert at 0% on monthly plans.',
    targetSegment: 'Multi-Platform Free Users & Occasional Project Users',
    controlExperience: 'Binary Free vs. Monthly Subscription choice.',
    treatmentExperience: 'Optional small UPI top-up credit pack for occasional premium tasks alongside standard subscriptions.',
    primaryMetric: 'First-time payer conversion rate among non-subscribing active users + gross margin on credits.',
    guardrailMetrics: [
      'Cognitive load / pricing confusion score',
      'Cannibalization of monthly subscribers',
      'Breakage / expired-credit complaints',
    ],
    estimatedEffort: 'Medium',
    testDuration: '6–8 weeks',
    sampleSizeApproach:
      'Two-arm test on active free users with ≥1 heavy-task attempt; verify pricing comprehension via usability sessions first.',
    successCriteria:
      'Incremental first-time payers from the <1×/week heavy-task cohort without confusing core pricing.',
    risks: [
      'Token/credit abstraction can intimidate non-technical students ("how many credits is this essay?").',
    ],
    nextAction: 'Test whether students understand credit-based framing vs. simple task-count bundles (e.g., "20 deep PDF reviews").',
    ice: {
      impact: 6,
      confidence: 5,
      ease: 5,
      rationale: 'Smart fit for bursty non-monthly users, though UX pricing clarity is notoriously difficult.',
    },
  },
];
