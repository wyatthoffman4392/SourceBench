import { CandidateProfile, Outcome } from "../types";
import { EffectiveRule } from "./fingerprint";

/**
 * Evaluate a candidate profile against a set of rules.
 * Returns a score and predicted outcome.
 */
export function scoreCandidate(
  profile: CandidateProfile,
  effectiveRules: EffectiveRule[]
): { score: number; prediction: Outcome; contributions: Array<{ ruleId: string; signal: string; contribution: number }> } {
  let totalScore = 0;
  const contributions: Array<{ ruleId: string; signal: string; contribution: number }> = [];

  for (const rule of effectiveRules) {
    const match = evaluateRule(rule, profile);
    if (match) {
      const contribution = rule.weight * rule.confidence;
      totalScore += contribution;
      contributions.push({ ruleId: rule.id, signal: rule.signal, contribution });
    }
  }

  // Normalize: if no rules yet, default to advance (no bias)
  const prediction: Outcome = effectiveRules.length === 0 ? "advance" : totalScore >= 0 ? "advance" : "pass";

  return { score: totalScore, prediction, contributions };
}

function evaluateRule(rule: EffectiveRule, profile: CandidateProfile): boolean {
  const value = JSON.parse(rule.value);
  const signal = getSignalValue(rule.signal, profile);

  if (signal === undefined) return false;

  switch (rule.operator) {
    case "lt":
      return typeof signal === "number" && signal < value;
    case "gt":
      return typeof signal === "number" && signal > value;
    case "eq":
      if (typeof signal === "boolean") return signal === value;
      return signal === value;
    case "in":
      if (Array.isArray(signal)) return signal.some((s) => (value as string[]).includes(s));
      return (value as string[]).includes(signal as string);
    case "not_in":
      if (Array.isArray(signal)) return !signal.some((s) => (value as string[]).includes(s));
      return !(value as string[]).includes(signal as string);
    case "contains":
      if (Array.isArray(signal)) return signal.includes(value);
      return false;
    case "between":
      return typeof signal === "number" && signal >= value[0] && signal <= value[1];
    default:
      return false;
  }
}

function getSignalValue(signal: string, profile: CandidateProfile): unknown {
  switch (signal) {
    case "years_experience": return profile.years_experience;
    case "shortest_tenure": return profile.shortest_tenure;
    case "longest_tenure": return profile.longest_tenure;
    case "avg_tenure": return profile.avg_tenure;
    case "num_positions": return profile.num_positions;
    case "company_types": return profile.company_types;
    case "industries": return profile.industries;
    case "has_management_exp": return profile.has_management_exp;
    case "title_trajectory": return profile.title_trajectory;
    case "education_level": return profile.education_level;
    case "skills": return profile.skills;
    default: return undefined;
  }
}
