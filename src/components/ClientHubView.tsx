import React, { useState } from 'react';
import {
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  SlidersHorizontal,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  FreelancerProfile,
  MatchedFreelancer,
  ProjectBriefInput,
  ProjectCategory,
} from '../types';
import {
  AVAILABLE_SKILLS,
  BRIEF_PRESETS,
  CATEGORIES,
  TIMELINE_OPTIONS,
  computeLocalTop3Matches,
  formatINR,
} from '../data/mockMarketplace';

interface ClientHubViewProps {
  freelancers: FreelancerProfile[];
  onHireFreelancer: (freelancer: MatchedFreelancer, brief: ProjectBriefInput) => void;
}

const SCAN_STEPS = [
  'Parsing project scope & technical stack requirements...',
  'Auditing verified proof-of-work assessment scores...',
  'Ranking Top 3 specialists by domain fit & ₹ INR alignment...',
];

export const ClientHubView: React.FC<ClientHubViewProps> = ({
  freelancers,
  onHireFreelancer,
}) => {
  const [brief, setBrief] = useState<ProjectBriefInput>(BRIEF_PRESETS[0].brief);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const [matches, setMatches] = useState<MatchedFreelancer[] | null>(null);
  const [matchEngineLabel, setMatchEngineLabel] = useState<'ai' | 'local'>('ai');
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const toggleSkill = (skill: string) => {
    setBrief((prev) => {
      const exists = prev.skills.includes(skill);
      return {
        ...prev,
        skills: exists
          ? prev.skills.filter((s) => s !== skill)
          : [...prev.skills, skill],
      };
    });
  };

  const applyPreset = (presetBrief: ProjectBriefInput) => {
    setBrief(presetBrief);
    setValidationError(null);
  };

  const handleFindMatches = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brief.title.trim()) {
      setValidationError('Please enter a project title before scanning for matches.');
      return;
    }

    setValidationError(null);
    setFallbackNotice(null);
    setIsScanning(true);
    setScanStepIndex(0);

    const stepTimer1 = window.setTimeout(() => setScanStepIndex(1), 450);
    const stepTimer2 = window.setTimeout(() => setScanStepIndex(2), 900);

    const minDelayPromise = new Promise((resolve) => setTimeout(resolve, 1300));

    try {
      const apiPromise = fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...brief,
          freelancers: freelancers.map((f) => ({
            id: f.id,
            name: f.name,
            role: f.role,
            city: f.city,
            category: f.category,
            skills: f.skills,
            baseRateInr: f.baseRateInr,
            completionRate: f.completionRate,
            verifiedAssessments: f.verifiedAssessments,
            bio: f.bio,
          })),
        }),
      });

      const [res] = await Promise.all([apiPromise, minDelayPromise]);
      const data = (await res.json()) as {
        engine?: string;
        matches?: {
          id: string;
          matchScore: number;
          recommendedQuote: number;
          reason: string;
        }[];
        error?: string;
      };

      if (!res.ok || !data.matches || data.matches.length === 0) {
        throw new Error(data.error || 'AI match endpoint unavailable');
      }

      const ranked: MatchedFreelancer[] = [];
      data.matches.slice(0, 3).forEach((m, index) => {
        const profile = freelancers.find((f) => f.id === m.id);
        if (profile) {
          ranked.push({
            ...profile,
            rank: (index + 1) as 1 | 2 | 3,
            matchScore: m.matchScore,
            recommendedQuote: m.recommendedQuote,
            reason: m.reason,
          });
        }
      });

      if (ranked.length < 3) {
        throw new Error('Incomplete match list returned');
      }

      setMatches(ranked);
      setMatchEngineLabel('ai');
    } catch (err) {
      await minDelayPromise;
      const localTop3 = computeLocalTop3Matches(brief, freelancers);
      setMatches(localTop3);
      setMatchEngineLabel('local');
      const reasonText =
        err instanceof Error ? err.message : 'Server AI endpoint unavailable';
      setFallbackNotice(
        `Matched via local skill-scoring engine (${reasonText}). Top 3 verified specialists ranked below.`
      );
    } finally {
      window.clearTimeout(stepTimer1);
      window.clearTimeout(stepTimer2);
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-indigo-600">Client Hub</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-0.5">
            Post a Project &amp; Top-3 Match Engine
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Submit your brief once. Receive strictly the Top 3 verified Indian specialists—never 50+ spam bids.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 mr-1">Quick presets:</span>
          {BRIEF_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.brief)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                brief.title === preset.brief.title
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Panel: Create Project Brief */}
        <form
          onSubmit={handleFindMatches}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Create Project Brief
            </h2>
            <span className="text-xs text-slate-500">Max 3 proposals</span>
          </div>

          {validationError && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Project Title */}
          <div className="space-y-1.5">
            <label htmlFor="project-title" className="block text-xs font-semibold text-slate-700">
              Project Title
            </label>
            <input
              id="project-title"
              type="text"
              value={brief.title}
              onChange={(e) => setBrief({ ...brief, title: e.target.value })}
              placeholder="e.g., B2B SaaS Billing Portal in React"
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
            />
          </div>

          {/* Category + Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="project-category" className="block text-xs font-semibold text-slate-700">
                Category
              </label>
              <select
                id="project-category"
                value={brief.category}
                onChange={(e) =>
                  setBrief({ ...brief, category: e.target.value as ProjectCategory })
                }
                className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="project-timeline" className="block text-xs font-semibold text-slate-700">
                Timeline
              </label>
              <select
                id="project-timeline"
                value={brief.timeline}
                onChange={(e) => setBrief({ ...brief, timeline: e.target.value })}
                className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive Skill Tags */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">Required Skills</span>
              <span className="text-xs text-slate-500 tabular-nums">
                {brief.skills.length} selected
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_SKILLS.map((skill) => {
                const selected = brief.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    aria-pressed={selected}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget Slider + INR Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="budget-range" className="text-xs font-semibold text-slate-700">
                Target Milestone Budget (₹ INR)
              </label>
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {formatINR(brief.budget)}
              </span>
            </div>
            <input
              id="budget-range"
              type="range"
              min={10000}
              max={100000}
              step={1000}
              value={Math.min(100000, Math.max(10000, brief.budget))}
              onChange={(e) => setBrief({ ...brief, budget: Number(e.target.value) })}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] text-slate-400 tabular-nums">₹10,000</span>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-500">Exact ₹</span>
                <input
                  type="number"
                  min={5000}
                  max={500000}
                  step={500}
                  aria-label="Exact budget in INR"
                  value={brief.budget}
                  onChange={(e) =>
                    setBrief({ ...brief, budget: Math.max(5000, Number(e.target.value) || 5000) })
                  }
                  className="w-28 px-2.5 py-1 text-right font-mono text-xs text-slate-900 border border-slate-200 rounded-md tabular-nums focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
              <span className="text-[11px] text-slate-400 tabular-nums">₹1,00,000+</span>
            </div>
          </div>

          {/* Scope Description */}
          <div className="space-y-1.5">
            <label htmlFor="project-desc" className="block text-xs font-semibold text-slate-700">
              Scope &amp; Deliverables
            </label>
            <textarea
              id="project-desc"
              rows={3}
              value={brief.description}
              onChange={(e) => setBrief({ ...brief, description: e.target.value })}
              placeholder="Describe what a finished milestone looks like..."
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isScanning}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {isScanning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Scanning Verified Talent...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Find Top 3 Matches</span>
              </>
            )}
          </button>
        </form>

        {/* Right Panel: Scanning State or Top 3 Results */}
        <div className="lg:col-span-7 space-y-4">
          {isScanning && (
            <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                    <SlidersHorizontal className="w-5 h-5 text-indigo-600 animate-pulse" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      C2D Smart Match Engine Running
                    </h3>
                    <p className="text-xs text-slate-500">
                      Filtering {freelancers.length} verified profiles down to strictly Top 3
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-indigo-600 font-semibold tabular-nums">
                  {Math.min(98, (scanStepIndex + 1) * 32)}%
                </span>
              </div>

              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 transition-all duration-500 ease-out"
                  style={{ width: `${(scanStepIndex + 1) * 33}%` }}
                />
              </div>

              <div className="space-y-2.5">
                {SCAN_STEPS.map((step, idx) => {
                  const active = idx === scanStepIndex;
                  const done = idx < scanStepIndex;
                  return (
                    <div
                      key={step}
                      className={`flex items-center gap-2.5 text-xs ${
                        done
                          ? 'text-emerald-700 font-medium'
                          : active
                          ? 'text-slate-900 font-medium'
                          : 'text-slate-400'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      ) : active ? (
                        <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0" aria-hidden="true" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-slate-200 shrink-0" />
                      )}
                      <span>{step}</span>
                    </div>
                  );
                })}
              </div>

              {/* Skeleton preview rows */}
              <div className="space-y-3 pt-2">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-24 rounded-lg border border-slate-100 bg-slate-50/70 animate-pulse"
                  />
                ))}
              </div>
            </div>
          )}

          {!isScanning && !matches && (
            <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-indigo-600">
                  Ready to Match
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Your Top 3 Shortlist Appears Here
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                  Review or customize the brief on the left, then click{' '}
                  <strong className="font-semibold text-slate-900">Find Top 3 Matches</strong>.
                  Gemini scores our verified Indian specialist pool and surfaces only the #1, #2, and #3
                  best-fit candidates with custom ₹ quotes.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <p className="text-xs font-medium text-slate-500">
                  Active Verified Pool ({freelancers.length} Proof-of-Work Specialists)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {freelancers.slice(0, 4).map((f) => (
                    <div
                      key={f.id}
                      className="flex items-center gap-3 p-3 rounded-lg border border-slate-200/80 bg-slate-50/50"
                    >
                      {f.avatarUrl ? (
                        <img
                          src={f.avatarUrl}
                          alt={f.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-slate-900 text-white text-xs font-semibold flex items-center justify-center shrink-0">
                          {f.initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">{f.name}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {f.category} · {f.city}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!isScanning && matches && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Top 3 Verified Matches for “{brief.title}”
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {matchEngineLabel === 'ai'
                      ? 'Ranked by C2D Smart Match Engine (Gemini) · Strictly 3 candidates'
                      : 'Ranked by C2D Local Skill Engine · Strictly 3 candidates'}
                  </p>
                </div>
                <span className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  Escrow-ready quotes
                </span>
              </div>

              {fallbackNotice && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{fallbackNotice}</span>
                </div>
              )}

              <div className="space-y-4">
                {matches.map((match) => (
                  <article
                    key={match.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 transition-colors hover:border-slate-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      {/* Identity & Proof */}
                      <div className="flex items-start gap-4 min-w-0">
                        <div className="relative shrink-0">
                          {match.avatarUrl ? (
                            <img
                              src={match.avatarUrl}
                              alt={match.name}
                              referrerPolicy="no-referrer"
                              className="w-14 h-14 rounded-xl object-cover border border-slate-200"
                            />
                          ) : (
                            <div className="w-14 h-14 rounded-xl bg-slate-900 text-white font-display font-bold text-base flex items-center justify-center">
                              {match.initials}
                            </div>
                          )}
                          <span className="absolute -top-2 -left-2 w-6 h-6 rounded-md bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center shadow-xs">
                            #{match.rank}
                          </span>
                        </div>

                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-base font-bold text-slate-900">
                              {match.name}
                            </h3>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                              Verified Proof-of-Work
                            </span>
                          </div>

                          <p className="text-sm text-slate-700 font-medium">{match.role}</p>

                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span>{match.city}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{match.completionRate}% Completion</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {match.verifiedAssessments[0].skill}: {match.verifiedAssessments[0].score}%
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Match Score & Quote */}
                      <div className="sm:text-right flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                        <span className="font-mono text-sm font-bold text-indigo-600 tabular-nums">
                          {match.matchScore}% Match
                        </span>
                        <div>
                          <p className="text-[11px] text-slate-500">Custom Milestone Quote</p>
                          <p className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                            {formatINR(match.recommendedQuote)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Tailored AI Match Reason */}
                    <p className="mt-4 text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-100 rounded-lg px-3.5 py-2.5">
                      {match.reason}
                    </p>

                    {/* Footer: Clean Unboxed Skills + Hire CTA */}
                    <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        <span className="font-medium text-slate-500">Stack:</span>
                        {match.skills.map((skill, idx) => (
                          <React.Fragment key={skill}>
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-slate-300">
                                ·
                              </span>
                            )}
                            <span
                              className={
                                brief.skills.includes(skill)
                                  ? 'font-semibold text-slate-900'
                                  : 'text-slate-600'
                              }
                            >
                              {skill}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onHireFreelancer(match, brief)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Hire &amp; Lock Escrow</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
