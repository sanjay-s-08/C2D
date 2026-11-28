export type TabId = 'overview' | 'client' | 'freelancer' | 'workspace';

export type UserRole = 'client' | 'freelancer';

export type ProjectCategory =
  | 'Web Development'
  | 'UI/UX Design'
  | 'Video Editing'
  | 'AI & Data';

export interface VerifiedAssessment {
  skill: string;
  score: number;
}

export interface FreelancerProfile {
  id: string;
  name: string;
  initials: string;
  avatarUrl?: string;
  role: string;
  city: string;
  category: ProjectCategory;
  skills: string[];
  baseRateInr: number;
  completionRate: number;
  deliveredProjects: number;
  responseTime: string;
  verifiedAssessments: VerifiedAssessment[];
  proofOfWorkSummary: string;
  bio: string;
}

export interface ProjectBriefInput {
  title: string;
  description: string;
  category: ProjectCategory;
  skills: string[];
  budget: number;
  timeline: string;
}

export interface MatchedFreelancer extends FreelancerProfile {
  rank: 1 | 2 | 3;
  matchScore: number;
  recommendedQuote: number;
  reason: string;
}

export interface CuratedInvite {
  id: string;
  clientName: string;
  companyName: string;
  title: string;
  category: ProjectCategory;
  description: string;
  skills: string[];
  budget: number;
  timeline: string;
  matchScore: number;
  status: 'pending' | 'accepted' | 'passed';
}

export type MilestoneStatus = 'approved_paid' | 'awaiting_review' | 'in_progress';

export interface MilestoneItem {
  id: string;
  number: number;
  title: string;
  deliverableSummary: string;
  amount: number;
  status: MilestoneStatus;
  dueLabel: string;
}

export interface DeliverableFile {
  name: string;
  size: string;
  kind: string;
}

export interface ChatMessage {
  id: string;
  senderRole: UserRole;
  senderName: string;
  text: string;
  timestamp: string;
}

export interface ActiveProject {
  id: string;
  title: string;
  category: ProjectCategory;
  clientName: string;
  freelancerId: string;
  freelancerName: string;
  freelancerRole: string;
  freelancerAvatarUrl?: string;
  freelancerInitials: string;
  totalBudget: number;
  milestones: MilestoneItem[];
  previewTitle: string;
  previewSubtitle: string;
  previewImageUrl: string;
  deliverableFiles: DeliverableFile[];
  messages: ChatMessage[];
}
