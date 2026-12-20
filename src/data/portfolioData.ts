export interface ProofAnchor {
  id: string;
  metric: string;
  title: string;
  detail: string;
  href?: string;
}

export interface MindsetStage {
  number: string;
  slug: string;
  title: string;
  question: string;
  frameworks: string[];
  applicationTitle: string;
  applicationText: string;
  appliedIn: string;
  statusLabel: 'Verified Deliverable' | 'Secondary Research' | 'Conceptual Framework' | 'Proposed Spec';
  statusTone: 'mint' | 'cobalt' | 'amber' | 'lavender';
  targetHref: string;
  targetType: 'route-linkedin' | 'external-paradox' | 'anchor';
}

export interface ToolkitCard {
  id: string;
  number: string;
  title: string;
  spanClass: string;
  accentTint?: string;
  methods: string[];
  tools: string[];
  proofSummary: string;
  artifactLinks: Array<{
    label: string;
    href: string;
    kind: 'paradox' | 'linkedin' | 'anchor' | 'external';
  }>;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  tenure: string;
  location: string;
  summary: string;
  highlights: string[];
  epistemicNote: string;
  logoPath?: string;
  credentialIds?: string[];
}

export interface BuildAchievementItem {
  id: string;
  category: 'Product Concept' | 'AI / Fintech Build' | 'National Hackathon' | 'Startup & Ideation';
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface VerifiedCredential {
  id: string;
  title: string;
  issuer: string;
  issuedOrValid: string;
  credentialCode?: string;
  signatoryOrInstructor: string;
  verifiedSummary: string;
  imagePath: string;
  thumbPath: string;
  thumbWidth: number;
  thumbHeight: number;
  fullWidth: number;
  fullHeight: number;
  aspectOrientation: 'landscape' | 'portrait';
}

export const CANDIDATE_PROFILE = {
  brandName: 'The Growth Lab',
  name: 'Omprakash Rahangdale',
  fullName: 'Omprakash Kailash Rahangdale',
  roleTarget: 'Early-Career Product & User Growth',
  availability: 'Open to Growth Roles & Internships · Remote / Hybrid · Nagpur, IN (IST)',
  education: "B.Tech in Electronics Engineering (Minor: Image Processing & Computer Vision) · YCCE Nagpur ('27)",
  graduation: 'Expected July 2027',
  email: 'orahangdale675@gmail.com',
  phone: '+91 7768908985',
  phoneHref: 'tel:+917768908985',
  location: 'Nagpur, India (IST / UTC+5:30)',
  linkedinUrl: 'https://www.linkedin.com/in/omprakashrahangdale/',
  githubUrl: 'https://github.com/Om-54',
  resumePath: 'assets/Omprakash_Rahangdale_Resume.pdf',
  avatarPath: 'assets/omprakash-avatar-sm.webp',
  portraitPath: 'assets/omprakash-portrait.webp',
};

export const HERO_CONTENT = {
  eyebrow: 'THE GROWTH LAB · PRODUCT & USER GROWTH',
  headline: 'Reverse-engineering how products grow—from onboarding friction to unit economics.',
  supporting:
    "I'm Omprakash Rahangdale, an Electronics Engineering undergrad ('27) combining product funnel teardowns, pricing research, and React prototyping with real distribution: 120+ campaign videos shipped at Lemon Ideas and a 1,250+ student campus community led for Google Gemini.",
  primaryCta: 'Explore Case Studies →',
  secondaryCta: 'Try the Growth Playground',
  tertiaryCta: 'Download Resume (PDF) ↗',
};

export const HERO_LOOP_NODES = [
  {
    id: 'acquire',
    code: '01',
    label: 'ACQUIRE',
    shortDesc: 'Search intent & campus distribution',
    question: 'How do high-intent users discover the product without wasted ad spend?',
    artifactLabel: 'Google Gemini Campus Reach (1,250+ students)',
    target: '#experience',
  },
  {
    id: 'activate',
    code: '02',
    label: 'ACTIVATE',
    shortDesc: 'Shortening time to first useful value',
    question: 'Where does a new user stall between signup and their first useful outcome?',
    artifactLabel: 'LinkedIn 24–48h Activation & Goal-Based Onboarding',
    target: 'route:linkedin',
  },
  {
    id: 'retain',
    code: '03',
    label: 'RETAIN',
    shortDesc: 'Recurring triggers & habit loops',
    question: 'What brings a user back next week without relying on push spam?',
    artifactLabel: 'LinkedIn Network → Content → Opportunities Loop',
    target: 'route:linkedin',
  },
  {
    id: 'compound',
    code: '04',
    label: 'COMPOUND',
    shortDesc: 'Contribution margin & referral flywheel',
    question: 'Does conversion stay profitable once inference cost, churn, and fees hit?',
    artifactLabel: 'AI Subscription Paradox: 4.62% Margin Parity',
    target: 'external:paradox',
  },
] as const;

export const HERO_PROOF_ANCHORS: ProofAnchor[] = [
  {
    id: 'teardowns',
    metric: '2',
    title: 'Deep Growth Teardowns',
    detail: 'AI Subscription Paradox (pricing + unit economics) & LinkedIn (AARRR + activation)',
    href: '#case-studies',
  },
  {
    id: 'creatives',
    metric: '120+',
    title: 'Videos · 50+ Creatives',
    detail: 'Reported deliverables shipped across Instagram, YouTube & LinkedIn at Lemon Ideas',
    href: '#experience',
  },
  {
    id: 'campus',
    metric: '1,250+',
    title: 'Students Reached',
    detail: 'Sole Google Gemini Student Ambassador running monthly AI workshops at YCCE Nagpur',
    href: '#experience',
  },
  {
    id: 'recognitions',
    metric: "SIH '25",
    title: '& IIT Patna Finalist',
    detail: 'National hackathon & startup pitching recognition alongside React/Python builds',
    href: '#experience',
  },
];

export const MINDSET_STAGES: MindsetStage[] = [
  {
    number: '01',
    slug: 'discover',
    title: 'Discover',
    question: 'Where is demand real, and where does it stall before paying?',
    frameworks: ['User Segmentation', 'Market Research', 'Consumer Psychology'],
    applicationTitle: 'Mapping Indian Student AI Adoption vs. Paid Hesitation',
    applicationText:
      'Synthesized Indian student GenAI study adoption rising from 44% (2023) to 84% (2025) [R1] and structured 5 provisional student segments (Everyday Free, Exam Sprinters, Placement Prep, Builders & Coders, Free-Tier Switchers) to isolate why frequent weekly use (~23% daily [R3]) diverges from willingness to pay.',
    appliedIn: 'The AI Subscription Paradox',
    statusLabel: 'Secondary Research',
    statusTone: 'mint',
    targetHref: 'case-studies/ai-subscription-paradox/',
    targetType: 'external-paradox',
  },
  {
    number: '02',
    slug: 'understand',
    title: 'Understand',
    question: 'What drives the core value loop—and where is the biggest leak?',
    frameworks: ['AARRR Funnel', 'North Star Metric', 'Growth Loops'],
    applicationTitle: 'Isolating LinkedIn’s Post-Signup Value Leak',
    applicationText:
      'Defined Meaningful Professional Connections & Engagement as the North Star rather than raw signups, mapped LinkedIn’s retention cycle (Network → Content → Opportunities → Engagement → Stronger Network), and pinpointed the gap between creating a profile and reaching genuine career relevance.',
    appliedIn: 'LinkedIn User Growth Study',
    statusLabel: 'Conceptual Framework',
    statusTone: 'cobalt',
    targetHref: 'linkedin',
    targetType: 'route-linkedin',
  },
  {
    number: '03',
    slug: 'hypothesize',
    title: 'Hypothesize',
    question: 'What single behavioral change should move the bottleneck—and why?',
    frameworks: ['PSYCH (Motivation − Friction)', 'Price Anchoring', 'Goal-Based Onboarding'],
    applicationTitle: 'Falsifiable Interventions Across Onboarding & Billing Friction',
    applicationText:
      'Formulated falsifiable behavioral bets: prompting new LinkedIn users with "What are you here to achieve?" to compress first-session choice overload, and pairing a non-renewing prepaid AI Exam Pass against ₹0 promo anchoring and UPI AutoPay aversion.',
    appliedIn: 'LinkedIn + AI Paradox Specs',
    statusLabel: 'Proposed Spec',
    statusTone: 'lavender',
    targetHref: 'linkedin',
    targetType: 'route-linkedin',
  },
  {
    number: '04',
    slug: 'experiment',
    title: 'Experiment',
    question: 'How do we test this cleanly, cheaply, and in the right sequence?',
    frameworks: ['ICE Prioritization', 'A/B Test Design', 'Activation & Retention Specs'],
    applicationTitle: 'Sequenced Monetization Bets & Controlled Onboarding Test',
    applicationText:
      'Scored 7 AI monetization experiments via subjective ICE criteria (ranking EXP-03 Value Receipt and EXP-05 Contextual Upgrade on broad funnel ease while sequencing EXP-01 AI Exam Pass first for student willingness-to-pay validation), alongside a Control vs. Goal-Based Variant A/B spec.',
    appliedIn: '7 Experiment Blueprints + LinkedIn A/B',
    statusLabel: 'Proposed Spec',
    statusTone: 'lavender',
    targetHref: 'case-studies/ai-subscription-paradox/#experiments',
    targetType: 'external-paradox',
  },
  {
    number: '05',
    slug: 'measure',
    title: 'Measure',
    question: 'Did we create real value, or just move a vanity metric at negative margin?',
    frameworks: ['Primary vs. Guardrail Metrics', 'Contribution Margin', 'Cohort Retention'],
    applicationTitle: 'Margin Parity & Onboarding Guardrails',
    applicationText:
      'Paired LinkedIn’s 24–48h Activation Rate with Onboarding Completion and Abandonment guardrails. In the AI Paradox model, proved lowering price from ₹399 to ₹199 needs 4.01% conversion for MRR parity—but 4.62% for contribution-margin parity once ₹45 inference compute and 2.5% payment fees apply.',
    appliedIn: 'INR Revenue Simulator & LinkedIn Metrics',
    statusLabel: 'Conceptual Framework',
    statusTone: 'amber',
    targetHref: 'case-studies/ai-subscription-paradox/#simulator',
    targetType: 'external-paradox',
  },
  {
    number: '06',
    slug: 'iterate',
    title: 'Iterate',
    question: 'What could still invalidate this insight—and what ships next?',
    frameworks: ['Growth Loop Compounding', 'Cannibalization Audit', 'Epistemic Discipline'],
    applicationTitle: 'Methodological Candor & Real-World Creative Iteration',
    applicationText:
      'Explicitly flagged pending Nagpur primary fieldwork (n = 0), stated-vs-revealed Van Westendorp bias, post-exam churn risk, and monthly plan cannibalization guardrails—while applying rapid format iteration across 120+ outreach videos shipped under live Lemon Ideas deadlines.',
    appliedIn: 'Assumptions Register & Lemon Ideas',
    statusLabel: 'Verified Deliverable',
    statusTone: 'mint',
    targetHref: '#experience',
    targetType: 'anchor',
  },
];

export const TOOLKIT_BENTO: ToolkitCard[] = [
  {
    id: 'growth-strategy',
    number: '01',
    title: 'Growth Strategy',
    spanClass: 'lg:col-span-5',
    accentTint: 'bg-[#DCECE2]/45',
    methods: ['AARRR funnels', 'Compounding loops', 'Pricing ladders', 'B2C vs. B2B2C trade-offs'],
    tools: ['GTM Positioning', 'Value Loops', 'Retention Architecture'],
    proofSummary: 'Applied across AI Subscription Paradox, LinkedIn teardown, and Hiring Wallah GTM pitch.',
    artifactLinks: [
      { label: 'AI Subscription Paradox', href: 'case-studies/ai-subscription-paradox/', kind: 'paradox' },
      { label: 'LinkedIn Growth Study', href: 'linkedin', kind: 'linkedin' },
    ],
  },
  {
    id: 'user-research',
    number: '02',
    title: 'User Research',
    spanClass: 'lg:col-span-4',
    methods: ['Provisional persona framing', 'Qualitative interview guides', 'Van Westendorp PSM prep', 'Onboarding friction audits'],
    tools: ['CSV/JSON Survey Lab', 'JTBD Prompts'],
    proofSummary: 'Built 5 provisional Indian student personas plus a Nagpur primary survey/interview schema ready for fieldwork.',
    artifactLinks: [
      { label: 'Primary Research Lab', href: 'case-studies/ai-subscription-paradox/#insights', kind: 'paradox' },
    ],
  },
  {
    id: 'product-analytics',
    number: '03',
    title: 'Product Analytics',
    spanClass: 'lg:col-span-3',
    methods: [
      'North Star Metric Trees',
      'Guardrail Definitions',
      'Contribution Margin & LTV Modeling',
    ],
    tools: [
      'Metric Hierarchy Specs',
      'Break-Even Spreadsheets',
      'GA4 & Meta Business Suite (working familiarity)',
    ],
    proofSummary:
      'Built the LinkedIn 6-metric activation & guardrail tree and INR contribution-margin break-even model; GA4 & Meta Business Suite represent separate working familiarity.',
    artifactLinks: [
      { label: 'LinkedIn 6-Metric Spec', href: 'linkedin#metrics', kind: 'linkedin' },
      { label: 'Margin Simulator', href: 'case-studies/ai-subscription-paradox/#simulator', kind: 'paradox' },
    ],
  },
  {
    id: 'experiment-design',
    number: '04',
    title: 'Experiment Design',
    spanClass: 'lg:col-span-4',
    methods: ['Falsifiable hypotheses', 'Control vs. Variant specs', 'ICE scoring', 'Anti-dark-pattern guardrails'],
    tools: ['A/B Test Specs', 'Stop Conditions'],
    proofSummary: 'Documented 7 monetization experiment cards (EXP-01 to EXP-07) and Goal-Based Onboarding A/B spec.',
    artifactLinks: [
      { label: '7 AI Experiments', href: 'case-studies/ai-subscription-paradox/#experiments', kind: 'paradox' },
      { label: 'Goal-Based Onboarding Spec', href: 'linkedin#experiment', kind: 'linkedin' },
    ],
  },
  {
    id: 'content-strategy',
    number: '05',
    title: 'Content & Distribution',
    spanClass: 'lg:col-span-4',
    accentTint: 'bg-[#FAF8F2]',
    methods: ['Hook-to-CTA retention pacing', 'Platform-native packaging (IG, YT, LI)', 'Campus community activation'],
    tools: ['Premiere Pro', 'CapCut', 'Photoshop', 'Canva'],
    proofSummary: 'Shipped 120+ outreach videos and 50+ graphics at Lemon Ideas; HubSpot Content Marketing Certified.',
    artifactLinks: [
      { label: 'Lemon Ideas & HubSpot Proof', href: '#experience', kind: 'anchor' },
    ],
  },
  {
    id: 'product-thinking',
    number: '06',
    title: 'Product Prototyping',
    spanClass: 'lg:col-span-4',
    methods: ['First-session onboarding flows', 'Wireframing', 'Interactive model prototyping'],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python'],
    proofSummary: 'Built interactive React/TS apps (AI Paradox, MuleGuard AI) and reached SIH 2025 National Finals.',
    artifactLinks: [
      { label: 'MuleGuard AI (GitHub)', href: 'https://github.com/Om-54/muleguard', kind: 'external' },
      { label: 'Hackathons & Builds', href: '#experience', kind: 'anchor' },
    ],
  },
  {
    id: 'market-research',
    number: '07',
    title: 'Market & Pricing Audits',
    spanClass: 'lg:col-span-6',
    methods: ['Cross-provider feature/tier audits', 'India localized pricing analysis', 'Competitive bottleneck mapping'],
    tools: ['Pricing Snapshots', 'Competitive Matrices'],
    proofSummary: 'Audited ChatGPT, Google Gemini, Claude, and Perplexity India pricing (Dec 2026) and Naukri/LinkedIn/Apna hiring cycles.',
    artifactLinks: [
      { label: 'India AI Pricing Audit', href: 'case-studies/ai-subscription-paradox/#insights', kind: 'paradox' },
      { label: 'Hiring Wallah Concept', href: '#case-studies', kind: 'anchor' },
    ],
  },
  {
    id: 'data-interpretation',
    number: '08',
    title: 'Epistemic Data Discipline',
    spanClass: 'lg:col-span-6',
    methods: ['Separating distinct study populations', 'Isolating promo vs. self-funded cohorts', 'Stated vs. revealed preference checks'],
    tools: ['Verified Source Register ([R1]–[R20])', 'Assumptions Audit'],
    proofSummary: 'Explicitly separates Verified Execution, Secondary Research, Proposed Experiments, and Hypothetical Simulator outputs.',
    artifactLinks: [
      { label: 'Assumptions & References', href: 'case-studies/ai-subscription-paradox/#recommendations', kind: 'paradox' },
    ],
  },
];

export const ABOUT_STORY = {
  eyebrow: '04 / BACKGROUND',
  heading: 'An Engineer Who Learned Distribution Before Calling It Growth',
  paragraphs: [
    "I'm pursuing a B.Tech in Electronics Engineering (Minor in Image Processing and Computer Vision) at YCCE Nagpur, graduating in July 2027. Engineering taught me to trace systems backward from outputs to root bottlenecks—a habit I quickly carried outside the lab.",
    "At Lemon Ideas, I entered an incubator environment and produced 120+ videos and 50+ campaign creatives across Instagram, YouTube, and LinkedIn, learning how hooks, format fit, and publishing cadence shape attention. Later, as YCCE's sole Google Student Ambassador for Gemini, I ran monthly campus workshops and built an AI adoption channel reaching a 1,250+ student campus.",
    "Today, I pair that distribution instinct with structured product growth: auditing onboarding funnels, designing falsifiable A/B tests, modeling unit economics, and prototyping interactive React/TypeScript tools to pressure-test ideas before writing code or spending acquisition budget.",
  ],
  identityCards: [
    {
      title: 'Systems Thinking',
      detail: "B.Tech Electronics & Computer Vision ('27) · React/TS & Python builder (MuleGuard AI, AI Paradox).",
    },
    {
      title: 'Distribution Velocity',
      detail: '120+ videos & 50+ creatives shipped under real incubator deadlines; 1,250+ student campus reach.',
    },
    {
      title: 'Methodological Honesty',
      detail: 'Clear separation between verified execution, secondary data, proposed tests, and synthetic models.',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'google-ambassador',
    role: 'Google Student Ambassador — Google Gemini Program',
    organization: 'Google (Campus Program · YCCE Nagpur)',
    tenure: 'Aug 2025 – Feb 2026',
    location: 'Nagpur, IN',
    summary:
      "Selected as YCCE's sole ambassador representing Google Gemini across a 1,250+ student engineering campus.",
    highlights: [
      'Delivered monthly hands-on AI workshops and live Gemini workflow demonstrations tailored for coursework, research, and coding.',
      'Built and moderated a dedicated campus AI adoption community channel to sustain peer learning between workshops.',
      'Submitted structured monthly program reports documenting campus workshop cadence and student adoption questions.',
    ],
    epistemicNote: 'Verified program role & campus workshop execution (Aug 2025 – Feb 2026).',
  },
  {
    id: 'lemon-ideas',
    role: 'Intern, Content Creation & Innopreneurs S11 Contributor',
    organization: 'Lemon Ideas Innovations Pvt. Ltd.',
    tenure: 'Nov 2024 – Feb 2025 (Internship) · Apr 2025 (Innopreneurs S11)',
    location: 'Nagpur, IN',
    summary:
      'Produced social outreach video and campaign content promoting Lemon Ideas initiatives (Gupshup, What an Idea Contest, Ideathon) and contributed to executing the INNOPRENEURS Season 11 Finale.',
    highlights: [
      'Certified Internship Tenure: 19 Nov 2024 to 28 Feb 2025 (Experience Certificate issued 10 Mar 2025) plus INNOPRENEURS Season 11 Finale & Grand Finale (19 Apr 2025; Appreciation Letter issued 21 Apr 2025).',
      'Reported campaign deliverable volume across Instagram, YouTube, and LinkedIn: 120+ videos and 50+ graphics/posts.',
      'Packaged incubator storytelling natively per channel using Adobe Premiere Pro, CapCut, Photoshop, and Canva.',
    ],
    epistemicNote:
      'Dates verified directly against official Lemon Ideas certificates; 120+ videos / 50+ creatives represent reported campaign deliverables (no fabricated view multipliers claimed).',
    logoPath: 'assets/lemon-ideas/lemon-ideas-logo-sm.webp',
    credentialIds: ['lemon-exp', 'lemon-appreciation'],
  },
];

export const BUILDS_AND_ACHIEVEMENTS: BuildAchievementItem[] = [
  {
    id: 'hiring-wallah',
    category: 'Product Concept',
    title: 'Hiring Wallah — Recruitment Tech Concept & GTM Case',
    subtitle: 'Competitive Bottleneck Analysis + Live Pitch',
    summary:
      'Audited Naukri.com, LinkedIn, and Apna to diagnose early-career recruitment friction—benchmarking reported 36-day average hiring cycles and 75%+ underqualified applicant screening noise—and pitched a focused positioning, GTM, and revenue model live.',
    tags: ['Market Sizing', 'Competitive Audit', 'GTM Strategy'],
    linkUrl: '#case-studies',
    linkLabel: 'View Case Summary ↓',
  },
  {
    id: 'muleguard',
    category: 'AI / Fintech Build',
    title: 'MuleGuard AI — Fintech Risk & Graph Prototype',
    subtitle: 'React · TypeScript · Tailwind · FastAPI',
    summary:
      'Built an interactive fintech investigation prototype for spotting suspicious transactions and mule-account networks using explainability scores, network graph visualization, and analyst workflows over mock banking data.',
    tags: ['React + TS', 'FastAPI', 'Network Graph UX'],
    linkUrl: 'https://github.com/Om-54/muleguard',
    linkLabel: 'MuleGuard Repo',
  },
  {
    id: 'sih-2025',
    category: 'National Hackathon',
    title: 'Smart India Hackathon 2025 — National Finalist',
    subtitle: 'Team SpiritX · Research, Solution Design & Wireframing',
    summary:
      'Advanced to the National Finals of SIH 2025 with Team SpiritX, leading problem research, structured solution framing, and product wireframing under national evaluation criteria.',
    tags: ['National Finalist', 'Wireframing', 'User Research'],
  },
  {
    id: 'iit-patna',
    category: 'Startup & Ideation',
    title: 'IIT Patna Startup Showdown — Finalist',
    subtitle: 'Startup Pitching & Business Model Evaluation',
    summary:
      'Reached the finalist stage at IIT Patna Startup Showdown by pitching problem-solution fit, distribution wedge, and unit-economics structure.',
    tags: ['Startup Pitch', 'Business Model'],
  },
  {
    id: 'mgi-ideathon',
    category: 'Startup & Ideation',
    title: 'MGI Ideathon — 5th Rank Among 75+ Teams',
    subtitle: 'Collegiate Product Ideation',
    summary:
      'Placed 5th out of 75+ competing collegiate teams for structured user-problem articulation and practical product solution framing.',
    tags: ['Top 5 / 75+ Teams', 'Product Framing'],
  },
  {
    id: 'capgemini-agentifai',
    category: 'AI / Fintech Build',
    title: 'Capgemini AgentifAI Buildathon 2026 — Deep Dive Round',
    subtitle: 'AI Agent Team Build',
    summary:
      'Qualified for the Deep Dive Round in the Capgemini AgentifAI Buildathon 2026 designing multi-step AI agent workflows.',
    tags: ['AI Workflows', 'Agent Design'],
  },
];

export const VERIFIED_CREDENTIALS: VerifiedCredential[] = [
  {
    id: 'hubspot',
    title: 'Content Marketing Certified',
    issuer: 'HubSpot Academy',
    issuedOrValid: 'Valid May 3, 2025 – Jun 2, 2027',
    credentialCode: '802fecc3147b47bdbbb4bfd3e1b3bf91',
    signatoryOrInstructor: 'HubSpot Academy Official Credential',
    verifiedSummary:
      'Covers content frameworks, storytelling for buyer journeys, SEO-aligned topic clusters, promotion loops, and performance measurement.',
    imagePath: 'assets/certificates/hubspot-certificate.png',
    thumbPath: 'assets/certificates/thumb-hubspot-certificate.webp',
    thumbWidth: 467,
    thumbHeight: 360,
    fullWidth: 1024,
    fullHeight: 790,
    aspectOrientation: 'landscape',
  },
  {
    id: 'udemy-gpm',
    title: 'Intro to Growth Product Management',
    issuer: 'Udemy',
    issuedOrValid: 'Completed March 11, 2026 (1 total hour)',
    credentialCode: 'UC-581bf3c1-d1f7-4141-b8df-c4a86871e238',
    signatoryOrInstructor: 'Instructor: Yash Thakker · Issued to Omprakash Kailash Rahangdale',
    verifiedSummary:
      'Foundational Growth PM curriculum covering activation bottlenecks, retention loops, prioritization frameworks, and hypothesis-driven experimentation.',
    imagePath: 'assets/certificates/udemy-certificate.jpg',
    thumbPath: 'assets/certificates/thumb-udemy-certificate.webp',
    thumbWidth: 480,
    thumbHeight: 357,
    fullWidth: 1600,
    fullHeight: 1190,
    aspectOrientation: 'landscape',
  },
  {
    id: 'lemon-exp',
    title: 'Internship Experience Certificate',
    issuer: 'Lemon Ideas Innovations Pvt. Ltd.',
    issuedOrValid: 'Issued 10-March-2025 · Tenure: 19 Nov 2024 – 28 Feb 2025',
    signatoryOrInstructor: 'Signed: Authorized Signatory, Lemon Ideas Innovations Pvt. Ltd.',
    verifiedSummary:
      'Designated "Intern - Content Creation" for video content creation across outreach campaigns promoting Gupshup, What an Idea Contest, and Ideathon; notes intern as "enthusiastic, sincere, hardworking, eager to learn".',
    imagePath: 'assets/certificates/lemon-experience-certificate.jpg',
    thumbPath: 'assets/certificates/thumb-lemon-experience-certificate.webp',
    thumbWidth: 254,
    thumbHeight: 360,
    fullWidth: 1189,
    fullHeight: 1683,
    aspectOrientation: 'portrait',
  },
  {
    id: 'lemon-appreciation',
    title: 'Letter of Appreciation (Innopreneurs S11)',
    issuer: 'Lemon Ideas Innovations Pvt. Ltd.',
    issuedOrValid: 'Issued 21-Apr-2025 · Event: Saturday, 19 Apr 2025',
    signatoryOrInstructor: 'Signed: Authorized Signatory, Lemon Ideas Innovations Pvt. Ltd.',
    verifiedSummary:
      'Formal appreciation recognizing contribution to the successful execution of the INNOPRENEURS Season 11 Finale and Grand Finale.',
    imagePath: 'assets/certificates/lemon-appreciation-letter.jpg',
    thumbPath: 'assets/certificates/thumb-lemon-appreciation-letter.webp',
    thumbWidth: 254,
    thumbHeight: 360,
    fullWidth: 1189,
    fullHeight: 1683,
    aspectOrientation: 'portrait',
  },
];
