"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function MilestoneToast({ messages }: { messages: string[] }) {
  const [visible, setVisible] = useState<string[]>([]);

  useEffect(() => {
    if (messages.length === 0) return;
    setVisible(messages);
    const timer = setTimeout(() => setVisible([]), 5000);
    return () => clearTimeout(timer);
  }, [messages]);

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-2 max-w-sm">
      <AnimatePresence>
        {visible.map((msg, i) => (
          <motion.div
            key={msg + i}
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95 }}
            transition={{ delay: i * 0.15 }}
            className="bg-slate-800 border border-indigo-500/30 rounded-xl px-4 py-3 shadow-lg shadow-indigo-500/5"
          >
            <p className="text-xs font-medium text-indigo-300 mb-0.5">Insight learned</p>
            <p className="text-sm text-slate-200">{msg}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
