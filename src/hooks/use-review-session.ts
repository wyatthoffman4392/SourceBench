"use client";

import { useState, useCallback } from "react";
import { CandidateProfile, WorkHistory, Outcome, ReasonTag } from "@/lib/types";

interface CandidateData {
  id: string;
  name: string;
  headline: string;
  location: string | null;
  current_company: string | null;
  current_title: string | null;
  profile_data: CandidateProfile;
  work_history: WorkHistory[];
}

interface DecisionResult {
  prediction: Outcome;
  predictionCorrect: boolean;
  rulesLearned: number;
  rulesReinforced: number;
  milestones: string[];
}

export function useReviewSession(roleId: string) {
  const [candidate, setCandidate] = useState<CandidateData | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lastResult, setLastResult] = useState<DecisionResult | null>(null);

  const loadNext = useCallback(async () => {
    setLoading(true);
    setLastResult(null);
    const res = await fetch(`/api/roles/${roleId}/candidates?next=true`);
    const data = await res.json();
    if (data.done) {
      setDone(true);
      setCandidate(null);
    } else {
      setCandidate(data.candidate);
      setRemaining(data.remaining);
      setDone(false);
    }
    setLoading(false);
  }, [roleId]);

  const submitDecision = useCallback(async (
    candidateId: string,
    outcome: Outcome,
    reasons: Array<{ tag: ReasonTag; sentiment: "positive" | "negative"; freeform?: string }>
  ) => {
    setLoading(true);
    const res = await fetch(`/api/roles/${roleId}/decisions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ candidateId, outcome, reasons }),
    });
    const result = await res.json();
    setLastResult(result);
    setLoading(false);
    return result as DecisionResult;
  }, [roleId]);

  return { candidate, remaining, done, loading, lastResult, loadNext, submitDecision };
}
