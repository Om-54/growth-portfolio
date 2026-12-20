export type NetworkNodeId =
  | 'students'
  | 'professionals'
  | 'recruiters'
  | 'companies'
  | 'content';

export interface NetworkGraphNode {
  id: NetworkNodeId;
  label: string;
  role: string;
  leftPct: string;
  topPct: string;
  strengthens: NetworkNodeId[];
  edgeExplanation: string;
}

export const NETWORK_GRAPH_NODES: NetworkGraphNode[] = [
  {
    id: 'students',
    label: 'Students',
    role: 'Early-career supply',
    leftPct: '20%',
    topPct: '20%',
    strengthens: ['content', 'professionals', 'recruiters'],
    edgeExplanation:
      'Goal-activated students complete profiles, follow mentors, and apply selectively—supplying fresh early-career signal for campus recruiters and increasing feed engagement.',
  },
  {
    id: 'professionals',
    label: 'Professionals',
    role: 'Core graph density',
    leftPct: '80%',
    topPct: '20%',
    strengthens: ['content', 'students', 'companies'],
    edgeExplanation:
      'Experienced members share domain commentary, publish career milestones, and connect peers—turning static resumes into living professional context.',
  },
  {
    id: 'content',
    label: 'Content Feed',
    role: 'Recurring value loop',
    leftPct: '50%',
    topPct: '50%',
    strengthens: ['students', 'professionals', 'recruiters', 'companies'],
    edgeExplanation:
      'Relevant posts, hiring signals, and industry discussions give members a reason to return between job searches—compounding retention and organic discovery.',
  },
  {
    id: 'recruiters',
    label: 'Recruiters',
    role: 'Demand-side monetization',
    leftPct: '22%',
    topPct: '81%',
    strengthens: ['students', 'companies', 'content'],
    edgeExplanation:
      'Higher profile completeness and intent-matched feeds improve candidate signal quality—justifying sustained recruiter seats and outreach budgets.',
  },
  {
    id: 'companies',
    label: 'Companies',
    role: 'Employer & brand anchor',
    leftPct: '78%',
    topPct: '81%',
    strengthens: ['professionals', 'recruiters', 'content'],
    edgeExplanation:
      'Organizations publish roles, product updates, and employee stories—drawing talent attention that cycles back into member connections and applications.',
  },
];
