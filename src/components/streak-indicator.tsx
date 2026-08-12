"use client";

import { motion } from "framer-motion";

export function StreakIndicator({ streak, bestStreak }: { streak: number; bestStreak: number }) {
  if (streak < 2) return null;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/25"
    >
      <motion.span
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="text-sm"
      >
        🔥
      </motion.span>
      <span className="text-xs font-semibold text-orange-300 tabular-nums">{streak}</span>
      {streak >= bestStreak && streak >= 5 && (
        <span className="text-[10px] text-orange-400/70 font-medium">BEST</span>
      )}
    </motion.div>
  );
}
