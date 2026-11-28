import React from 'react';
import { ArrowRight, ShieldCheck, Lock, CheckCircle2, Sparkles } from 'lucide-react';
import { TabId, UserRole } from '../types';
import { DELIVERABLE_PREVIEW_IMAGE, formatINR } from '../data/mockMarketplace';

interface OverviewViewProps {
  onNavigate: (tab: TabId, switchRole?: UserRole) => void;
  escrowBalance: number;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  onNavigate,
  escrowBalance,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-14">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="text-xs font-medium text-indigo-600 tracking-wide">
            Concept to Delivery · India’s Curated Milestone Marketplace
          </div>

          <h1
            className="font-display font-bold text-slate-900 tracking-tight leading-[1.12] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.25rem)' }}
          >
            Go from Concept to Delivery in Minutes — Zero Proposal Spam.
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Stop sifting through 60 copy-pasted bids. C2D’s smart match engine pairs your brief
            with strictly the Top 3 skill-verified specialists, backed by watermarked milestone
            previews until you approve escrow release.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('client', 'client')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <span>Post a Project in Client Hub</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('freelancer', 'freelancer')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Freelancer Hub</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              Verified Proof-of-Work Profiles
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
              Protected Escrow Previews
            </span>
            <span aria-hidden="true">·</span>
            <span>Transparent ₹ INR Milestones</span>
          </div>
        </div>

        {/* Right Hero Focal Preview */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <p className="text-xs text-slate-500">Live Milestone Preview</p>
                <p className="text-sm font-semibold text-slate-900">
                  FinLedger SaaS Analytics Dashboard
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md whitespace-nowrap shrink-0">
                <Lock className="w-3 h-3" aria-hidden="true" />
                In Escrow
              </span>
            </div>

            {/* Compact Watermarked Preview Thumbnail */}
            <div className="relative rounded-lg border border-slate-200 overflow-hidden bg-slate-100 aspect-video">
              <img
                src={DELIVERABLE_PREVIEW_IMAGE}
                alt="Watermarked SaaS dashboard deliverable preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-900/20 c2d-watermark-grid flex items-center justify-center p-3">
                <div className="rotate-[-16deg] border border-white/60 bg-slate-900/75 px-3 py-1.5 rounded text-center backdrop-blur-[1px]">
                  <p className="font-mono text-[10px] sm:text-xs font-semibold tracking-wider text-white uppercase">
                    C2D PROTECTED PREVIEW — LOCKED IN ESCROW
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                <p className="text-xs text-slate-500">Top-3 Ranked Pool</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
                  97% · 94% · 91%
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                <p className="text-xs text-slate-500">Active Demo Escrow</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-emerald-700 tabular-nums">
                  {formatINR(escrowBalance)}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('workspace', 'client')}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
          >
            <span>Inspect Watermarked Escrow Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Platform Stats Strip */}
      <section
        aria-label="Platform guarantees"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
      >
        <div className="space-y-1 lg:pr-4 lg:border-r lg:border-slate-100">
          <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            3 Max
          </p>
          <p className="text-xs sm:text-sm text-slate-600">
            Curated Proposals per Project Brief
          </p>
        </div>

        <div className="space-y-1 lg:px-4 lg:border-r lg:border-slate-100">
          <p className="font-display text-2xl sm:text-3xl font-bold text-indigo-600 tabular-nums">
            0%
          </p>
          <p className="text-xs sm:text-sm text-slate-600">
            Bid Spam or Mass Copy-Paste Pitches
          </p>
        </div>

        <div className="space-y-1 lg:px-4 lg:border-r lg:border-slate-100">
          <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-600 tabular-nums">
            100%
          </p>
          <p className="text-xs sm:text-sm text-slate-600">
            Milestone Escrow &amp; Watermark Protected
          </p>
        </div>

        <div className="space-y-1 lg:pl-4">
          <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            &lt; 2 mins
          </p>
          <p className="text-xs sm:text-sm text-slate-600">
            Concept Brief to Ranked Shortlist
          </p>
        </div>
      </section>

      {/* 3-Step Workflow Cards */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
              How C2D Works
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Built to replace noisy bidding boards with verified execution and safe delivery.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('client', 'client')}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Try Smart Match Engine</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-indigo-600">01.</span>
                <Sparkles className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Post Your Concept
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Define your category, core skills, ₹ INR budget, and delivery window in a
                structured 60-second brief. No public job feed exposure.
              </p>
            </div>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              Private brief · Zero inbox noise
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-indigo-600">02.</span>
                <ShieldCheck className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Instant Top-3 Match
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our AI Match Engine scores verified proof-of-work assessments, stack overlap, and
                budget fit to present strictly the Top 3 ranked specialists.
              </p>
            </div>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              Tailored match score · Transparent ₹ quote
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-indigo-600">03.</span>
                <Lock className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Watermarked Preview &amp; Safe Release
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Review live deliverables inside a watermarked preview vault. Source files unlock
                instantly the moment you approve milestone escrow release.
              </p>
            </div>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              Protects client funds &amp; creator IP
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
