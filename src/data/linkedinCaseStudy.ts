export interface EcosystemParticipant {
  id: string;
  title: string;
  roleBadge: string;
  description: string;
  actions: string[];
  tone: 'cobalt' | 'mint' | 'amber';
}

export interface NorthStarMetricItem {
  title: string;
  rationale: string;
}

export interface AarrrStage {
  id: 'acquisition' | 'activation' | 'retention' | 'revenue' | 'referral';
  step: string;
  label: string;
  headline: string;
  mechanism: string;
  insightLabel: string;
  growthInsight: string;
  loopSequence?: string[];
}

export interface JourneyStep {
  number: string;
  title: string;
  summary: string;
  frictionFlag?: string;
}

export interface GrowthOpportunity {
  number: string;
  title: string;
  behavioralLens: string;
  problem: string;
  opportunity: string;
}

export interface GoalOnboardingPreset {
  id: 'internship' | 'network' | 'industry' | 'profile';
  label: string;
  shortPrompt: string;
  checklist: Array<{
    step: string;
    action: string;
    valueMoment: string;
  }>;
}

export interface MeasurementMetricCard {
  number: string;
  title: string;
  tag: string;
  isPrimary?: boolean;
  isGuardrail?: boolean;
  measures: string;
  whyTrack: string;
}

export const LINKEDIN_CASE_STUDY_META = {
  eyebrow: 'CASE STUDY 02 · INDEPENDENT PRODUCT TEARDOWN',
  title: 'LinkedIn: A User Growth Case Study',
  subtitle: 'Product & User Growth Analysis | Independent Case Study',
  author: 'Omprakash Rahangdale',
  statusBadge: 'INDEPENDENT PRODUCT TEARDOWN · CONCEPTUAL / PROPOSED SPEC',
  notionUrl:
    'https://wandering-cornucopia-583.notion.site/LinkedIn-A-User-Growth-Case-Study-323e0713014580718777d54c21923993',
  linkedinProductUrl: 'https://www.linkedin.com/',
  disclaimer:
    'Independent teardown built from publicly observable LinkedIn onboarding flows and career-network mechanics. No proprietary LinkedIn telemetry is used; the experiment design and metric hierarchy are proposed hypotheses, not measured lifts.',
  coreThesis:
    'Acquisition is rarely LinkedIn’s primary constraint. The decisive leverage point is shortening the gap between “new user signs up” and “new user finds something genuinely useful.”',
};

export interface LinkedInHeroSnapshotRow {
  label:
    | 'North Star Metric'
    | 'Primary Leak'
    | 'Proposed Test'
    | 'Primary KPI'
    | 'Epistemic Status';
  value: string;
  detail: string;
  sectionHref: string;
}

export const LINKEDIN_HERO_SNAPSHOT: {
  cardCode: string;
  cardTitle: string;
  rows: LinkedInHeroSnapshotRow[];
  measurementFlow: string[];
} = {
  cardCode: 'SPECIMEN 02 // TEARDOWN SNAPSHOT',
  cardTitle: 'Scope & Hypothesis Summary',
  rows: [
    {
      label: 'North Star Metric',
      value: 'Meaningful Professional Connections & Engagement',
      detail: 'Prioritized over raw signups; paired with 6 supporting health & retention metrics.',
      sectionHref: '#north-star',
    },
    {
      label: 'Primary Leak',
      value: 'Signup → First Useful Value',
      detail: 'New users—especially students—stall across competing prompts and a broad feed.',
      sectionHref: '#journey',
    },
    {
      label: 'Proposed Test',
      value: 'Goal-Based Onboarding (A/B Spec)',
      detail: 'Prompt “What are you here to achieve?” to tailor the guided first-session checklist.',
      sectionHref: '#experiment',
    },
    {
      label: 'Primary KPI',
      value: '24–48h Activation Rate',
      detail: 'First meaningful action in 24–48h, guarded by Onboarding Completion & Abandonment.',
      sectionHref: '#metrics',
    },
    {
      label: 'Epistemic Status',
      value: 'Conceptual Spec · Zero Fabricated Metrics',
      detail: 'Publicly observable onboarding flows only; no proprietary telemetry or measured lift.',
      sectionHref: '#experiment',
    },
  ],
  measurementFlow: ['Goal-Based Onboarding', 'Activation', 'Meaningful Engagement', '7-Day Retention'],
};

