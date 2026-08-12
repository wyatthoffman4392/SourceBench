import { v4 as uuid } from "uuid";
import { CANDIDATE_TEMPLATES } from "./fixtures";
import { CandidateTemplate } from "../types";

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function randomizeTenure(months: number): number {
  // +/- 20% randomization
  const variance = Math.floor(months * 0.2);
  return Math.max(1, months + Math.floor(Math.random() * variance * 2) - variance);
}

function randomizeTemplate(template: CandidateTemplate): CandidateTemplate {
  const workHistory = template.work_history.map((wh) => ({
    ...wh,
    duration_months: randomizeTenure(wh.duration_months),
  }));

  const tenures = workHistory.map((w) => w.duration_months);
  const totalMonths = tenures.reduce((a, b) => a + b, 0);

  return {
    ...template,
    work_history: workHistory,
    profile: {
      ...template.profile,
      years_experience: Math.round(totalMonths / 12),
      shortest_tenure: Math.min(...tenures),
      longest_tenure: Math.max(...tenures),
      avg_tenure: Math.round(tenures.reduce((a, b) => a + b, 0) / tenures.length),
    },
  };
}

export function generateCandidatesForRole(count: number = 15): Array<{
  id: string;
  template: CandidateTemplate;
}> {
  const selected = shuffleArray(CANDIDATE_TEMPLATES).slice(0, Math.min(count, CANDIDATE_TEMPLATES.length));

  return selected.map((template) => ({
    id: uuid(),
    template: randomizeTemplate(template),
  }));
}
