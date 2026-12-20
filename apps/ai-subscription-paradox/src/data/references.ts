import type { ReferenceItem } from '../types/research';

export const REFERENCES: ReferenceItem[] = [
  {
    id: 'R1',
    organization: 'Stanford Institute for Human-Centered AI (HAI)',
    title: 'AI Index Report 2026 — Education Chapter',
    publicationDate: '2026',
    url: 'https://hai.stanford.edu/ai-index/2026-ai-index-report',
    geography: 'Global (includes India subset via Chegg Global Student Survey)',
    sampleSize: 'Underlying Chegg Global Student Survey (country-level breakdowns)',
    category: 'Adoption & Readiness',
    verificationStatus: 'Verified',
    relevantFinding:
      'Reports that Indian university students using generative AI to support their studies rose from 44% (2023) to 84% (2025), a +40 percentage-point increase, drawing on Chegg Global Student Survey data.',
    limitations:
      'Secondary compilation of external survey data; measures self-reported GenAI use for studies, not paid subscription behaviour or daily intensity.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R2',
    organization: 'Digital Education Council',
    title: 'Global AI Student Survey 2024',
    publicationDate: 'July 2024',
    url: 'https://www.digitaleducationcouncil.com',
    geography: 'Global (16 countries)',
    sampleSize: 'n = 3,839 bachelor’s, master’s, and doctoral students',
    category: 'Higher Education Survey',
    verificationStatus: 'Verified',
    relevantFinding:
      '86% of surveyed students reported using AI in their studies; 54% reported at least weekly use (including 24% daily). ChatGPT was cited by 66%, Grammarly and Copilot by 25% each.',
    limitations:
      'Global sample across 16 countries — NOT an India-specific estimate. Cannot be merged directly with Indian adoption statistics.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R3',
    organization: 'FICCI',
    title: 'From AI Adoption to Readiness: Preparing Indian Higher Education for the AI Era',
    publicationDate: 'October 2026',
    url: 'https://ficci.in',
    geography: 'India',
    sampleSize: '>23 institutions and >61 stakeholder interactions, plus secondary research',
    category: 'Adoption & Readiness',
    verificationStatus: 'Verified',
    relevantFinding:
      'Approximately 23% of students reported daily AI use, ~43% reported using AI several times per week, and ~1% reported never using AI. Warns that informal student adoption outpaces institutional readiness.',
    limitations:
      'Mixed institutional report combining stakeholder interactions and secondary sources; does not directly isolate paid consumer AI subscription rates.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R4',
    organization: 'EY India / EY-Parthenon',
    title: 'Building AI Readiness in Indian Higher Education (companion to FICCI 2026 study)',
    publicationDate: 'October 2026',
    url: 'https://www.ey.com/en_in',
    geography: 'India',
    sampleSize: 'Shared research base with FICCI 2026 report',
    category: 'Adoption & Readiness',
    verificationStatus: 'Verified',
    relevantFinding:
      'Highlights the gap between high student AI usage and uneven institutional governance, noting affordability and equitable access as core readiness pillars.',
    limitations:
      'Consultancy policy report focused on institutional readiness rather than granular unit economics or consumer willingness to pay.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R5',
    organization: 'Springer — Education and Information Technologies',
    title:
      'Student perceptions of ChatGPT: benefits, costs, and attitudinal differences between users and non-users toward AI integration in higher education',
    authors: 'Joanna Blahopoulou & Silvia Ortiz-Bonnin',
    publicationDate: 'April 16, 2025 (Vol. 30, pp. 19741–19764)',
    url: 'https://doi.org/10.1007/s10639-025-13575-9',
    doi: '10.1007/s10639-025-13575-9',
    geography: 'Spain (single university undergraduate sample)',
    sampleSize: 'n = 737 undergraduate students',
    category: 'Higher Education Survey',
    verificationStatus: 'Partially Verified',
    relevantFinding:
      'Paper verified via DOI metadata and abstract: examines benefits (24/7 access, time savings), perceived academic costs, and user vs. non-user divide. The project research brief cites 70% ChatGPT usage and 1% paid subscription within this study population — full text is paywalled so exact paid-item wording should be confirmed before formal academic citation.',
    limitations:
      'Single-country Spanish undergraduate population. Do NOT extrapolate the 1% paid figure to Indian college students.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R6',
    organization: 'Journal of Information Systems Engineering and Management (JISEM)',
    title:
      'Insights from an Online Survey of Higher Education Students Across Disciplines in Maharashtra: Exploring the Adoption and Impact of AI-Powered Tools in Learning',
    authors:
      'Leena Modi, Kalpana Salunkhe, Madhuri Pant, Supriya Shivaji Rote & Rajendra Uttamrao Doke',
    publicationDate: '2025 (Vol. 10, No. 4, pp. 735–752)',
    url: 'https://doi.org/10.52783/jisem.v10i4.9830',
    doi: '10.52783/jisem.v10i4.9830',
    geography: 'Maharashtra, India',
    sampleSize: 'n = 293 higher education students across disciplines',
    category: 'Higher Education Survey',
    verificationStatus: 'Verified',
    relevantFinding:
      'Found ChatGPT to be the most-cited AI app (40% share in respondents), strong perceived learning efficiency benefits, concerns around privacy/UI/training, and 57.17% advocating broader institutional adoption.',
    limitations:
      'Online convenience sample within Maharashtra; modest sample size (n = 293); does not quantify price elasticity or paid conversion.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R7',
    organization: 'Frontiers in Education',
    title:
      'Studying with GenAI: cross-sectional study on usage patterns, needs, competencies, and ethical perspectives of medical informatics students',
    authors: 'Remco Jongkind, Yurrian Bikker, Jennita Meinema & Tom Broens',
    publicationDate: 'September 19, 2025',
    url: 'https://doi.org/10.3389/feduc.2025.1658415',
    doi: '10.3389/feduc.2025.1658415',
    geography: 'Netherlands',
    sampleSize: 'Cross-sectional discipline-specific student cohort',
    category: 'Higher Education Survey',
    verificationStatus: 'Verified',
    relevantFinding:
      'Explores student usage patterns, self-reported AI competency gaps, and ethical expectations — providing methodological grounding for designing primary survey items.',
    limitations:
      'European discipline-specific cohort (medical informatics); not representative of Indian student economics.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R8',
    organization: 'SSRN',
    title:
      'Why Indian Students Must Build AI Literacy Now: Evidence from an Engineering Student Survey',
    authors: 'Sanchit Rewatkar',
    publicationDate: '2025 / 2026 (Abstract ID: 6633638)',
    url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6633638',
    geography: 'Maharashtra, India (engineering students)',
    sampleSize: 'Engineering student survey (full sample details require SSRN page access)',
    category: 'Higher Education Survey',
    verificationStatus: 'Partially Verified',
    relevantFinding:
      'Assesses AI awareness, everyday tool use, perceived benefits, and gaps in formal academic readiness among engineering students in Maharashtra.',
    limitations:
      'Preprint / working paper on SSRN; engineering-only sample creates discipline bias relative to arts, commerce, and science students.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R9',
    organization: 'OpenAI Help Center',
    title: 'ChatGPT Go India Trial Renewals and Continuation Offers (Article ID: 20001631)',
    publicationDate: '2026 (living support document)',
    url: 'https://help.openai.com/en/articles/20001631',
    geography: 'India',
    category: 'Official Pricing',
    verificationStatus: 'Verified',
    relevantFinding:
      'Documents ChatGPT Go India trial renewals, billing channel management, continuation offers, and standard monthly renewal pricing of ₹399/month.',
    limitations:
      'Promotional trial terms and continuation discounts fluctuate over time and depend on billing channel (web vs. app stores).',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R10',
    organization: 'OpenAI',
    title: 'Official ChatGPT Pricing Page',
    publicationDate: 'Living page (verified Dec 19, 2026)',
    url: 'https://openai.com/chatgpt/pricing/',
    geography: 'Global / India localized tiers',
    category: 'Official Pricing',
    verificationStatus: 'Verified',
    relevantFinding:
      'Current India consumer tiers observed in Dec 2026 reporting: Free (₹0), ChatGPT Go (₹399/mo, UPI supported), Plus (₹1,999/mo incl. GST), and Pro (₹10,699–₹19,900+/mo depending on tier/store).',
    limitations:
      'Final checkout pricing can differ slightly by platform billing (web vs. Google Play vs. Apple App Store) and applicable GST.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R11',
    organization: 'Google One / Google Gemini',
    title: 'Official Google AI Subscription Plans & Student Offers (India)',
    publicationDate: 'Living page (verified Dec 19, 2026)',
    url: 'https://one.google.com/about/plans',
    geography: 'India',
    category: 'Official Pricing',
    verificationStatus: 'Verified',
    relevantFinding:
      'Standard India tiers: Free (₹0, 15 GB), AI Plus (₹399/mo, 400 GB), AI Pro (₹1,950/mo, 5 TB), AI Ultra (from ₹6,500/mo). Student offers via SheerID include AI Plus free for 12 months and AI Pro student pricing at ₹489/mo (₹550/mo with YouTube bundle).',
    limitations:
      'Student promotional eligibility requires SheerID verification and auto-renews unless cancelled; offer terms may change seasonally.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R12',
    organization: 'Anthropic',
    title: 'Official Claude Pricing Page',
    publicationDate: 'Living page (verified Dec 19, 2026)',
    url: 'https://www.anthropic.com/pricing',
    geography: 'Global / India localized checkout',
    category: 'Official Pricing',
    verificationStatus: 'Verified',
    relevantFinding:
      'Free tier available. Claude Pro priced globally around $20/mo (observed India localized pricing ~₹1,999/mo via mobile app stores / ~₹2,399/mo web; annual ~₹2,000/mo upfront) and Claude Max starting around ₹11,999–₹12,900/mo. No dedicated India student discount verified.',
    limitations:
      'Direct web checkout often requires internationally enabled cards; INR app-store prices vary with exchange rate adjustments.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R13',
    organization: 'Perplexity AI',
    title: 'Official Perplexity Pro & Education Pro Subscription Information',
    publicationDate: 'Living page (verified Dec 19, 2026)',
    url: 'https://www.perplexity.ai/pro',
    geography: 'Global / India',
    category: 'Official Pricing',
    verificationStatus: 'Verified',
    relevantFinding:
      'Standard Pro at $20/mo ($200/yr); Max at $200/mo ($2,000/yr). Verified student Education Pro typically $10/mo (USD). Note: the 12-month free Airtel–Perplexity promotional claim window closed January 16, 2026 for new users.',
    limitations:
      'USD billing exposes Indian students to FX conversion/card barriers unless subscribing through localized app-store billing.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R14',
    organization: 'Ministry of Education, Government of India',
    title: 'All India Survey on Higher Education (AISHE)',
    publicationDate: 'Annual series',
    url: 'https://aishe.gov.in/',
    geography: 'India',
    category: 'National & Benchmark Data',
    verificationStatus: 'Verified',
    relevantFinding:
      'Official national benchmark for Indian higher education enrolment, institutional counts, and regional/discipline distribution — useful for contextualizing total addressable student market without conflating enrolment with active AI usage.',
    limitations:
      'Structural macro-data with multi-year reporting lags; does not track digital or AI product adoption.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R15',
    organization: 'RevenueCat',
    title: 'State of Subscription Apps (2025 / 2026 Reports)',
    publicationDate: '2025–2026',
    url: 'https://www.revenuecat.com/state-of-subscription-apps/',
    geography: 'Global mobile subscription apps',
    category: 'National & Benchmark Data',
    verificationStatus: 'Reference Framework',
    relevantFinding:
      'Industry benchmark reference for trial-to-paid dynamics, early churn concentration, and regional monetization differences across subscription apps.',
    limitations:
      'Mobile-app-store skew; benchmarks do not represent web-first generative AI products in India specifically.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R16',
    organization: 'Google',
    title: 'Google Trends',
    publicationDate: 'Ongoing tool',
    url: 'https://trends.google.com',
    geography: 'Global / India filterable',
    category: 'National & Benchmark Data',
    verificationStatus: 'Reference Framework',
    relevantFinding:
      'Directional search-interest indicator useful for inspecting exam-season spikes and regional brand curiosity across AI tools in India.',
    limitations:
      'Relative search index only — cannot measure unique users, usage frequency, or paid conversions.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R17',
    organization: 'Similarweb',
    title: 'Web Traffic & Engagement Estimates',
    publicationDate: 'Ongoing tool',
    url: 'https://www.similarweb.com',
    geography: 'Global / India filterable',
    category: 'National & Benchmark Data',
    verificationStatus: 'Reference Framework',
    relevantFinding:
      'Third-party directional traffic estimate tool for web visits and category share trends across competing AI platforms.',
    limitations:
      'Panel-based estimates exclude complete mobile app activity and cannot distinguish students from working professionals.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R18',
    organization: 'Reforge',
    title: 'Growth Loops, Retention & Monetization Frameworks',
    publicationDate: 'Ongoing educational library',
    url: 'https://www.reforge.com',
    geography: 'Framework reference',
    category: 'Growth & Analytics Framework',
    verificationStatus: 'Reference Framework',
    relevantFinding:
      'Informs structural framing across acquisition-activation-retention loops, willingness-to-pay research, and avoiding vanity-metric optimization.',
    limitations:
      'Conceptual SaaS/consumer-tech frameworks; require empirical validation in Indian student contexts.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R19',
    organization: 'Growth.Design',
    title: 'Product Psychology & Case Study Library (PSYCH Framework)',
    publicationDate: 'Ongoing publication',
    url: 'https://growth.design',
    geography: 'Framework reference',
    category: 'Growth & Analytics Framework',
    verificationStatus: 'Reference Framework',
    relevantFinding:
      'Informs analysis of cognitive load, paywall friction, contextual value presentation, and avoiding manipulative dark patterns.',
    limitations:
      'Qualitative UX case studies; not statistical evidence of student price sensitivity in India.',
    dateAccessed: 'December 19, 2026',
  },
  {
    id: 'R20',
    organization: 'Amplitude',
    title: 'Product Analytics & North Star Metric Playbooks',
    publicationDate: 'Ongoing resource library',
    url: 'https://amplitude.com',
    geography: 'Framework reference',
    category: 'Growth & Analytics Framework',
    verificationStatus: 'Reference Framework',
    relevantFinding:
      'Grounds definition of meaningful task completion, cohort retention curves, funnel instrumentation, and guardrail metrics.',
    limitations:
      'Tool/methodology guidance; actual telemetry requires internal product event logging.',
    dateAccessed: 'December 19, 2026',
  },
];

export const REFERENCE_MAP: Record<string, ReferenceItem> = Object.fromEntries(
  REFERENCES.map((r) => [r.id, r])
);
