import { NextResponse } from "next/server";
import { v4 as uuid } from "uuid";
import { db } from "@/lib/db";
import { scoreCandidate } from "@/lib/engine/scorer";
import { getEffectiveRules } from "@/lib/engine/fingerprint";
import { learnFromDecision, decayWrongPredictions } from "@/lib/engine/rule-learner";
import { CandidateProfile, Outcome, ReasonTag } from "@/lib/types";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ roleId: string }> }
) {
  const { roleId } = await params;
  const body = await request.json();
  const { candidateId, outcome, reasons } = body as {
    candidateId: string;
    outcome: Outcome;
    reasons: Array<{ tag: ReasonTag; sentiment: "positive" | "negative"; freeform?: string }>;
  };

  if (!candidateId || !outcome || !reasons?.length) {
    return NextResponse.json({ error: "candidateId, outcome, and reasons are required" }, { status: 400 });
  }

  // Get role info
  const { data: role } = await db.from("roles").select("*").eq("id", roleId).maybeSingle();
  if (!role) return NextResponse.json({ error: "Role not found" }, { status: 404 });

  // Get candidate profile
  const { data: candidate } = await db.from("candidates").select("*").eq("id", candidateId).maybeSingle();
  if (!candidate) return NextResponse.json({ error: "Candidate not found" }, { status: 404 });

  const profile: CandidateProfile = JSON.parse(candidate.profile_data);
  const companyId = role.company_id;
  const fingerprintId = role.fingerprint_id!;

  // Score candidate with current rules to get prediction
  const effectiveRules = await getEffectiveRules(roleId, companyId);
  const { prediction, contributions } = scoreCandidate(profile, effectiveRules);

  const predictionCorrect = prediction === outcome;
  const now = new Date().toISOString();
  const decisionId = uuid();

  // Record decision
  await db.from("decisions").insert({
    id: decisionId,
    role_id: roleId,
    candidate_id: candidateId,
    outcome,
    model_prediction: prediction,
    prediction_correct: predictionCorrect,
    created_at: now,
  });

  // Record reasons
  const reasonRows = reasons.map((reason) => ({
    id: uuid(),
    decision_id: decisionId,
    tag: reason.tag,
    freeform: reason.freeform || null,
    sentiment: reason.sentiment,
  }));
  await db.from("decision_reasons").insert(reasonRows);

  // Mark candidate as reviewed
  await db
    .from("role_candidates")
    .update({ reviewed: true })
    .eq("role_id", roleId)
    .eq("candidate_id", candidateId);

  // Learn from decision
  const learnResult = await learnFromDecision(
    fingerprintId,
    reasons.map((r) => ({ tag: r.tag as ReasonTag, sentiment: r.sentiment })),
    profile,
    outcome
  );

  // Decay confidence on contributing rules if prediction was wrong
  if (!predictionCorrect && contributions.length > 0) {
    await decayWrongPredictions(fingerprintId, contributions.map((c) => c.ruleId));
  }

  // Update accuracy
  const { data: acc } = await db.from("role_accuracy").select("*").eq("role_id", roleId).maybeSingle();
  if (acc) {
    const newTotal = acc.total_decisions + 1;
    const newCorrect = acc.correct_predictions + (predictionCorrect ? 1 : 0);
    const newStreak = predictionCorrect ? acc.streak + 1 : 0;
    const newBestStreak = Math.max(acc.best_streak, newStreak);
    const newAccuracy = newCorrect / newTotal;

    // Milestone detection
    const milestones = [0.5, 0.75, 0.9, 0.95];
    let newMilestone = acc.last_milestone;
    for (const m of milestones) {
      if (newAccuracy >= m && (acc.last_milestone === null || parseFloat(acc.last_milestone) < m)) {
        newMilestone = m.toString();
      }
    }

    await db.from("role_accuracy").update({
      total_decisions: newTotal,
      correct_predictions: newCorrect,
      accuracy: newAccuracy,
      streak: newStreak,
      best_streak: newBestStreak,
      last_milestone: newMilestone,
      updated_at: now,
    }).eq("id", acc.id);
  }

  return NextResponse.json({
    decisionId,
    prediction,
    predictionCorrect,
    rulesLearned: learnResult.created.length,
    rulesReinforced: learnResult.reinforced.length,
    milestones: learnResult.milestones,
  });
}
