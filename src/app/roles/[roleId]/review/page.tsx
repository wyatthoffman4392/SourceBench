"use client";

import { useEffect, useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CandidateCard } from "@/components/candidate-card";
import { DecisionPanel } from "@/components/decision-panel";
import { AccuracyMeter } from "@/components/accuracy-meter";
import { StreakIndicator } from "@/components/streak-indicator";
import { MilestoneToast } from "@/components/milestone-toast";
import { useReviewSession } from "@/hooks/use-review-session";
import { useAccuracy } from "@/hooks/use-accuracy";
import { Outcome, ReasonTag } from "@/lib/types";
import Link from "next/link";

export default function ReviewPage({ params }: PageProps<"/roles/[roleId]/review">) {
  const { roleId } = use(params);
  const { candidate, remaining, done, loading, lastResult, loadNext, submitDecision } = useReviewSession(roleId);
  const accuracy = useAccuracy(roleId);
  const [milestones, setMilestones] = useState<string[]>([]);
  const [showPrediction, setShowPrediction] = useState(false);

  useEffect(() => {
    loadNext();
    accuracy.refresh();
  }, []);// eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (lastResult) {
      setShowPrediction(true);
      if (lastResult.milestones.length > 0) {
        setMilestones(lastResult.milestones);
      }
    }
  }, [lastResult]);

  async function handleDecision(
    outcome: Outcome,
    reasons: Array<{ tag: ReasonTag; sentiment: "positive" | "negative"; freeform?: string }>
  ) {
    if (!candidate) return;
    await submitDecision(candidate.id, outcome, reasons);
    await accuracy.refresh();
  }

  function handleNextCandidate() {
    setShowPrediction(false);
    loadNext();
  }

  if (done) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold text-white mb-2">All candidates reviewed</h2>
        <p className="text-sm text-slate-400 mb-6">
          {accuracy.total_decisions} decisions made · {Math.round(accuracy.accuracy * 100)}% accuracy
        </p>
        <Link
          href={`/roles/${roleId}`}
          className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          View dashboard
        </Link>
      </div>
    );
  }

  return (
    <div>
      <MilestoneToast messages={milestones} />

      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <Link href={`/roles/${roleId}`} className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
          ← Back
        </Link>
        <div className="flex items-center gap-4">
          <StreakIndicator streak={accuracy.streak} bestStreak={accuracy.best_streak} />
          <span className="text-xs text-slate-500 tabular-nums">
            {remaining + 1} remaining
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-6">
        <div className="space-y-4">
          {/* Candidate */}
          <AnimatePresence mode="wait">
            {candidate && !showPrediction && (
              <motion.div
                key={candidate.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <CandidateCard
                  name={candidate.name}
                  headline={candidate.headline}
                  location={candidate.location}
                  workHistory={candidate.work_history}
                  profile={candidate.profile_data}
                />
              </motion.div>
            )}

            {/* Prediction reveal */}
            {showPrediction && lastResult && (
              <motion.div
                key="prediction"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 text-2xl ${
                    lastResult.predictionCorrect
                      ? "bg-emerald-500/15 border border-emerald-500/30"
                      : "bg-red-500/15 border border-red-500/30"
                  }`}
                >
                  {lastResult.predictionCorrect ? "✓" : "✗"}
                </motion.div>

                <p className="text-sm text-slate-300 mb-1">
                  SourceBench predicted{" "}
                  <span className={lastResult.prediction === "advance" ? "text-emerald-400" : "text-red-400"}>
                    {lastResult.prediction}
                  </span>
                </p>
                <p className={`text-xs ${lastResult.predictionCorrect ? "text-emerald-400" : "text-red-400"}`}>
                  {lastResult.predictionCorrect ? "Correct!" : "Wrong — learning from this"}
                </p>

                {(lastResult.rulesLearned > 0 || lastResult.rulesReinforced > 0) && (
                  <p className="text-xs text-slate-500 mt-3">
                    {lastResult.rulesLearned > 0 && `${lastResult.rulesLearned} new rule${lastResult.rulesLearned > 1 ? "s" : ""}`}
                    {lastResult.rulesLearned > 0 && lastResult.rulesReinforced > 0 && " · "}
                    {lastResult.rulesReinforced > 0 && `${lastResult.rulesReinforced} reinforced`}
                  </p>
                )}

                <button
                  onClick={handleNextCandidate}
                  className="mt-6 px-6 py-2 rounded-xl text-sm font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/25 hover:bg-indigo-500/25 hover:border-indigo-500/40 transition-all"
                >
                  Next candidate
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Decision panel */}
          {candidate && !showPrediction && (
            <DecisionPanel onDecision={handleDecision} loading={loading} />
          )}
        </div>

        {/* Sidebar: accuracy meter */}
        <div className="hidden lg:block">
          <div className="sticky top-8 bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5">
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-4 text-center">Accuracy</h3>
            <AccuracyMeter accuracy={accuracy.accuracy} totalDecisions={accuracy.total_decisions} />
            <div className="mt-4 text-center">
              <span className="text-xs text-slate-500 tabular-nums">
                {accuracy.correct_predictions}/{accuracy.total_decisions} correct
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