export const ECOSYSTEM_PARTICIPANTS: EcosystemParticipant[] = [
  {
    id: 'individuals',
    title: 'Students & Professionals',
    roleBadge: 'Supply & Demand',
    description:
      'Build a digital professional profile showcasing skills, education, work experience, and achievements while discovering career opportunities.',
    actions: ['Create credible profile', 'Explore jobs & internships', 'Connect with peers & mentors'],
    tone: 'cobalt',
  },
  {
    id: 'companies',
    title: 'Recruiters & Companies',
    roleBadge: 'Monetization Engine',
    description:
      'Use LinkedIn to hire talent, promote employer brands, and reach qualified candidates across industries.',
    actions: ['Source & filter talent', 'Post jobs & brand updates', 'Pay for Talent & Ad solutions'],
    tone: 'mint',
  },
  {
    id: 'knowledge',
    title: 'Shared Knowledge Graph',
    roleBadge: 'Engagement Flywheel',
    description:
      'Industry insights, shared posts, and professional discussions keep users updated on domain trends and give members reasons to return.',
    actions: ['Share posts & insights', 'Comment meaningfully', 'Expand career opportunities'],
    tone: 'amber',
  },
];

export const NORTH_STAR_SPEC = {
  metric: 'Meaningful Professional Connections & Engagement',
  whyItMatters:
    'LinkedIn’s core value comes from helping users build professional relationships and interact with opportunities, knowledge, and people relevant to their careers.',
  whyNotSignups:
    'A user creating an account is not enough to indicate growth. A stronger signal is whether the user regularly connects with relevant professionals, engages with useful content, and takes valuable actions such as applying for jobs, messaging connections, or following companies.',
  reasoningQuote:
    'If users consistently find relevant people, content, and career opportunities through LinkedIn, they have a reason to return. Therefore, increasing the number and quality of meaningful user interactions should contribute to stronger engagement, retention, and eventually LinkedIn’s business growth.',
  supportingMetrics: [
    {
      title: 'New meaningful connections per active user',
      rationale: 'Measures whether users expand relevant professional ties rather than holding an empty network.',
    },
    {
      title: 'Weekly active users (WAU)',
      rationale: 'Tracks recurring habit cadence across career updates, feeds, and messaging.',
    },
    {
      title: 'Content engagement rate',
      rationale: 'Separates passive feed scrolling from active reactions, comments, and saves.',
    },
    {
      title: 'Profile completion rate',
      rationale: 'Indicates readiness for recruiter discovery and personalized peer/job matching.',
    },
    {
      title: 'Job application / job-search activity',
      rationale: 'Captures direct career-intent utility for students and active job seekers.',
    },
    {
      title: '7-day and 30-day retention',
      rationale: 'Confirms early relevance turns into durable repeat visits over weeks.',
    },
  ] as NorthStarMetricItem[],
};

export const AARRR_STAGES: AarrrStage[] = [
  {
    id: 'acquisition',
    step: '01',
    label: 'Acquisition',
    headline: 'Career-related intent pulls users in across multiple entry points',
    mechanism:
      'LinkedIn brings users in through Google searches, job searches, professional referrals, shared LinkedIn posts, company pages, and recruitment activities. For students and job seekers, the need to find internships or jobs becomes a strong acquisition trigger itself.',
    insightLabel: 'Growth Insight',
    growthInsight:
      'Career-related intent creates a natural acquisition loop—people search for opportunities, discover LinkedIn, and then become potential long-term users.',
  },
  {
    id: 'activation',
    step: '02',
    label: 'Activation',
    headline: 'First professional value goes beyond simply creating an account',
    mechanism:
      'Activation occurs when a new user first experiences LinkedIn’s professional value. Creating a profile is only the first step. Stronger activation moments include completing a credible profile, connecting with relevant professionals, following useful companies, or finding a relevant job or post.',
    insightLabel: 'Growth Insight',
    growthInsight:
      'The sooner LinkedIn helps new users build a useful professional network and discover relevant opportunities, the more likely they are to recognize the platform’s value.',
  },
  {
    id: 'retention',
    step: '03',
    label: 'Retention',
    headline: 'A compounding feedback cycle drives recurring returns',
    mechanism:
      'Users return to check new posts, receive job recommendations, respond to messages, follow industry updates, explore opportunities, and engage with their network. Notifications and personalized content bring users back when something relevant happens.',
    insightLabel: 'Retention Cycle',
    growthInsight:
      'Retention is driven by an ongoing cycle where network connections generate relevant content and opportunities, driving engagement that strengthens the network further.',
    loopSequence: ['Network', 'Content', 'Opportunities', 'Engagement', 'Stronger Network'],
  },
  {
    id: 'revenue',
    step: '04',
    label: 'Revenue',
    headline: 'Two-sided monetization built atop a free network base',
    mechanism:
      'LinkedIn monetizes multiple sides of its ecosystem: individual users can pay for premium career features, while businesses and recruiters pay for talent solutions and advertising.',
    insightLabel: 'Growth Insight',
    growthInsight:
      'The free network creates the user base and engagement, while premium features, recruitment products, and advertising monetize the value created within that network.',
  },
  {
    id: 'referral',
    step: '05',
    label: 'Referral',
    headline: 'Network actions organically invite the next cohort',
    mechanism:
      'Users share posts, invite or connect with colleagues, recommend professionals, and interact with peers outside their immediate circle. Recruiters and companies also drive signups whenever they share job openings or updates.',
    insightLabel: 'Growth Insight',
    growthInsight:
      'LinkedIn’s strongest referral mechanism is built into the professional network itself. When one person joins, connects, posts, or shares an opportunity, it creates a reason for another professional to join or return.',
  },
];

