/**
 * Secondary research datasets compiled December 19, 2026 (verification scope flagged per item in references.ts).
 * IMPORTANT: Each dataset comes from a DISTINCT study population and geography.
 * Do NOT merge these populations into a single conversion funnel.
 */

export const INDIA_ADOPTION_SERIES = [
  {
    year: '2023',
    value: 44,
    label: '44%',
    note: 'Baseline cycle (Chegg Global Student Survey, cited in Stanford AI Index 2026)',
  },
  {
    year: '2025',
    value: 84,
    label: '84%',
    note: 'Latest cited cycle (+40 pp increase in two years)',
  },
];

export const INDIA_ADOPTION_CONTEXT = {
  sourceId: 'R1',
  headlineChange: '+40 pp',
  population: 'Indian university students (Chegg Global Student Survey)',
  metricDefinition: 'Self-reported use of generative AI tools to support studies',
  caveat:
    'Measures self-reported academic adoption, not daily intensity, depth of use, or willingness to pay.',
};

export const FICCI_EY_FREQUENCY_2026 = [
  {
    band: 'Daily use',
    percent: 23,
    display: '~23%',
    color: '#173F35',
    detail: 'Report using AI tools daily',
  },
  {
    band: 'Several times / week',
    percent: 43,
    display: '~43%',
    color: '#3D7A63',
    detail: 'Report using AI tools several times per week',
  },
  {
    band: 'Other / occasional',
    percent: 33,
    display: '~33%*',
    color: '#F5D66E',
    detail: 'Implied remainder between cited headline figures (not itemized directly in summary)',
  },
  {
    band: 'Never use AI',
    percent: 1,
    display: '~1%',
    color: '#F1A58C',
    detail: 'Report never using AI tools',
  },
];

export const DEC_GLOBAL_2024 = {
  sourceId: 'R2',
  sampleSize: 3839,
  countries: 16,
  usingAiInStudiesPct: 86,
  weeklyUsePct: 54,
  note: 'Global benchmark across 16 countries (July 2024). Shown strictly for international context — NOT an India-specific figure.',
};

export const MAHARASHTRA_JISEM_2025 = {
  sourceId: 'R6',
  sampleSize: 293,
  geography: 'Maharashtra, India',
  chatgptSharePct: 40,
  expectGrowingImportancePct: 66.83,
  advocateInstitutionalAdoptionPct: 57.17,
  note: 'Cross-disciplinary online survey of higher education students in Maharashtra.',
};

export const SPRINGER_SPAIN_2025 = {
  sourceId: 'R5',
  sampleSize: 737,
  geography: 'Spain (single university)',
  usedChatGptPct: 70,
  paidSubscriptionPct: 1,
  note: 'Project research brief notes 70% used ChatGPT and 1% paid within this study population. Do NOT extrapolate to India; full-text verification of the paid-tier item is flagged as partially verified.',
};

export const CONCEPTUAL_FUNNEL_STAGES = [
  {
    step: '01',
    stage: 'AI Awareness',
    definition: 'Student recognizes generative AI tools exist for coursework, search, or coding.',
    measurementGap: 'Widely saturated in secondary surveys; not the binding constraint.',
  },
  {
    step: '02',
    stage: 'Product Usage',
    definition: 'Student has tried at least one GenAI tool on an academic or personal task.',
    measurementGap: '84% in India cited via Stanford/Chegg [R1] — measures trial/use, not habit.',
  },
  {
    step: '03',
    stage: 'Habit Formation',
    definition: 'Repeated, unprompted integration into weekly study, exam, or project workflows.',
    measurementGap: 'FICCI/EY 2026 notes ~23% daily & ~43% several×/week [R3], distinct population.',
  },
  {
    step: '04',
    stage: 'Perceived Value',
    definition: 'User believes paid capabilities outperform free tiers meaningfully enough to matter.',
    measurementGap: 'No verified India-wide student dataset yet; target of Nagpur interviews.',
  },
  {
    step: '05',
    stage: 'Willingness to Pay',
    definition: 'Student has both budget access and intent to allocate money to an AI tool.',
    measurementGap: 'Pending primary research (Van Westendorp PSM in Chapter 07).',
  },
  {
    step: '06',
    stage: 'Paid Conversion',
    definition: 'Completed self-funded transaction (distinguished from free promos or shared accounts).',
    measurementGap: 'No verified public India student conversion rate exists. Intentionally blank.',
  },
  {
    step: '07',
    stage: 'Paid Retention',
    definition: 'Renewing beyond the first billing cycle — including across semester breaks.',
    measurementGap: 'No verified public India student retention rate exists. Intentionally blank.',
  },
];
