import React from 'react';
import { ShieldCheck, User, Briefcase } from 'lucide-react';
import { TabId, UserRole } from '../types';
import { formatINR } from '../data/mockMarketplace';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  role: UserRole;
  onToggleRole: (role: UserRole) => void;
  escrowBalance: number;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'client', label: 'Client Hub (Post & Match)' },
  { id: 'freelancer', label: 'Freelancer Hub' },
  { id: 'workspace', label: 'Milestone Workspace' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  role,
  onToggleRole,
  escrowBalance,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-16">
          {/* Brand Zone */}
          <button
            type="button"
            onClick={() => onSelectTab('overview')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md py-1"
            aria-label="C2D Concept to Delivery Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="28" height="28" rx="6" fill="#0F172A" />
              <path
                d="M8.5 14C8.5 10.9624 10.9624 8.5 14 8.5H19.5V11.5H14C12.6193 11.5 11.5 12.6193 11.5 14C11.5 15.3807 12.6193 16.5 14 16.5H19.5V19.5H14C10.9624 19.5 8.5 17.0376 8.5 14Z"
                fill="#FFFFFF"
              />
              <rect x="16.5" y="12.5" width="3.5" height="3" rx="0.75" fill="#4F46E5" />
            </svg>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              C2D
            </span>
          </button>

          {/* Center Navigation Tabs (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 h-full"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative h-full inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isActive
                      ? 'text-indigo-600'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Role Switcher + Escrow Balance */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Workspace role switcher"
              className="hidden sm:flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg"
            >
              <button
                type="button"
                onClick={() => onToggleRole('client')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                  role === 'client'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                <span>Viewing as: Client</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleRole('freelancer')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                  role === 'freelancer'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span>Freelancer</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelectTab('workspace')}
              title="View active Escrow Workspace"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100/70 transition-colors whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium">Escrow:</span>
              <span className="font-mono text-xs font-semibold tabular-nums">
                {formatINR(escrowBalance)}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Secondary Navigation */}
        <div className="lg:hidden flex items-center gap-2 pb-2.5 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onToggleRole(role === 'client' ? 'freelancer' : 'client')}
            className="sm:hidden px-3 py-1.5 rounded-md text-xs font-medium bg-slate-900 text-white whitespace-nowrap shrink-0"
          >
            Role: {role === 'client' ? 'Client' : 'Freelancer'}
          </button>
        </div>
      </div>
    </header>
  );
};