export const OVERALL_GROWTH_LOOP = [
  'Discover LinkedIn',
  'Create a profile',
  'Build a network',
  'Find value',
  'Return and engage',
  'Share or connect',
  'Bring more professionals onto the platform',
  'Grow the network',
];

export const USER_JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'User enters via search, job listing, referral, shared post, or professional recommendation.',
  },
  {
    number: '02',
    title: 'Sign Up',
    summary: 'Creates account with baseline education, skills, experience, and career interests.',
  },
  {
    number: '03',
    title: 'Build Profile',
    summary: 'Prompted to complete profile sections and establish a credible professional identity.',
    frictionFlag: 'Friction point: Generic setup prompts without clear next priority overwhelm first-time students.',
  },
  {
    number: '04',
    title: 'Find Relevance',
    summary: 'Follows companies, connects with relevant professionals, explores jobs, and starts seeing tailored content.',
    frictionFlag: 'Friction point: Cold-start feed and broad suggestions delay discovering truly relevant peers and roles.',
  },
  {
    number: '05',
    title: 'Experience Value',
    summary: 'Gets value from useful content, career opportunities, connections, or conversations aligned with goals.',
  },
  {
    number: '06',
    title: 'Return & Engage',
    summary: 'Notifications, fresh posts, messages, job alerts, and network updates trigger repeat visits.',
  },
  {
    number: '07',
    title: 'Grow the Network',
    summary: 'Connecting, posting, commenting, and sharing opportunities compound value for everyone on the graph.',
  },
];

export const GROWTH_OPPORTUNITIES: GrowthOpportunity[] = [
  {
    number: '01',
    title: 'Improve New User Activation',
    behavioralLens: "Hick's Law / Paradox of Choice",
    problem:
      'A new user can finish signup without knowing what to do next—building a profile, connecting, following companies, searching jobs, and reading posts all compete simultaneously.',
    opportunity:
      'Create a guided first-session experience based on the user’s immediate goal, such as finding an internship, getting a job, or building a professional network.',
  },
  {
    number: '02',
    title: 'Make the First Connections More Relevant',
    behavioralLens: 'Cold-Start Graph Relevance',
    problem:
      'LinkedIn’s utility grows with a relevant network, yet new users often do not know whom to add beyond existing classmates or immediate friends.',
    opportunity:
      'Recommend early connections grounded in college, skills, career interests, location, and target industry—not just broad similarity.',
  },
  {
    number: '03',
    title: 'Increase Meaningful Engagement Instead of Just Content Consumption',
    behavioralLens: 'Active vs. Passive Value',
    problem:
      'LinkedIn hosts vast amounts of content, but passive feed scrolling alone rarely builds durable professional value.',
    opportunity:
      'Nudge relationship-building actions: commenting meaningfully, messaging relevant connections, joining domain discussions, or saving real opportunities.',
  },
  {
    number: '04',
    title: 'Create a Stronger Feedback Loop for Career Goals',
    behavioralLens: 'Goal Persistence vs. Feed Drift',
    problem:
      'Users arrive with a clear intent (e.g., finding a software internship) that gradually blurs into an unfocused mix of ads, broad updates, and generic content.',
    opportunity:
      'Let users explicitly state their current career goal, continuously tailor the experience around it, and track progress toward that outcome.',
  },
];

