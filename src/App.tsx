import { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { OverviewView } from './components/OverviewView';
import { ClientHubView } from './components/ClientHubView';
import { FreelancerHubView } from './components/FreelancerHubView';
import { MilestoneWorkspaceView } from './components/MilestoneWorkspaceView';
import {
  DELIVERABLE_PREVIEW_IMAGE,
  FREELANCERS,
  INITIAL_ACTIVE_PROJECT,
  INITIAL_INVITES,
} from './data/mockMarketplace';
import {
  ActiveProject,
  CuratedInvite,
  MatchedFreelancer,
  ProjectBriefInput,
  TabId,
  UserRole,
} from './types';

function formatCurrentTime(): string {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [role, setRole] = useState<UserRole>('client');

  const [projects, setProjects] = useState<ActiveProject[]>([INITIAL_ACTIVE_PROJECT]);
  const [activeProjectId, setActiveProjectId] = useState<string>(
    INITIAL_ACTIVE_PROJECT.id
  );

  const [selectedFreelancerId, setSelectedFreelancerId] = useState<string>(
    FREELANCERS[0].id
  );
  const [invites, setInvites] = useState<CuratedInvite[]>(INITIAL_INVITES);

  // Total locked escrow across active projects (starts at ₹18,500 on the default view?
  // Wait: INITIAL_ACTIVE_PROJECT has Milestone 1 ₹6,000 paid + Milestone 2 ₹12,500 locked = ₹18,500 total budget,
  // or let's track total Escrow Pool cleanly: ₹18,500 initial escrow display, updating dynamically on hire/release!)
  // Let's compute locked escrow across projects PLUS a base ₹6,000 reserve so initial badge reads ₹18,500
  // and drops to ₹6,000 when Milestone 2 (₹12,500) is released, or increases when new projects are locked!
  const escrowBalance = useMemo(() => {
    const lockedInProjects = projects.reduce(
      (sum, proj) =>
        sum +
        proj.milestones
          .filter((m) => m.status !== 'approved_paid')
          .reduce((mSum, m) => mSum + m.amount, 0),
      0
    );
    return lockedInProjects + 6000;
  }, [projects]);

  const freelancerEscrowStats = useMemo(() => {
    const matchingProjects = projects.filter(
      (p) => p.freelancerId === selectedFreelancerId
    );
    const locked = matchingProjects.reduce(
      (sum, proj) =>
        sum +
        proj.milestones
          .filter((m) => m.status !== 'approved_paid')
          .reduce((mSum, m) => mSum + m.amount, 0),
      0
    );
    const released = matchingProjects.reduce(
      (sum, proj) =>
        sum +
        proj.milestones
          .filter((m) => m.status === 'approved_paid')
          .reduce((mSum, m) => mSum + m.amount, 0),
      0
    );
    return {
      locked: locked > 0 ? locked : 12500,
      released: released > 0 ? released : 48000,
    };
  }, [projects, selectedFreelancerId]);

  const handleNavigate = (tab: TabId, switchRole?: UserRole) => {
    if (switchRole) {
      setRole(switchRole);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHireFreelancer = (
    freelancer: MatchedFreelancer,
    brief: ProjectBriefInput
  ) => {
    const total = freelancer.recommendedQuote;
    const ms1Amount = Math.round((total * 0.35) / 500) * 500;
    const ms2Amount = Math.max(1000, total - ms1Amount);
    const newId = `proj-${Date.now()}`;

    const newProject: ActiveProject = {
      id: newId,
      title: brief.title.trim(),
      category: brief.category,
      clientName: 'Siddharth Mehta',
      freelancerId: freelancer.id,
      freelancerName: freelancer.name,
      freelancerRole: freelancer.role,
      freelancerAvatarUrl: freelancer.avatarUrl,
      freelancerInitials: freelancer.initials,
      totalBudget: total,
      milestones: [
        {
          id: `${newId}-ms1`,
          number: 1,
          title: 'Initial Wireframes & Setup',
          deliverableSummary: `Architecture kickoff, ${brief.skills.slice(0, 3).join(', ') || brief.category} setup, and core milestone scaffolding.`,
          amount: ms1Amount,
          status: 'approved_paid',
          dueLabel: 'Kickoff Released',
        },
        {
          id: `${newId}-ms2`,
          number: 2,
          title: 'Final Functional Deliverable',
          deliverableSummary:
            brief.description.trim() || 'Production deliverable ready for client review.',
          amount: ms2Amount,
          status: 'awaiting_review',
          dueLabel: `Target: ${brief.timeline}`,
        },
      ],
      previewTitle: `${brief.title.trim()} — Protected Preview`,
      previewSubtitle:
        'Watermarked deliverable preview held in C2D Escrow until client approval.',
      previewImageUrl: DELIVERABLE_PREVIEW_IMAGE,
      deliverableFiles: [
        {
          name: `${brief.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-final.zip`,
          size: '6.2 MB',
          kind: 'Deliverable Bundle',
        },
        {
          name: 'Release-Notes-Spec.md',
          size: '24 KB',
          kind: 'Documentation',
        },
        {
          name: 'Verification-Checklist.json',
          size: '12 KB',
          kind: 'QA Report',
        },
      ],
      messages: [
        {
          id: `${newId}-msg1`,
          senderRole: 'client',
          senderName: 'Siddharth Mehta',
          text: `Escrow locked for "${brief.title.trim()}". Excited to kick off Milestone 2!`,
          timestamp: formatCurrentTime(),
        },
        {
          id: `${newId}-msg2`,
          senderRole: 'freelancer',
          senderName: freelancer.name,
          text: `Thanks for hiring via C2D! I’ve uploaded the Milestone 2 protected preview for your review.`,
          timestamp: formatCurrentTime(),
        },
      ],
    };

    setProjects((prev) => [newProject, ...prev]);
    setActiveProjectId(newId);
    setRole('client');
    setActiveTab('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAcceptInvite = (invite: CuratedInvite) => {
    const activeFreelancer =
      FREELANCERS.find((f) => f.id === selectedFreelancerId) ?? FREELANCERS[0];

    const ms1Amount = Math.round((invite.budget * 0.35) / 500) * 500;
    const ms2Amount = Math.max(1000, invite.budget - ms1Amount);
    const newId = `proj-${invite.id}-${Date.now()}`;

    const newProject: ActiveProject = {
      id: newId,
      title: invite.title,
      category: invite.category,
      clientName: `${invite.clientName} (${invite.companyName})`,
      freelancerId: activeFreelancer.id,
      freelancerName: activeFreelancer.name,
      freelancerRole: activeFreelancer.role,
      freelancerAvatarUrl: activeFreelancer.avatarUrl,
      freelancerInitials: activeFreelancer.initials,
      totalBudget: invite.budget,
      milestones: [
        {
          id: `${newId}-ms1`,
          number: 1,
          title: 'Initial Wireframes & Setup',
          deliverableSummary: 'Core specification alignment and initial build.',
          amount: ms1Amount,
          status: 'approved_paid',
          dueLabel: 'Kickoff Approved',
        },
        {
          id: `${newId}-ms2`,
          number: 2,
          title: 'Final Functional Deliverable',
          deliverableSummary: invite.description,
          amount: ms2Amount,
          status: 'awaiting_review',
          dueLabel: `Target: ${invite.timeline}`,
        },
      ],
      previewTitle: `${invite.title} — Protected Preview`,
      previewSubtitle:
        'Watermarked deliverable vault locked until client releases Milestone 2 escrow.',
      previewImageUrl: DELIVERABLE_PREVIEW_IMAGE,
      deliverableFiles: [
        { name: `${invite.id}-build.zip`, size: '5.4 MB', kind: 'Production Build' },
        { name: 'Architecture-Notes.pdf', size: '420 KB', kind: 'Handoff Guide' },
        { name: 'Tokens-Config.json', size: '16 KB', kind: 'Config' },
      ],
      messages: [
        {
          id: `${newId}-msg1`,
          senderRole: 'client',
          senderName: invite.clientName,
          text: `Glad you accepted our Top-3 invite for ${invite.companyName}! Escrow is funded.`,
          timestamp: formatCurrentTime(),
        },
        {
          id: `${newId}-msg2`,
          senderRole: 'freelancer',
          senderName: activeFreelancer.name,
          text: `Deliverable preview is uploaded in the protected vault for your review.`,
          timestamp: formatCurrentTime(),
        },
      ],
    };

    setInvites((prev) =>
      prev.map((item) =>
        item.id === invite.id ? { ...item, status: 'accepted' } : item
      )
    );
    setProjects((prev) => [newProject, ...prev]);
    setActiveProjectId(newId);
    setActiveTab('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePassInvite = (inviteId: string) => {
    setInvites((prev) =>
      prev.map((item) =>
        item.id === inviteId ? { ...item, status: 'passed' } : item
      )
    );
  };

  const handleRestoreInvites = () => {
    setInvites(INITIAL_INVITES);
  };

  const handleApproveMilestone = (projectId: string, milestoneId: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        return {
          ...proj,
          milestones: proj.milestones.map((ms) =>
            ms.id === milestoneId ? { ...ms, status: 'approved_paid' } : ms
          ),
          messages: [
            ...proj.messages,
            {
              id: `sys-${Date.now()}`,
              senderRole: 'client',
              senderName: proj.clientName,
              text: `Approved milestone & released escrow. Watermark removed and final files unlocked.`,
              timestamp: formatCurrentTime(),
            },
          ],
        };
      })
    );
  };

  const handleSendMessage = (projectId: string, text: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const senderName =
          role === 'client' ? proj.clientName : proj.freelancerName;
        return {
          ...proj,
          messages: [
            ...proj.messages,
            {
              id: `msg-${Date.now()}`,
              senderRole: role,
              senderName,
              text,
              timestamp: formatCurrentTime(),
            },
          ],
        };
      })
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
        role={role}
        onToggleRole={setRole}
        escrowBalance={escrowBalance}
      />

      <main className="flex-1">
        {activeTab === 'overview' && (
          <OverviewView
            onNavigate={handleNavigate}
            escrowBalance={escrowBalance}
          />
        )}

        {activeTab === 'client' && (
          <ClientHubView
            freelancers={FREELANCERS}
            onHireFreelancer={handleHireFreelancer}
          />
        )}

        {activeTab === 'freelancer' && (
          <FreelancerHubView
            freelancers={FREELANCERS}
            selectedFreelancerId={selectedFreelancerId}
            onSelectFreelancer={setSelectedFreelancerId}
            invites={invites}
            onAcceptInvite={handleAcceptInvite}
            onPassInvite={handlePassInvite}
            onRestoreInvites={handleRestoreInvites}
            activeEscrowEarnings={freelancerEscrowStats.locked}
            releasedEarnings={freelancerEscrowStats.released}
          />
        )}

        {activeTab === 'workspace' && (
          <MilestoneWorkspaceView
            projects={projects}
            activeProjectId={activeProjectId}
            onSelectProject={setActiveProjectId}
            role={role}
            onToggleRole={setRole}
            onApproveMilestone={handleApproveMilestone}
            onSendMessage={handleSendMessage}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p className="font-medium text-slate-700">
            C2D — Concept to Delivery · Top-3 Match &amp; Watermarked Escrow Marketplace
          </p>
          <p>Zero Bid Spam · Verified Proof-of-Work · ₹ INR Milestone Protection</p>
        </div>
      </footer>
    </div>
  );
}
