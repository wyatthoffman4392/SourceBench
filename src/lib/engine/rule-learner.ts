import { v4 as uuid } from "uuid";
import { db } from "../db";
import { CandidateProfile, Outcome, ReasonTag } from "../types";

/**
 * Maps reason tags to the signals and rule parameters they imply.
 */
const TAG_TO_RULE_MAP: Record<string, { signal: string; operator: string; valueFn: (profile: CandidateProfile) => string }> = {
  // Negative tags
  short_tenure: { signal: "shortest_tenure", operator: "lt", valueFn: (p) => JSON.stringify(Math.max(12, p.shortest_tenure + 3)) },
  too_many_jobs: { signal: "num_positions", operator: "gt", valueFn: (p) => JSON.stringify(Math.max(3, p.num_positions - 1)) },
  wrong_industry: { signal: "industries", operator: "not_in", valueFn: (p) => JSON.stringify(p.industries) },
  overqualified: { signal: "years_experience", operator: "gt", valueFn: (p) => JSON.stringify(Math.max(10, p.years_experience - 2)) },
  underqualified: { signal: "years_experience", operator: "lt", valueFn: (p) => JSON.stringify(Math.max(2, p.years_experience + 1)) },
  no_management_exp: { signal: "has_management_exp", operator: "eq", valueFn: () => JSON.stringify(false) },
  wrong_company_type: { signal: "company_types", operator: "not_in", valueFn: (p) => JSON.stringify(p.company_types) },
  weak_trajectory: { signal: "title_trajectory", operator: "in", valueFn: () => JSON.stringify(["downward", "lateral"]) },

  // Positive tags
  strong_trajectory: { signal: "title_trajectory", operator: "eq", valueFn: () => JSON.stringify("upward") },
  relevant_industry: { signal: "industries", operator: "in", valueFn: (p) => JSON.stringify(p.industries) },
  right_experience_level: { signal: "years_experience", operator: "between", valueFn: (p) => JSON.stringify([Math.max(1, p.years_experience - 2), p.years_experience + 2]) },
  management_exp: { signal: "has_management_exp", operator: "eq", valueFn: () => JSON.stringify(true) },
  strong_tenure: { signal: "avg_tenure", operator: "gt", valueFn: (p) => JSON.stringify(Math.max(18, p.avg_tenure - 3)) },
  right_company_type: { signal: "company_types", operator: "in", valueFn: (p) => JSON.stringify(p.company_types) },
  impressive_companies: { signal: "company_types", operator: "in", valueFn: () => JSON.stringify(["FAANG", "mid_market"]) },
  career_growth: { signal: "title_trajectory", operator: "eq", valueFn: () => JSON.stringify("upward") },
  strong_skills: { signal: "skills", operator: "in", valueFn: (p) => JSON.stringify(p.skills.slice(0, 3)) },
};

interface LearnResult {
  reinforced: string[];   // rule IDs that were reinforced
  created: string[];      // rule IDs that were newly created
  milestones: string[];   // insight messages for rules crossing confidence 0.7
}

/**
 * Learn from a decision: reinforce or create rules based on reason tags.
 */
export async function learnFromDecision(
  fingerprintId: string,
  tags: Array<{ tag: ReasonTag; sentiment: "positive" | "negative" }>,
  profile: CandidateProfile,
  outcome: Outcome
): Promise<LearnResult> {
  const result: LearnResult = { reinforced: [], created: [], milestones: [] };
  const now = new Date().toISOString();

  for (const { tag, sentiment } of tags) {
    const mapping = TAG_TO_RULE_MAP[tag];
    if (!mapping) continue;

    const { signal, operator, valueFn } = mapping;
    const value = valueFn(profile);

    // Check if a rule with this signal+operator already exists on this fingerprint
    const { data: existing } = await db
      .from("rules")
      .select("*")
      .eq("fingerprint_id", fingerprintId)
      .eq("signal", signal)
      .eq("operator", operator);

    if (existing && existing.length > 0) {
      // Reinforce: bump confidence by 0.1, adjust weight toward the decision direction
      const rule = existing[0];
      const oldConfidence = rule.confidence;
      const newConfidence = Math.min(1.0, rule.confidence + 0.1);
      const weightDirection = sentiment === "negative" ? -1 : 1;
      const newWeight = clamp(rule.weight + weightDirection * 0.05, -1, 1);

      await db.from("rules").update({
        confidence: newConfidence,
        weight: newWeight,
        value, // update value to latest decision context
        last_updated: now,
        source: newConfidence >= 0.5 ? "confirmed" : rule.source,
      }).eq("id", rule.id);

      result.reinforced.push(rule.id);

      // Check milestone
      if (oldConfidence < 0.7 && newConfidence >= 0.7) {
        result.milestones.push(generateMilestoneInsight(signal, operator, value, sentiment));
      }
    } else {
      // Create new rule
      const id = uuid();
      const weight = sentiment === "negative" ? -0.3 : 0.3;

      await db.from("rules").insert({
        id,
        fingerprint_id: fingerprintId,
        signal,
        operator,
        value,
        weight,
        confidence: 0.2, // start low
        source: "inferred",
        learned_at: now,
        last_updated: now,
      });

      result.created.push(id);
    }
  }

  return result;
}

/**
 * Apply confidence decay to rules that predicted wrong.
 * Called when a prediction was incorrect.
 */
export async function decayWrongPredictions(
  fingerprintId: string,
  contributingRuleIds: string[]
): Promise<void> {
  for (const ruleId of contributingRuleIds) {
    const { data: rule } = await db
      .from("rules")
      .select("confidence")
      .eq("id", ruleId)
      .maybeSingle();

    if (rule) {
      const newConfidence = Math.max(0, rule.confidence - 0.05);
      await db.from("rules").update({
        confidence: newConfidence,
        last_updated: new Date().toISOString(),
      }).eq("id", ruleId);
    }
  }
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function generateMilestoneInsight(signal: string, operator: string, value: string, sentiment: string): string {
  const parsed = JSON.parse(value);
  const action = sentiment === "negative" ? "pass on" : "advance";

  const signalLabels: Record<string, string> = {
    shortest_tenure: "short tenures",
    avg_tenure: "average tenure",
    num_positions: "number of positions",
    years_experience: "years of experience",
    company_types: "company types",
    industries: "industries",
    has_management_exp: "management experience",
    title_trajectory: "career trajectory",
    education_level: "education level",
    skills: "skills",
  };

  const label = signalLabels[signal] || signal;

  switch (signal) {
    case "shortest_tenure":
      return `SourceBench learned you ${action} candidates with tenures under ${parsed} months`;
    case "num_positions":
      return `SourceBench learned you ${action} candidates with more than ${parsed} positions`;
    case "years_experience":
      if (operator === "between") return `SourceBench learned you prefer candidates with ${parsed[0]}-${parsed[1]} years of experience`;
      if (operator === "gt") return `SourceBench learned you ${action} candidates with over ${parsed} years of experience`;
      return `SourceBench learned you ${action} candidates with under ${parsed} years of experience`;
    case "company_types":
      return `SourceBench learned you ${action} candidates from ${Array.isArray(parsed) ? parsed.join(", ") : parsed} companies`;
    case "title_trajectory":
      return `SourceBench learned you ${action} candidates with ${parsed} career trajectories`;
    case "has_management_exp":
      return parsed
        ? `SourceBench learned you prefer candidates with management experience`
        : `SourceBench learned you ${action} candidates without management experience`;
    default:
      return `SourceBench learned a pattern about ${label}`;
  }
}
