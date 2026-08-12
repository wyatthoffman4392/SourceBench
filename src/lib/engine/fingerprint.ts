import { db } from "../db";

export interface EffectiveRule {
  id: string;
  signal: string;
  operator: string;
  value: string; // JSON-encoded
  weight: number;
  confidence: number;
  source: string;
}

/**
 * Get the effective rules for a role by layering:
 * 1. Company-level fingerprint rules (baseline)
 * 2. Role-level fingerprint rules (override/extend)
 * Role rules with the same signal+operator override company rules.
 */
export async function getEffectiveRules(roleId: string, companyId: string): Promise<EffectiveRule[]> {
  // Get company fingerprint
  const { data: companyFp } = await db
    .from("fingerprints")
    .select("id")
    .eq("scope", "company")
    .eq("owner_id", companyId)
    .maybeSingle();

  // Get role fingerprint
  const { data: roleFp } = await db
    .from("fingerprints")
    .select("id")
    .eq("scope", "role")
    .eq("owner_id", roleId)
    .maybeSingle();

  const ruleMap = new Map<string, EffectiveRule>();

  // Layer 1: Company rules
  if (companyFp) {
    const { data: companyRules } = await db
      .from("rules")
      .select("*")
      .eq("fingerprint_id", companyFp.id)
      .gte("confidence", 0.1);

    for (const r of companyRules ?? []) {
      const key = `${r.signal}:${r.operator}`;
      ruleMap.set(key, r);
    }
  }

  // Layer 2: Role rules override
  if (roleFp) {
    const { data: roleRules } = await db
      .from("rules")
      .select("*")
      .eq("fingerprint_id", roleFp.id)
      .gte("confidence", 0.1);

    for (const r of roleRules ?? []) {
      const key = `${r.signal}:${r.operator}`;
      ruleMap.set(key, r);
    }
  }

  return Array.from(ruleMap.values());
}
