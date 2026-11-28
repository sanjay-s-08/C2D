import React, { useState, useRef, useEffect } from 'react';
import {
  CheckCircle2,
  Lock,
  Unlock,
  Download,
  Send,
  ShieldCheck,
  FileCode2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { ActiveProject, UserRole } from '../types';
import { formatINR } from '../data/mockMarketplace';

interface MilestoneWorkspaceViewProps {
  projects: ActiveProject[];
  activeProjectId: string;
  onSelectProject: (projectId: string) => void;
  role: UserRole;
  onToggleRole: (role: UserRole) => void;
  onApproveMilestone: (projectId: string, milestoneId: string) => void;
  onSendMessage: (projectId: string, text: string) => void;
}

export const MilestoneWorkspaceView: React.FC<MilestoneWorkspaceViewProps> = ({
  projects,
  activeProjectId,
  onSelectProject,
  role,
  onToggleRole,
  onApproveMilestone,
  onSendMessage,
}) => {
  const project =
    projects.find((p) => p.id === activeProjectId) ?? projects[0];

  const [messageInput, setMessageInput] = useState('');
  const [releaseBanner, setReleaseBanner] = useState<string | null>(null);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setReleaseBanner(null);
    setDownloadToast(null);
  }, [activeProjectId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [project.messages.length]);

  const paidAmount = project.milestones
    .filter((m) => m.status === 'approved_paid')
    .reduce((sum, m) => sum + m.amount, 0);

  const lockedAmount = project.milestones
    .filter((m) => m.status !== 'approved_paid')
    .reduce((sum, m) => sum + m.amount, 0);

  const reviewMilestone =
    project.milestones.find((m) => m.status === 'awaiting_review') ??
    project.milestones[project.milestones.length - 1];

  const isDeliverableUnlocked = reviewMilestone.status === 'approved_paid';

  const handleApproveClick = () => {
    if (isDeliverableUnlocked) return;
    onApproveMilestone(project.id, reviewMilestone.id);
    setReleaseBanner(
      `Escrow Released: ${formatINR(reviewMilestone.amount)} transferred to ${project.freelancerName}. All final deliverable files are now unlocked.`
    );
  };

  const handleDownloadFiles = () => {
    const manifest = {
      project: project.title,
      client: project.clientName,
      freelancer: project.freelancerName,
      milestoneApproved: reviewMilestone.title,
      releasedAmountINR: reviewMilestone.amount,
      unlockedAt: new Date().toISOString(),
      files: project.deliverableFiles,
    };
    const blob = new Blob([JSON.stringify(manifest, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.id}-unlocked-deliverables.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadToast(
      `Downloaded ${project.deliverableFiles[0]?.name ?? 'final deliverable package'} (${project.deliverableFiles.length} verified files).`
    );
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = messageInput.trim();
    if (!trimmed) return;
    onSendMessage(project.id, trimmed);
    setMessageInput('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-6">
      {/* Workspace Project Header */}
      <header className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-indigo-600">Milestone Workspace</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              {projects.length > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <select
                    aria-label="Switch active project"
                    value={project.id}
                    onChange={(e) => onSelectProject(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded px-2 py-0.5 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </>
              )}
            </div>

            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 pt-0.5">
              <span>
                Client: <strong className="font-semibold text-slate-900">{project.clientName}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                {project.freelancerAvatarUrl ? (
                  <img
                    src={project.freelancerAvatarUrl}
                    alt={project.freelancerName}
                    referrerPolicy="no-referrer"
                    className="w-5 h-5 rounded-full object-cover border border-slate-200"
                  />
                ) : (
                  <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-semibold inline-flex items-center justify-center">
                    {project.freelancerInitials}
                  </span>
                )}
                <span>
                  Freelancer:{' '}
                  <strong className="font-semibold text-slate-900">
                    {project.freelancerName}
                  </strong>
                </span>
              </span>
            </div>
          </div>

          {/* Financial Escrow Counters */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
            <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
              <p className="text-[11px] text-slate-500">Contract Total</p>
              <p className="font-mono text-sm sm:text-base font-bold text-slate-900 tabular-nums mt-0.5">
                {formatINR(project.totalBudget)}
              </p>
            </div>
            <div className="px-3.5 py-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80">
              <p className="text-[11px] text-amber-800">Locked in Escrow</p>
              <p className="font-mono text-sm sm:text-base font-bold text-amber-900 tabular-nums mt-0.5">
                {formatINR(lockedAmount)}
              </p>
            </div>
            <div className="px-3.5 py-2.5 rounded-lg bg-emerald-50/80 border border-emerald-200/80">
              <p className="text-[11px] text-emerald-800">Released &amp; Paid</p>
              <p className="font-mono text-sm sm:text-base font-bold text-emerald-700 tabular-nums mt-0.5">
                {formatINR(paidAmount)}
              </p>
            </div>
          </div>
        </div>

        {/* Confirmation Notification Banner on Release */}
        {releaseBanner && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span className="font-medium">{releaseBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setReleaseBanner(null)}
              className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {downloadToast && (
          <div
            role="status"
            className="flex items-center gap-2.5 p-3 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-medium"
          >
            <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
            <span>{downloadToast}</span>
          </div>
        )}
      </header>

      {/* Main Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Milestone Tracker + Protected Preview Box */}
        <div className="lg:col-span-7 space-y-6">
          {/* Interactive Milestone Tracker */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Milestone Escrow Tracker
              </h2>
              <span className="text-xs text-slate-500 tabular-nums">
                {project.milestones.filter((m) => m.status === 'approved_paid').length} of{' '}
                {project.milestones.length} released
              </span>
            </div>

            <div className="space-y-3">
              {project.milestones.map((ms) => {
                const isPaid = ms.status === 'approved_paid';
                return (
                  <div
                    key={ms.id}
                    className={`p-4 rounded-xl border transition-colors ${
                      isPaid
                        ? 'bg-emerald-50/35 border-emerald-200/80'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                            isPaid
                              ? 'bg-emerald-600 text-white'
                              : 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                          }`}
                        >
                          {isPaid ? (
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-slate-500">
                              Milestone {ms.number}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <h3 className="text-sm font-semibold text-slate-900">
                              {ms.title}
                            </h3>
                          </div>
                          <p className="text-xs text-slate-600">{ms.deliverableSummary}</p>
                        </div>
                      </div>

                      <div className="sm:text-right flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pl-9 sm:pl-0">
                        <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                          {formatINR(ms.amount)}
                        </span>
                        {isPaid ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                            {ms.number === 2 ? 'Unlocked & Paid' : 'Approved & Paid'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                            <Lock className="w-3 h-3 text-amber-600" aria-hidden="true" />
                            Awaiting Client Review
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Signature Feature: Watermarked Protected Preview Box */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    {project.previewTitle}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{project.previewSubtitle}</p>
              </div>

              {isDeliverableUnlocked ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                  <Unlock className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Unlocked &amp; Paid
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
                  <Lock className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                  Download Locked
                </span>
              )}
            </div>

            {/* Deliverable Preview Canvas + Dissolvable Watermark */}
            <div className="relative rounded-xl border border-slate-200 overflow-hidden bg-slate-50 aspect-video select-none">
              <img
                src={project.previewImageUrl}
                alt={project.previewTitle}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-all duration-500 ${
                  isDeliverableUnlocked ? 'blur-0 scale-100' : 'blur-[0.5px]'
                }`}
              />

              {/* Diagonal Semi-Transparent Escrow Watermark Overlay */}
              <div
                aria-hidden={isDeliverableUnlocked}
                className={`absolute inset-0 c2d-watermark-grid bg-slate-900/25 flex flex-col items-center justify-center gap-6 p-6 transition-all duration-500 ${
                  isDeliverableUnlocked
                    ? 'opacity-0 pointer-events-none scale-105'
                    : 'opacity-100'
                }`}
              >
                <div className="rotate-[-14deg] space-y-5 text-center">
                  <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.18em] text-white/90 bg-slate-900/75 px-4 py-2 rounded border border-white/40 uppercase shadow-sm">
                    C2D PROTECTED PREVIEW — LOCKED IN ESCROW
                  </p>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-white/80 bg-slate-900/60 px-3 py-1 rounded border border-white/25 uppercase inline-block">
                    WATERMARK REMOVES AUTOMATICALLY ON APPROVAL
                  </p>
                </div>
              </div>
            </div>

            {/* Deliverable File Manifest */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.deliverableFiles.map((file) => (
                <div
                  key={file.name}
                  className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileCode2
                      className={`w-4 h-4 shrink-0 ${
                        isDeliverableUnlocked ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-900 truncate">{file.name}</p>
                      <p className="text-[11px] text-slate-500 tabular-nums">
                        {file.kind} · {file.size}
                      </p>
                    </div>
                  </div>
                  {!isDeliverableUnlocked && (
                    <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {!isDeliverableUnlocked ? (
                <>
                  <div className="text-xs text-slate-600 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>
                      {role === 'client'
                        ? 'Approve Deliverable 2 to dissolve watermark & release escrow.'
                        : 'Viewing as Freelancer — awaiting client sign-off to unlock.'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    {role === 'freelancer' && (
                      <button
                        type="button"
                        onClick={() => onToggleRole('client')}
                        className="px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Switch to Client to Approve
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleApproveClick}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer shadow-xs"
                    >
                      <Unlock className="w-4 h-4" aria-hidden="true" />
                      <span className="tabular-nums">
                        Approve Milestone &amp; Release {formatINR(reviewMilestone.amount)}
                      </span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-xs font-medium text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>
                      Milestone approved and watermark dissolved. Production files unlocked.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadFiles}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Final Files</span>
                  </button>
                </>
              )}
            </div>
          </section>
        </div>

        {/* Right 5 Cols: Real-Time Project Chat Panel */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl flex flex-col h-[620px]">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                Project Chat
              </h2>
              <p className="text-xs text-slate-500">
                Sending as{' '}
                <span className="font-semibold text-slate-800">
                  {role === 'client' ? project.clientName : project.freelancerName}
                </span>{' '}
                ({role === 'client' ? 'Client' : 'Freelancer'})
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleRole(role === 'client' ? 'freelancer' : 'client')}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-700 whitespace-nowrap cursor-pointer"
            >
              Switch Sender
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {project.messages.map((msg) => {
              const isSelf = msg.senderRole === role;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1 px-1">
                    <span className="font-medium text-slate-700">{msg.senderName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{msg.timestamp}</span>
                  </div>
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                      isSelf
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-900 border border-slate-200/70'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={handleChatSubmit}
            className="p-4 border-t border-slate-100 bg-slate-50/50 rounded-b-xl flex items-center gap-2.5"
          >
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={`Message as ${
                role === 'client' ? project.clientName : project.freelancerName
              }...`}
              aria-label="Write a project message"
              className="flex-1 px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
            <button
              type="submit"
              disabled={!messageInput.trim()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send</span>
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
};
