"use client";

interface LearnedRule {
  id: string;
  signal: string;
  operator: string;
  value: unknown;
  weight: number;
  confidence: number;
  source: string;
}

const SIGNAL_LABELS: Record<string, string> = {
  shortest_tenure: "Shortest tenure",
  avg_tenure: "Average tenure",
  longest_tenure: "Longest tenure",
  num_positions: "Number of positions",
  years_experience: "Years of experience",
  company_types: "Company types",
  industries: "Industries",
  has_management_exp: "Management experience",
  title_trajectory: "Career trajectory",
  education_level: "Education level",
  skills: "Skills",
};

function formatValue(value: unknown, operator: string): string {
  if (Array.isArray(value)) {
    if (operator === "between") return `${value[0]}–${value[1]}`;
    return value.join(", ");
  }
  if (typeof value === "boolean") return value ? "yes" : "no";
  return String(value);
}

function formatOperator(op: string): string {
  const map: Record<string, string> = { lt: "<", gt: ">", eq: "=", in: "in", not_in: "not in", contains: "has", between: "between" };
  return map[op] || op;
}

export function RuleList({ rules }: { rules: LearnedRule[] }) {
  if (rules.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500 text-sm">
        No rules learned yet. Start reviewing candidates.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {rules.map((rule) => (
        <div
          key={rule.id}
          className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-800/40 border border-slate-700/40 rounded-xl"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${rule.weight > 0 ? "bg-emerald-400" : "bg-red-400"}`} />
              <span className="text-sm text-slate-200 truncate">
                {SIGNAL_LABELS[rule.signal] || rule.signal}{" "}
                <span className="text-slate-500">{formatOperator(rule.operator)}</span>{" "}
                <span className="text-slate-300">{formatValue(rule.value, rule.operator)}</span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-16 h-1.5 rounded-full bg-slate-700 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${rule.confidence >= 0.7 ? "bg-emerald-400" : rule.confidence >= 0.4 ? "bg-amber-400" : "bg-slate-500"}`}
                style={{ width: `${rule.confidence * 100}%` }}
              />
            </div>
            <span className="text-[11px] text-slate-500 tabular-nums w-8 text-right">
              {Math.round(rule.confidence * 100)}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
