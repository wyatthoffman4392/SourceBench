"use client";

import { useState, useCallback } from "react";

interface AccuracyData {
  total_decisions: number;
  correct_predictions: number;
  accuracy: number;
  streak: number;
  best_streak: number;
  last_milestone: string | null;
}

export function useAccuracy(roleId: string) {
  const [data, setData] = useState<AccuracyData>({
    total_decisions: 0, correct_predictions: 0, accuracy: 0,
    streak: 0, best_streak: 0, last_milestone: null,
  });

  const refresh = useCallback(async () => {
    const res = await fetch(`/api/roles/${roleId}/accuracy`);
    if (res.ok) setData(await res.json());
  }, [roleId]);

  return { ...data, refresh };
}