export const GOAL_ONBOARDING_PRESETS: GoalOnboardingPreset[] = [
  {
    id: 'internship',
    label: 'Find an Internship / Job',
    shortPrompt: 'Tailors first-session setup toward role readiness and relevant openings.',
    checklist: [
      {
        step: '01',
        action: 'Complete key education, skills & project headline fields',
        valueMoment: 'Profile becomes searchable by recruiters for target roles.',
      },
      {
        step: '02',
        action: 'Follow 5 target companies hiring in your target domain',
        valueMoment: 'Seeds feed immediately with real hiring signals instead of generic noise.',
      },
      {
        step: '03',
        action: 'Connect with college alumni & early-career peers in target roles',
        valueMoment: 'Replaces cold-start empty network with relevant career context.',
      },
      {
        step: '04',
        action: 'Explore and save aligned internship or entry-level listings',
        valueMoment: 'Delivers concrete career utility during Session 1.',
      },
    ],
  },
  {
    id: 'network',
    label: 'Build My Network',
    shortPrompt: 'Focuses first actions on domain-aligned peer and mentor discovery.',
    checklist: [
      {
        step: '01',
        action: 'Add college cohort, location & target industry interests',
        valueMoment: 'Anchors connection ranking to shared academic and industry context.',
      },
      {
        step: '02',
        action: 'Send tailored connection requests to classmates & domain peers',
        valueMoment: 'Crosses initial cold-start threshold with high-acceptance ties.',
      },
      {
        step: '03',
        action: 'Follow active practitioners sharing industry breakdowns',
        valueMoment: 'Creates a relevant feed tailored to your focus area.',
      },
      {
        step: '04',
        action: 'Leave a thoughtful comment or intro message on a relevant thread',
        valueMoment: 'Shifts user from silent viewer to active network participant.',
      },
    ],
  },
  {
    id: 'industry',
    label: 'Explore an Industry',
    shortPrompt: 'Curates high-signal voices, companies, and learning discussions.',
    checklist: [
      {
        step: '01',
        action: 'Select 2–3 focus topics or functions (e.g., Product Growth, FinTech)',
        valueMoment: 'Filters out off-topic feed clutter from minute one.',
      },
      {
        step: '02',
        action: 'Follow leading companies & active topic contributors',
        valueMoment: 'Turns Home feed into an organized domain briefing.',
      },
      {
        step: '03',
        action: 'Save 2 useful posts or industry analyses for reference',
        valueMoment: 'Establishes a concrete reason to return next week.',
      },
      {
        step: '04',
        action: 'Turn on relevant job & topic alerts without feed overload',
        valueMoment: 'Builds a targeted return trigger aligned with curiosity.',
      },
    ],
  },
  {
    id: 'profile',
    label: 'Build a Credible Profile',
    shortPrompt: 'Breaks overwhelming profile editing into high-impact identity milestones.',
    checklist: [
      {
        step: '01',
        action: 'Craft a clear role-intent headline & concise summary',
        valueMoment: 'Communicates who you are and where you are headed immediately.',
      },
      {
        step: '02',
        action: 'Add verified education, internships, or capstone projects',
        valueMoment: 'Establishes proof of work before outreach or applications.',
      },
      {
        step: '03',
        action: 'Tag 5 core skills aligned with target roles',
        valueMoment: 'Unlocks accurate job-match scoring across postings.',
      },
      {
        step: '04',
        action: 'Connect with 3 classmates or teammates to validate presence',
        valueMoment: 'Anchors profile credibility inside real peer clusters.',
      },
    ],
  },
];

