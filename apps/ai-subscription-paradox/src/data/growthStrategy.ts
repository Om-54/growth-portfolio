export const AARRR_MODEL = [
  {
    stage: 'Acquisition',
    goal: 'Bring high-intent students into study, exam, and career workflows rather than chasing generic viral prompts.',
    levers: 'Campus peer demos, syllabus-specific templates, placement cell workshops, search discovery.',
    keyMetric: 'Qualified new student signups (not raw app installs).',
  },
  {
    stage: 'Activation',
    goal: 'Guide a new student to finish one genuinely useful academic or career task in the first session.',
    levers: 'Role/exam onboarding picker, one-click PDF summary or quiz setup, clear source verification tips.',
    keyMetric: 'First meaningful task completion rate (within 24 hours).',
  },
  {
    stage: 'Retention',
    goal: 'Build sustainable weekly study habits anchored to recurring coursework, projects, and exam milestones.',
    levers: 'Saved subject notebooks, semester context continuity, ethical reminder cadences.',
    keyMetric: 'Week-1 and Week-4 retention among activated students.',
  },
  {
    stage: 'Revenue',
    goal: 'Monetize incremental power and convenience transparently without breaking accessibility or unit economics.',
    levers: 'Exam/Placement passes, localized student tiers, honest Value Receipts, contextual limit prompts.',
    keyMetric: 'Contribution margin per eligible active user & paid subscriber retention.',
  },
  {
    stage: 'Referral',
    goal: 'Turn helpful study artifacts (not spammy links) into natural peer discovery before exams.',
    levers: 'Shareable study guides, group project workspaces, fair two-sided credit rewards.',
    keyMetric: 'Organic invite-to-activated-student conversion rate.',
  },
];

export const NORTH_STAR = {
  metric: 'Weekly students completing meaningful AI-assisted tasks',
  whyNotVolume:
    'Raw message volume is easy to game and poorly correlated with student value. A confused student sending 25 back-and-forth retries looks "highly engaged" on message count while experiencing frustration and driving higher inference costs. Measuring completed meaningful tasks (e.g., summarizing a lecture PDF into study notes, debugging a project function to pass, completing a mock interview round) better tracks real utility.',
  supportingMetrics: [
    'First meaningful task completion',
    'Week-one retention',
    'Week-four retention',
    'Free-to-paid conversion (self-funded vs. promo separated)',
    'Paid subscriber retention (including post-exam renewal)',
    'Revenue per eligible active user',
    'Contribution margin (revenue minus inference & payment fees)',
    'Customer satisfaction (post-task pulse & CSAT)',
  ],
  guardrails: [
    {
      title: 'Academic Dependency Guardrail',
      description:
        'Avoid nudging students into uncritical copy-paste workflows. Reward explanations, self-quizzing, and source citations so long-term educational trust stays intact.',
    },
    {
      title: 'Anti-Dark-Pattern Guardrail',
      description:
        'No deceptive timers, hidden auto-debit checkboxes, guilt-tripping dismissal text, or artificially broken free tiers designed solely to force upgrades.',
    },
    {
      title: 'Pricing Transparency Guardrail',
      description:
        'Always display final INR cost inclusive of applicable GST, exact renewal date, and one-click cancellation before checkout.',
    },
  ],
};

export const ROADMAP_90_DAYS = [
  {
    phase: 'Days 1–30',
    title: 'Discovery & Ground Truth',
    status: 'Proposed — not yet executed',
    items: [
      'Validate provisional student segments against actual Nagpur campus cohorts',
      'Collect target n = 100 anonymized survey responses across disciplines',
      'Conduct 8–10 semi-structured qualitative interviews (paid & non-paid)',
      'Audit competitor onboarding, limit-hit walls, and checkout UX (ChatGPT, Gemini, Claude, Perplexity)',
      'Finalize event taxonomy and measurement definitions for North Star & guardrails',
    ],
  },
  {
    phase: 'Days 31–60',
    title: 'Prioritization & Pricing Validation',
    status: 'Proposed — not yet executed',
    items: [
      'Re-score ICE matrix using real primary evidence rather than desk assumptions',
      'Analyze Van Westendorp cumulative curves to identify candidate price bands',
      'Create low-fidelity pricing & Value Receipt prototypes for comprehension testing',
      'Run low-cost validation tests (painted-door interest, student club focus checks)',
      'Stress-test unit economics with realistic inference cost sensitivity bands',
    ],
  },
  {
    phase: 'Days 61–90',
    title: 'Evaluation & Recommendation',
    status: 'Proposed — not yet executed',
    items: [
      'Analyze validation results separating self-reported intent from actual paid behaviour',
      'Evaluate trade-offs: conversion lift vs. cannibalization vs. contribution margin',
      'Refine top 2–3 experiment specs with updated power calculations',
      'Document verified learnings, failed hypotheses, and unexpected findings',
      'Issue clear recommendation for each concept: scale, iterate, or discontinue',
    ],
  },
];

export const CRITICAL_DISCUSSION_POINTS = [
  {
    topic: 'Convenience Sampling Limitations',
    detail:
      'Peer-network recruitment in Nagpur will over-represent digitally active students and personal contacts. Results must be interpreted as exploratory directional insight, never as a nationally representative estimate.',
  },
  {
    topic: 'Geographic & Institutional Bias',
    detail:
      'Tier-2/tier-3 city living costs, parental allowances, and campus placement dynamics differ materially from metro tier-1 universities (e.g., IITs, NITs, private metro colleges).',
  },
  {
    topic: 'Stated Intent vs. Revealed Behaviour',
    detail:
      'Survey respondents reliably overstate how much they would pay ("hypothetical bias"). A strong Van Westendorp curve is useful for ruling out absurd prices, not proving actual checkout conversion.',
  },
  {
    topic: 'Promotional vs. Self-Funded Subscriptions',
    detail:
      'Students claiming "I use Pro/Plus" may be on free 12-month student offers, telco promos, or shared accounts. Surveys and funnels must cleanly separate promo users from paying individuals.',
  },
  {
    topic: 'AI Inference & Serving Costs',
    detail:
      'Unlike classic zero-marginal-cost SaaS, heavy reasoning models and long-context PDF chats carry real per-query compute expense. Lowering price to ₹149–₹199/mo without smart model routing can make power users margin-negative.',
  },
  {
    topic: 'Revenue Cannibalization',
    detail:
      'Introducing cheaper Student Flex Plans or short Exam Passes risks migrating existing ₹399–₹1,999/mo subscribers downward, reducing total gross profit even if subscriber count rises.',
  },
  {
    topic: 'Subscription Churn & Seasonality',
    detail:
      'High acquisition during exam months looks misleadingly strong if 40–60% churn right after finals end. Evaluating cohort LTV across a full academic year is essential.',
  },
  {
    topic: 'Institutional Licensing Complexity',
    detail:
      'B2B2C campus deals face long procurement cycles, varying IT maturity, DPDP data-privacy reviews, and risk of low student utilization after purchase.',
  },
  {
    topic: 'Privacy & Academic Integrity',
    detail:
      'Students upload sensitive notes, personal resumes, and institutional drafts. Responsible monetization requires clear data-handling terms and learning-first guardrails rather than enabling plagiarism.',
  },
  {
    topic: 'Absence of Internal Company Analytics',
    detail:
      'As an independent researcher, I have zero access to proprietary retention cohorts, true CAC, conversion funnels, or API cost stacks of any AI company. All business simulations remain illustrative.',
  },
];
