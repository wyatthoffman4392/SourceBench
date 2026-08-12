"use client";

import { WorkHistory, CandidateProfile, CompanyType } from "@/lib/types";

const COMPANY_TYPE_COLORS: Record<CompanyType, string> = {
  startup: "bg-violet-500/15 text-violet-300",
  mid_market: "bg-blue-500/15 text-blue-300",
  enterprise: "bg-slate-500/15 text-slate-300",
  FAANG: "bg-amber-500/15 text-amber-300",
  agency: "bg-teal-500/15 text-teal-300",
  consulting: "bg-cyan-500/15 text-cyan-300",
  nonprofit: "bg-emerald-500/15 text-emerald-300",
};

const TRAJECTORY_ICONS: Record<string, string> = {
  upward: "↑",
  lateral: "→",
  downward: "↓",
  mixed: "↕",
};

function formatTenure(months: number): string {
  if (months < 12) return `${months}mo`;
  const years = Math.floor(months / 12);
  const remaining = months % 12;
  return remaining > 0 ? `${years}y ${remaining}mo` : `${years}y`;
}

export function CandidateCard({
  name,
  headline,
  location,
  workHistory,
  profile,
}: {
  name: string;
  headline: string;
  location: string | null;
  workHistory: WorkHistory[];
  profile: CandidateProfile;
}) {
  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-white truncate">{name}</h2>
            <p className="text-sm text-slate-400 mt-0.5">{headline}</p>
            {location && <p className="text-xs text-slate-500 mt-1">{location}</p>}
          </div>
          <div className="flex items-center gap-1.5 shrink-0 text-sm font-medium" title="Career trajectory">
            <span className={profile.title_trajectory === "upward" ? "text-emerald-400" : profile.title_trajectory === "downward" ? "text-red-400" : "text-slate-400"}>
              {TRAJECTORY_ICONS[profile.title_trajectory]} {profile.title_trajectory}
            </span>
          </div>
        </div>

        {/* Signal chips */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          <span className="px-2 py-0.5 rounded-full text-xs bg-slate-700/50 text-slate-300">
            {profile.years_experience}y exp
          </span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-slate-700/50 text-slate-300">
            {profile.num_positions} roles
          </span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-slate-700/50 text-slate-300">
            avg {formatTenure(profile.avg_tenure)}
          </span>
          {profile.has_management_exp && (
            <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-500/15 text-indigo-300">
              mgmt exp
            </span>
          )}
          <span className="px-2 py-0.5 rounded-full text-xs bg-slate-700/50 text-slate-300">
            {profile.education_level}
          </span>
          {profile.company_types.map((ct) => (
            <span key={ct} className={`px-2 py-0.5 rounded-full text-xs ${COMPANY_TYPE_COLORS[ct]}`}>
              {ct}
            </span>
          ))}
        </div>
      </div>

      {/* Work history */}
      <div className="px-6 pb-6">
        <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Work History</h3>
        <div className="space-y-2">
          {workHistory.map((wh, i) => (
            <div key={i} className="flex items-center justify-between gap-3 text-sm">
              <div className="min-w-0">
                <span className="text-slate-200">{wh.title}</span>
                <span className="text-slate-500 mx-1.5">at</span>
                <span className="text-slate-300">{wh.company}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-xs ${COMPANY_TYPE_COLORS[wh.company_type]} px-1.5 py-0.5 rounded`}>
                  {wh.company_type}
                </span>
                <span className={`text-xs tabular-nums ${wh.duration_months < 12 ? "text-red-400" : "text-slate-400"}`}>
                  {formatTenure(wh.duration_months)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