export const EXPERIMENT_SPEC_DETAILS = {
  title: 'Goal-Based Onboarding for New Users',
  status: 'Proposed Experiment · Not Executed',
  observation:
    'From this analysis, a new LinkedIn user can finish signup without immediately knowing what action to take next—particularly students and first-time users still building their professional network.',
  hypothesis:
    'If LinkedIn asks new users about their primary goal during onboarding—such as finding a job/internship, building a network, learning about an industry, or building a professional profile—and personalizes the first few actions around that goal, users may experience meaningful value sooner.',
  promptQuestion: '“What are you here to achieve?”',
  designRows: [
    { label: 'Control Group', value: 'Existing generic post-signup onboarding experience.' },
    {
      label: 'Variant (Treatment)',
      value: 'Goal-based onboarding asking primary intent and tailoring the guided first-session checklist.',
    },
    {
      label: 'Primary Metric',
      value: 'Activation Rate — percentage of new users completing a defined meaningful action within their first 24–48 hours.',
    },
    {
      label: 'Secondary Metrics',
      value:
        'Profile completion rate · Relevant connections made · Job searches/applications · First-week engagement · 7-day retention.',
    },
    {
      label: 'Guardrail Metrics',
      value: 'Onboarding completion rate · Onboarding abandonment · Time to complete onboarding · User satisfaction/feedback.',
    },
    {
      label: 'Success Criteria',
      value:
        'Meaningful improvement in 24–48h activation without causing a significant drop in onboarding completion or user satisfaction.',
    },
  ],
  whyStartWithActivation:
    'I would start with activation rather than immediately trying to increase engagement because getting users to experience LinkedIn’s value earlier could influence several later stages of the funnel. If the experiment improves activation and early retention, it would be worth testing further personalization based on different user goals.',
};

export const MEASUREMENT_FLOW_CHAIN = [
  'Goal-Based Onboarding',
  'Activation',
  'Meaningful Engagement',
  '7-Day Retention',
];

export const MEASUREMENT_METRICS: MeasurementMetricCard[] = [
  {
    number: '01',
    title: 'Activation Rate',
    tag: 'PRIMARY METRIC · 24–48H WINDOW',
    isPrimary: true,
    measures:
      'Percentage of new users who complete a defined meaningful action within the first 24–48 hours—completing key profile info, making a relevant connection, following companies, or engaging with an opportunity.',
    whyTrack: 'Tells us directly whether the guided onboarding helps new users reach their first value moment.',
  },
  {
    number: '02',
    title: 'Onboarding Completion Rate',
    tag: 'GUARDRAIL METRIC',
    isGuardrail: true,
    measures: 'Percentage of newly signed-up users who complete the onboarding flow without dropping out.',
    whyTrack: 'Ensures an activation lift is not bought by forcing extra friction that makes users abandon signup.',
  },
  {
    number: '03',
    title: 'Relevant Connection Rate',
    tag: 'SECONDARY NETWORK SIGNAL',
    measures:
      'Average number of meaningful professional connections made by newly activated users during their first few days.',
    whyTrack: 'Building a relevant graph is one of the primary reasons users continue finding value on LinkedIn.',
  },
  {
    number: '04',
    title: '7-Day Retention',
    tag: 'DURABILITY CHECK',
    measures: 'Percentage of newly acquired users who return and remain active seven days after signup.',
    whyTrack: 'Verifies whether early value experienced during onboarding translates into lasting repeat usage.',
  },
  {
    number: '05',
    title: 'Early Engagement Rate',
    tag: 'BEHAVIORAL FOLLOW-THROUGH',
    measures:
      'Percentage of new users performing valuable actions such as viewing relevant jobs, following companies, messaging connections, saving opportunities, or engaging with professional content.',
    whyTrack: 'Confirms activation carries forward into active product engagement rather than stopping after setup.',
  },
  {
    number: '06',
    title: 'Negative / Guardrail Metrics',
    tag: 'EXPERIENCE PROTECTION',
    isGuardrail: true,
    measures: 'Onboarding abandonment rate, time to complete onboarding, and direct user feedback/satisfaction.',
    whyTrack: 'A growth experiment should lift target behavior without degrading overall onboarding usability.',
  },
];

export const LINKEDIN_CONCLUSION = {
  paragraphs: [
    'LinkedIn’s growth is not only about bringing more people onto the platform. The bigger challenge is helping each new user reach meaningful value quickly and giving them a reason to return.',
    'A strong professional network creates a natural growth loop: users connect with relevant people, discover useful content and opportunities, engage with the platform, and gradually build a stronger network.',
    'The main opportunity identified is improving new-user activation through goal-based onboarding—tested via a controlled A/B experiment measuring 24–48h activation, meaningful engagement, and 7-day retention.',
    'This teardown connects user behavior, product experience, experimentation rigor, and compounding business growth without inventing proprietary telemetry.',
  ],
};
