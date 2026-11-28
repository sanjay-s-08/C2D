import React from 'react';
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  X,
  ArrowRight,
  RotateCcw,
  Wallet,
} from 'lucide-react';
import { CuratedInvite, FreelancerProfile } from '../types';
import { formatINR } from '../data/mockMarketplace';

interface FreelancerHubViewProps {
  freelancers: FreelancerProfile[];
  selectedFreelancerId: string;
  onSelectFreelancer: (id: string) => void;
  invites: CuratedInvite[];
  onAcceptInvite: (invite: CuratedInvite) => void;
  onPassInvite: (inviteId: string) => void;
  onRestoreInvites: () => void;
  activeEscrowEarnings: number;
  releasedEarnings: number;
}

export const FreelancerHubView: React.FC<FreelancerHubViewProps> = ({
  freelancers,
  selectedFreelancerId,
  onSelectFreelancer,
  invites,
  onAcceptInvite,
  onPassInvite,
  onRestoreInvites,
  activeEscrowEarnings,
  releasedEarnings,
}) => {
  const activeProfile =
    freelancers.find((f) => f.id === selectedFreelancerId) ?? freelancers[0];

  const pendingInvites = invites.filter((inv) => inv.status === 'pending');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-8">
      {/* Page Header & Profile Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-emerald-700">Freelancer Hub</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-0.5">
            Verified Profile &amp; Curated Invites
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Zero cold pitching. Receive direct invites only when you rank in a brief’s Top 3.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 mr-1">Switch profile:</span>
          {freelancers.slice(0, 4).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onSelectFreelancer(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeProfile.id === f.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>

      {/* Freelancer Verified Profile Header Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Identity + Assessments */}
          <div className="lg:col-span-8 flex flex-col sm:flex-row items-start gap-5">
            {activeProfile.avatarUrl ? (
              <img
                src={activeProfile.avatarUrl}
                alt={activeProfile.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="w-20 h-20 rounded-xl bg-slate-900 text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
                {activeProfile.initials}
              </div>
            )}

            <div className="space-y-3 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {activeProfile.name}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  Verified Proof-of-Work
                </span>
              </div>

              <p className="text-sm font-medium text-slate-700">
                {activeProfile.role} · {activeProfile.city}
              </p>

              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {activeProfile.bio}
              </p>

              {/* Verified Skill Badges (Passed Micro-Assessments) */}
              <div className="pt-2 space-y-2">
                <p className="text-xs font-semibold text-slate-500">
                  Verified Skill Assessments
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {activeProfile.verifiedAssessments.map((assessment) => (
                    <div
                      key={assessment.skill}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs"
                    >
                      <Award className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span className="font-medium">{assessment.skill}:</span>
                      <span className="font-mono font-bold tabular-nums">
                        {assessment.score}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Performance & Escrow Metrics */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100">
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Active Escrow Locked</span>
                <Wallet className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
              </div>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                {formatINR(activeEscrowEarnings)}
              </p>
              <p className="mt-0.5 text-[11px] text-emerald-700 font-medium tabular-nums">
                {formatINR(releasedEarnings)} released to bank
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Completion Rate</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-emerald-700 tabular-nums">
                  {activeProfile.completionRate}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Delivered</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {activeProfile.deliveredProjects}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Match Invites List */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Curated Match Invites
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Showing only high-fit briefs where you ranked Top 3 — no crowded job feeds.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
            {pendingInvites.length} of 3 active invites
          </span>
        </div>

        {pendingInvites.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
            <div className="w-11 h-11 rounded-full bg-slate-100 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-slate-500" aria-hidden="true" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="font-display text-base font-semibold text-slate-900">
                All Curated Invites Reviewed
              </h3>
              <p className="text-sm text-slate-600">
                You’ve responded to your current Top-3 invites. Restore demo briefs to test
                accepting a curated match into the Milestone Workspace.
              </p>
            </div>
            <button
              type="button"
              onClick={onRestoreInvites}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restore Demo Invites</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {pendingInvites.map((invite) => (
              <article
                key={invite.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500 truncate">
                      {invite.companyName} · {invite.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-indigo-600 tabular-nums whitespace-nowrap shrink-0">
                      {invite.matchScore}% Fit
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                    {invite.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {invite.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 pt-1">
                    {invite.skills.map((skill, idx) => (
                      <React.Fragment key={skill}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                        )}
                        <span className="font-medium text-slate-800">{skill}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="text-slate-500">Escrow Budget</span>
                      <p className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                        {formatINR(invite.budget)}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500">Delivery Window</span>
                      <p className="font-medium text-slate-900 mt-0.5">{invite.timeline}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onAcceptInvite(invite)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Accept Match</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onPassInvite(invite.id)}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pass</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
