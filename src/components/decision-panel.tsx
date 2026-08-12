"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { REASON_TAGS, ReasonTag, Outcome } from "@/lib/types";

type Step = "choose" | "reasons" | "confirm";

interface DecisionPanelProps {
  onDecision: (outcome: Outcome, reasons: Array<{ tag: ReasonTag; sentiment: "positive" | "negative"; freeform?: string }>) => void;
  loading?: boolean;
}

export function DecisionPanel({ onDecision, loading }: DecisionPanelProps) {
  const [step, setStep] = useState<Step>("choose");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [selectedTags, setSelectedTags] = useState<Set<ReasonTag>>(new Set());
  const [freeform, setFreeform] = useState("");

  const tags = outcome === "pass" ? REASON_TAGS.negative : REASON_TAGS.positive;
  const sentiment = outcome === "pass" ? "negative" : "positive";

  function handleOutcome(o: Outcome) {
    setOutcome(o);
    setSelectedTags(new Set());
    setFreeform("");
    setStep("reasons");
  }

  function toggleTag(tag: ReasonTag) {
    const next = new Set(selectedTags);
    if (next.has(tag)) next.delete(tag);
    else next.add(tag);
    setSelectedTags(next);
  }

  function handleConfirm() {
    if (!outcome || selectedTags.size === 0) return;
    const reasons = Array.from(selectedTags).map((tag) => ({
      tag,
      sentiment: sentiment as "positive" | "negative",
      ...(freeform.trim() ? { freeform: freeform.trim() } : {}),
    }));
    onDecision(outcome, reasons);
    // Reset
    setStep("choose");
    setOutcome(null);
    setSelectedTags(new Set());
    setFreeform("");
  }

  function handleBack() {
    if (step === "reasons") {
      setStep("choose");
      setOutcome(null);
    }
  }

  const formatTag = (tag: string) => tag.replace(/_/g, " ");

  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5">
      <AnimatePresence mode="wait">
        {step === "choose" && (
          <motion.div
            key="choose"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex gap-3"
          >
            <button
              onClick={() => handleOutcome("pass")}
              disabled={loading}
              className="flex-1 py-3.5 rounded-xl font-medium text-sm transition-all
                bg-red-500/10 text-red-400 border border-red-500/20
                hover:bg-red-500/20 hover:border-red-500/40
                disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Pass
            </button>
            <button
              onClick={() => handleOutcome("advance")}
              disabled={loading}
              className="flex-1 py-3.5 rounded-xl font-medium text-sm transition-all
                bg-emerald-500/10 text-emerald-400 border border-emerald-500/20
                hover:bg-emerald-500/20 hover:border-emerald-500/40
                disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Advance
            </button>
          </motion.div>
        )}

        {step === "reasons" && (
          <motion.div
            key="reasons"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-slate-300">
                Why {outcome}?
              </h3>
              <button onClick={handleBack} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                Back
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    selectedTags.has(tag)
                      ? outcome === "pass"
                        ? "bg-red-500/25 text-red-300 border border-red-500/40"
                        : "bg-emerald-500/25 text-emerald-300 border border-emerald-500/40"
                      : "bg-slate-700/50 text-slate-400 border border-transparent hover:border-slate-600"
                  }`}
                >
                  {formatTag(tag)}
                </button>
              ))}
            </div>

            <textarea
              value={freeform}
              onChange={(e) => setFreeform(e.target.value)}
              placeholder="Optional: add context..."
              rows={2}
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-300 placeholder:text-slate-600 resize-none focus:outline-none focus:border-slate-600 mb-3"
            />

            <button
              onClick={handleConfirm}
              disabled={selectedTags.size === 0 || loading}
              className="w-full py-2.5 rounded-xl font-medium text-sm transition-all
                bg-indigo-500/15 text-indigo-300 border border-indigo-500/25
                hover:bg-indigo-500/25 hover:border-indigo-500/40
                disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : `Confirm ${outcome}`}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
