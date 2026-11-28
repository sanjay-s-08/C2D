import {
  ActiveProject,
  CuratedInvite,
  FreelancerProfile,
  MatchedFreelancer,
  ProjectBriefInput,
  ProjectCategory,
} from '../types';

export function formatINR(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount))}`;
}

export const CATEGORIES: ProjectCategory[] = [
  'Web Development',
  'UI/UX Design',
  'Video Editing',
  'AI & Data',
];

export const AVAILABLE_SKILLS = [
  'React',
  'Python',
  'Figma',
  'Tailwind',
  'Node.js',
  'Premiere Pro',
  'TypeScript',
  'Next.js',
] as const;

export const TIMELINE_OPTIONS = [
  '1 Week',
  '2 Weeks',
  '3 Weeks',
  '1 Month',
  '6 Weeks',
] as const;

export const DELIVERABLE_PREVIEW_IMAGE =
  '/src/assets/images/deliverable_ui_preview_1795664777339.jpg';

export const FREELANCERS: FreelancerProfile[] = [
  {
    id: 'fl-aarav',
    name: 'Aarav Sharma',
    initials: 'AS',
    avatarUrl: '/src/assets/images/freelancer_aarav_1795664773918.jpg',
    role: 'Senior Full-Stack React & Node.js Engineer',
    city: 'Bengaluru',
    category: 'Web Development',
    skills: ['React', 'Tailwind', 'Node.js', 'TypeScript', 'Next.js'],
    baseRateInr: 28000,
    completionRate: 99,
    deliveredProjects: 34,
    responseTime: '18 mins',
    verifiedAssessments: [
      { skill: 'React Assessment', score: 96 },
      { skill: 'Node.js APIs', score: 92 },
    ],
    proofOfWorkSummary: 'Shipped 14 SaaS billing & analytics dashboards for Indian B2B fintech startups.',
    bio: 'Ex-Razorpay frontend engineer focused on fast React + Tailwind dashboards, strict TypeScript architectures, and zero-bug milestone handoffs.',
  },
  {
    id: 'fl-priya',
    name: 'Priya Nair',
    initials: 'PN',
    avatarUrl: '/src/assets/images/freelancer_priya_1795664774427.jpg',
    role: 'Lead Product & UI/UX Systems Designer',
    city: 'Kochi',
    category: 'UI/UX Design',
    skills: ['Figma', 'Tailwind', 'React', 'TypeScript'],
    baseRateInr: 24000,
    completionRate: 98,
    deliveredProjects: 29,
    responseTime: '22 mins',
    verifiedAssessments: [
      { skill: 'Figma Systems', score: 95 },
      { skill: 'UX Audit Lab', score: 93 },
    ],
    proofOfWorkSummary: 'Designed conversion-tested checkout flows and multi-brand Figma component libraries.',
    bio: 'Product designer crafting clean Linear-inspired SaaS interfaces, interactive prototypes, and developer-ready Figma token handoffs.',
  },
  {
    id: 'fl-rohan',
    name: 'Rohan Deshmukh',
    initials: 'RD',
    avatarUrl: '/src/assets/images/freelancer_rohan_1795664774983.jpg',
    role: 'Applied AI & Python Data Engineer',
    city: 'Pune',
    category: 'AI & Data',
    skills: ['Python', 'Node.js', 'React', 'TypeScript'],
    baseRateInr: 36000,
    completionRate: 97,
    deliveredProjects: 21,
    responseTime: '25 mins',
    verifiedAssessments: [
      { skill: 'Python & ML', score: 95 },
      { skill: 'Data Pipelines', score: 91 },
    ],
    proofOfWorkSummary: 'Built automated document extraction, RAG pipelines, and forecasting APIs for Series A teams.',
    bio: 'AI systems specialist turning raw product specs into evaluated Python/FastAPI backends and clean monitoring views.',
  },
  {
    id: 'fl-ananya',
    name: 'Ananya Iyer',
    initials: 'AI',
    avatarUrl: '/src/assets/images/freelancer_ananya_1795664774932.jpg',
    role: 'Senior Product Video Editor & Motion Designer',
    city: 'Mumbai',
    category: 'Video Editing',
    skills: ['Premiere Pro', 'Figma'],
    baseRateInr: 22000,
    completionRate: 100,
    deliveredProjects: 42,
    responseTime: '15 mins',
    verifiedAssessments: [
      { skill: 'Premiere Pro', score: 94 },
      { skill: 'Motion Craft', score: 92 },
    ],
    proofOfWorkSummary: 'Produced 60+ SaaS launch films, founder explainers, and D2C product reels with frame-accurate pacing.',
    bio: 'Launch-film specialist editing crisp SaaS walkthroughs, UI motion animations, and high-retention social cuts in Premiere Pro.',
  },
  {
    id: 'fl-kabir',
    name: 'Kabir Malhotra',
    initials: 'KM',
    role: 'Frontend UI & Design-to-Code Specialist',
    city: 'Gurugram',
    category: 'Web Development',
    skills: ['React', 'Tailwind', 'Figma', 'Next.js'],
    baseRateInr: 21000,
    completionRate: 96,
    deliveredProjects: 19,
    responseTime: '30 mins',
    verifiedAssessments: [
      { skill: 'Tailwind & CSS', score: 94 },
      { skill: 'React UI', score: 90 },
    ],
    proofOfWorkSummary: 'Converted 25+ Figma SaaS systems into pixel-accurate responsive React applications.',
    bio: 'Bridges Figma and production React with clean Tailwind styling, accessibility audits, and sub-second page loads.',
  },
  {
    id: 'fl-meera',
    name: 'Meera Kulkarni',
    initials: 'MK',
    role: 'Full-Stack TypeScript & FinTech Engineer',
    city: 'Hyderabad',
    category: 'Web Development',
    skills: ['React', 'Node.js', 'Python', 'TypeScript', 'Tailwind'],
    baseRateInr: 32000,
    completionRate: 98,
    deliveredProjects: 27,
    responseTime: '20 mins',
    verifiedAssessments: [
      { skill: 'Full-Stack TS', score: 93 },
      { skill: 'API Security', score: 91 },
    ],
    proofOfWorkSummary: 'Architected UPI reconciliation portals, invoice ledgers, and multi-tenant B2B web apps.',
    bio: 'Full-stack engineer specializing in reliable Node.js + React web platforms with automated test coverage.',
  },
];

export const BRIEF_PRESETS: { label: string; brief: ProjectBriefInput }[] = [
  {
    label: 'SaaS Billing Portal',
    brief: {
      title: 'B2B SaaS Subscription & GST Invoice Dashboard',
      description:
        'Need a responsive React + Tailwind web dashboard for Indian SMBs to track MRR, generate GST-compliant invoices, and manage role-based workspace access with clean API integration.',
      category: 'Web Development',
      skills: ['React', 'Tailwind', 'Node.js', 'TypeScript'],
      budget: 28000,
      timeline: '2 Weeks',
    },
  },
  {
    label: 'Fintech Mobile Redesign',
    brief: {
      title: 'Wealth & UPI Portfolio App UI System in Figma',
      description:
        'Redesigning our 14-screen mutual fund and UPI onboarding flow in Figma with an interactive prototype, dark/light tokens, and developer handoff specs.',
      category: 'UI/UX Design',
      skills: ['Figma', 'Tailwind'],
      budget: 24000,
      timeline: '2 Weeks',
    },
  },
  {
    label: 'Product Launch Film',
    brief: {
      title: '90-Second SaaS Launch Walkthrough & Motion Reel',
      description:
        'Looking for crisp UI zoom animations, kinetic typography, clean sound design, and a 90s flagship launch edit plus two vertical cuts in Premiere Pro.',
      category: 'Video Editing',
      skills: ['Premiere Pro', 'Figma'],
      budget: 20000,
      timeline: '1 Week',
    },
  },
  {
    label: 'AI Document Classifier',
    brief: {
      title: 'Automated Invoice OCR & Python Classification API',
      description:
        'Build a Python microservice that extracts line items from Indian vendor PDFs, categorizes HSN codes, and exposes a clean Node/React review queue.',
      category: 'AI & Data',
      skills: ['Python', 'React', 'Node.js'],
      budget: 38000,
      timeline: '3 Weeks',
    },
  },
];

export const INITIAL_INVITES: CuratedInvite[] = [
  {
    id: 'inv-kora',
    clientName: 'Vikramaditya Rao',
    companyName: 'Kora Organics India',
    title: 'D2C Checkout Flow Redesign & React Build',
    category: 'Web Development',
    description:
      'Replace our multi-page cart with a 1-step UPI-first React + Tailwind drawer integrated with our existing Node.js order API.',
    skills: ['React', 'Tailwind', 'Node.js'],
    budget: 32000,
    timeline: '2 Weeks',
    matchScore: 97,
    status: 'pending',
  },
  {
    id: 'inv-finledger',
    clientName: 'Neha Chawla',
    companyName: 'StackPay Ledger',
    title: 'Vendor Payout Reconciliation Portal',
    category: 'Web Development',
    description:
      'Build an internal ops console with tabular INR ledger views, CSV export, and real-time webhook status filters in TypeScript.',
    skills: ['React', 'TypeScript', 'Tailwind'],
    budget: 26500,
    timeline: '2 Weeks',
    matchScore: 94,
    status: 'pending',
  },
  {
    id: 'inv-verve',
    clientName: 'Arjun Sethi',
    companyName: 'Verve Health',
    title: 'Interactive Patient Onboarding Prototype & Components',
    category: 'UI/UX Design',
    description:
      'Create a clean Figma component library and React starter kit for our tele-consultation booking flow.',
    skills: ['Figma', 'React', 'Tailwind'],
    budget: 24000,
    timeline: '10 Days',
    matchScore: 91,
    status: 'pending',
  },
];

export const INITIAL_ACTIVE_PROJECT: ActiveProject = {
  id: 'proj-finledger',
  title: 'FinLedger SaaS Analytics Dashboard',
  category: 'Web Development',
  clientName: 'Siddharth Mehta',
  freelancerId: 'fl-aarav',
  freelancerName: 'Aarav Sharma',
  freelancerRole: 'Senior Full-Stack React & Node.js Engineer',
  freelancerAvatarUrl: '/src/assets/images/freelancer_aarav_1795664773918.jpg',
  freelancerInitials: 'AS',
  totalBudget: 18500,
  milestones: [
    {
      id: 'ms-1',
      number: 1,
      title: 'Initial Wireframes & Setup',
      deliverableSummary: 'Information architecture, Tailwind design tokens, and core layout shell.',
      amount: 6000,
      status: 'approved_paid',
      dueLabel: 'Completed Nov 18',
    },
    {
      id: 'ms-2',
      number: 2,
      title: 'Final Functional Deliverable',
      deliverableSummary:
        'Production React dashboard with revenue charts, GST invoice ledger table, and export hooks.',
      amount: 12500,
      status: 'awaiting_review',
      dueLabel: 'Submitted Today',
    },
  ],
  previewTitle: 'FinLedger v2.0 — Production UI & Source Package',
  previewSubtitle: 'Interactive preview locked under C2D Milestone Escrow until client sign-off.',
  previewImageUrl: DELIVERABLE_PREVIEW_IMAGE,
  deliverableFiles: [
    { name: 'FinLedger-Dashboard-Prod.zip', size: '4.8 MB', kind: 'Source Bundle' },
    { name: 'InvoiceLedger-Components.tsx', size: '64 KB', kind: 'React + Tailwind' },
    { name: 'GST-Schema-Spec.json', size: '18 KB', kind: 'API Contract' },
  ],
  messages: [
    {
      id: 'msg-1',
      senderRole: 'freelancer',
      senderName: 'Aarav Sharma',
      text: 'Uploaded Milestone 2 build with the revenue growth chart, plan distribution bars, and GST invoice ledger.',
      timestamp: '10:42 AM',
    },
    {
      id: 'msg-2',
      senderRole: 'client',
      senderName: 'Siddharth Mehta',
      text: 'Looks clean in the watermarked preview! Checking the mobile breakpoints and tabular alignment now.',
      timestamp: '11:05 AM',
    },
    {
      id: 'msg-3',
      senderRole: 'freelancer',
      senderName: 'Aarav Sharma',
      text: 'All numeric columns use tabular-nums and responsive overflow wrappers. Ready whenever you approve escrow release.',
      timestamp: '11:12 AM',
    },
  ],
};

/**
 * Deterministic local fallback matcher used only if the server-side Gemini endpoint
 * is unreachable or missing API credentials.
 */
export function computeLocalTop3Matches(
  brief: ProjectBriefInput,
  pool: FreelancerProfile[]
): MatchedFreelancer[] {
  const briefSkills = new Set(brief.skills.map((s) => s.toLowerCase()));
  const descLower = `${brief.title} ${brief.description}`.toLowerCase();

  const scored = pool.map((freelancer) => {
    let score = 70;

    if (freelancer.category === brief.category) {
      score += 14;
    }

    const overlapCount = freelancer.skills.filter((s) =>
      briefSkills.has(s.toLowerCase())
    ).length;
    const skillRatio =
      briefSkills.size > 0 ? overlapCount / briefSkills.size : 0.5;
    score += Math.round(skillRatio * 12);

    const keywordBoost = freelancer.skills.some((s) =>
      descLower.includes(s.toLowerCase())
    )
      ? 2
      : 0;
    score += keywordBoost;

    const budgetDeltaRatio =
      Math.abs(freelancer.baseRateInr - brief.budget) / Math.max(brief.budget, 1);
    if (budgetDeltaRatio <= 0.2) score += 2;
    else if (budgetDeltaRatio > 0.5) score -= 3;

    const clampedScore = Math.max(76, Math.min(98, score));

    // Blend freelancer base rate with client budget
    const blended = Math.round((brief.budget * 0.65 + freelancer.baseRateInr * 0.35) / 500) * 500;
    const recommendedQuote = Math.max(8000, blended);

    const matchedSkills = freelancer.skills.filter((s) =>
      briefSkills.has(s.toLowerCase())
    );
    const primaryAssessment = freelancer.verifiedAssessments[0];

    const reason =
      matchedSkills.length > 0
        ? `Strong ${brief.category} alignment with verified ${primaryAssessment.skill} (${primaryAssessment.score}%) and direct experience in ${matchedSkills.slice(0, 3).join(', ')}.`
        : `High ${freelancer.completionRate}% milestone completion rate across ${freelancer.deliveredProjects} delivered projects with ${primaryAssessment.skill} (${primaryAssessment.score}%).`;

    return {
      freelancer,
      matchScore: clampedScore,
      recommendedQuote,
      reason,
    };
  });

  scored.sort((a, b) => b.matchScore - a.matchScore);

  return scored.slice(0, 3).map((item, idx) => ({
    ...item.freelancer,
    rank: (idx + 1) as 1 | 2 | 3,
    matchScore: item.matchScore,
    recommendedQuote: item.recommendedQuote,
    reason: item.reason,
  }));
}
