"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { AccuracyMeter } from "@/components/accuracy-meter";
import { StreakIndicator } from "@/components/streak-indicator";
import { RuleList } from "@/components/rule-list";

interface RoleData {
  id: string;
  title: string;
  description: string | null;
  status: string;
}

interface AccuracyData {
  total_decisions: number;
  correct_predictions: number;
  accuracy: number;
  streak: number;
  best_streak: number;
}

interface LearnedRule {
  id: string;
  signal: string;
  operator: string;
  value: unknown;
  weight: number;
  confidence: number;
  source: string;
}

export default function RoleDashboard({ params }: PageProps<"/roles/[roleId]">) {
  const { roleId } = use(params);
  const [role, setRole] = useState<RoleData | null>(null);
  const [accuracy, setAccuracy] = useState<AccuracyData | null>(null);
  const [learnedRules, setLearnedRules] = useState<LearnedRule[]>([]);

  useEffect(() => {
    fetch("/api/roles").then((r) => r.json()).then((roles) => {
      const found = roles.find((r: RoleData) => r.id === roleId);
      if (found) setRole(found);
    });
    fetch(`/api/roles/${roleId}/accuracy`).then((r) => r.ok ? r.json() : null).then((d) => d && setAccuracy(d));
    fetch(`/api/roles/${roleId}/fingerprint`).then((r) => r.json()).then((d) => setLearnedRules(d.rules || []));
  }, [roleId]);

  if (!role) return <div className="text-sm text-slate-500">Loading...</div>;

  return (
    <div>
      <div className="flex items-start justify-between gap-6 mb-8">
        <div>
          <h1 className="text-xl font-bold text-white">{role.title}</h1>
          {role.description && <p className="text-sm text-slate-400 mt-1 max-w-md">{role.description}</p>}
        </div>
        <Link
          href={`/roles/${roleId}/review`}
          className="shrink-0 px-4 py-2 rounded-xl text-sm font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/25 hover:bg-indigo-500/25 hover:border-indigo-500/40 transition-all"
        >
          Review candidates
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Accuracy */}
        <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 flex flex-col items-center">
          <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">Accuracy</h3>
          <AccuracyMeter
            accuracy={accuracy?.accuracy ?? 0}
            totalDecisions={accuracy?.total_decisions ?? 0}
          />
        </div>

        {/* Stats */}
        <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6">
          <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Decisions</span>
              <span className="text-slate-200 tabular-nums">{accuracy?.total_decisions ?? 0}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Correct predictions</span>
              <span className="text-slate-200 tabular-nums">{accuracy?.correct_predictions ?? 0}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Best streak</span>
              <span className="text-slate-200 tabular-nums">{accuracy?.best_streak ?? 0}</span>
            </div>
          </div>
          {accuracy && accuracy.streak >= 2 && (
            <div className="mt-4 flex justify-center">
              <StreakIndicator streak={accuracy.streak} bestStreak={accuracy.best_streak} />
            </div>
          )}
        </div>

        {/* Rules summary */}
        <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6">
          <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4">Learning</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Rules learned</span>
              <span className="text-slate-200 tabular-nums">{learnedRules.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">High confidence</span>
              <span className="text-slate-200 tabular-nums">{learnedRules.filter((r) => r.confidence >= 0.7).length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Confirmed</span>
              <span className="text-slate-200 tabular-nums">{learnedRules.filter((r) => r.source === "confirmed").length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Learned rules */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-4">Learned Rules</h2>
        <RuleList rules={learnedRules} />
      </div>
    </div>
  );
}
