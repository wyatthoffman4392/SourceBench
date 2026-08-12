export type Outcome = "pass" | "advance";
export type Sentiment = "positive" | "negative";
export type RuleSource = "seeded" | "inferred" | "confirmed";
export type RuleOperator = "lt" | "gt" | "eq" | "in" | "not_in" | "contains" | "between";
export type TitleTrajectory = "upward" | "lateral" | "downward" | "mixed";
export type CompanyType = "startup" | "mid_market" | "enterprise" | "FAANG" | "agency" | "consulting" | "nonprofit";
export type Industry = "fintech" | "healthtech" | "SaaS" | "gaming" | "ecommerce" | "edtech" | "cybersecurity" | "AI" | "devtools" | "social" | "media" | "logistics" | "real_estate" | "crypto";

export interface CandidateProfile {
  years_experience: number;
  shortest_tenure: number; // months
  longest_tenure: number;
  avg_tenure: number;
  num_positions: number;
  company_types: CompanyType[];
  industries: Industry[];
  has_management_exp: boolean;
  title_trajectory: TitleTrajectory;
  education_level: "none" | "bachelors" | "masters" | "phd";
  skills: string[];
}

export interface WorkHistory {
  company: string;
  title: string;
  duration_months: number;
  company_type: CompanyType;
  industry: Industry;
}

export interface CandidateTemplate {
  name: string;
  headline: string;
  location: string;
  current_company: string;
  current_title: string;
  work_history: WorkHistory[];
  profile: CandidateProfile;
}

export const REASON_TAGS = {
  negative: [
    "short_tenure",
    "too_many_jobs",
    "wrong_industry",
    "overqualified",
    "underqualified",
    "no_management_exp",
    "wrong_company_type",
    "weak_trajectory",
    "location_mismatch",
    "missing_skills",
  ],
  positive: [
    "strong_trajectory",
    "relevant_industry",
    "right_experience_level",
    "culture_fit",
    "management_exp",
    "strong_tenure",
    "right_company_type",
    "impressive_companies",
    "career_growth",
    "strong_skills",
  ],
} as const;

export type ReasonTag = typeof REASON_TAGS.negative[number] | typeof REASON_TAGS.positive[number];
