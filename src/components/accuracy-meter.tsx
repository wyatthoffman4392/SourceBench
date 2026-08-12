"use client";

import { motion, AnimatePresence } from "framer-motion";

function getColor(accuracy: number): string {
  if (accuracy >= 0.95) return "#FFD700"; // gold
  if (accuracy >= 0.75) return "#22c55e"; // green
  if (accuracy >= 0.5) return "#eab308";  // yellow
  return "#ef4444";                        // red
}

function getLabel(accuracy: number): string {
  if (accuracy >= 0.95) return "Mastered";
  if (accuracy >= 0.9) return "Dialed In";
  if (accuracy >= 0.75) return "Getting Sharp";
  if (accuracy >= 0.5) return "Learning";
  return "Warming Up";
}

export function AccuracyMeter({ accuracy, totalDecisions }: { accuracy: number; totalDecisions: number }) {
  const pct = Math.round(accuracy * 100);
  const color = getColor(accuracy);
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (accuracy * circumference);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-32 h-32">
        <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="#1e293b" strokeWidth="8" />
          <motion.circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={pct}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-2xl font-bold"
              style={{ color }}
            >
              {totalDecisions === 0 ? "—" : `${pct}%`}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <span className="text-xs text-slate-400 font-medium">
        {totalDecisions === 0 ? "No decisions yet" : getLabel(accuracy)}
      </span>
    </div>
  );
}
