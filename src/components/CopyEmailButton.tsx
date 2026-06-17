"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";
import confetti from "canvas-confetti";

interface CopyEmailButtonProps {
  email?: string;
}

export default function CopyEmailButton({ email = "hello@engineer.dev" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      // Trigger premium pastel colored confetti
      confetti({
        particleCount: 70,
        spread: 50,
        origin: { y: 0.85 },
        colors: ["#38bdf8", "#0ea5e9", "#06b6d4", "#2dd4bf"], // Sky, Blue, Cyan, Teal
        disableForReducedMotion: true,
      });

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email: ", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="relative flex items-center justify-between gap-3 w-full rounded-xl border border-white/70 bg-white/45 px-4 py-3 text-sm text-slate-700 hover:text-slate-900 transition-all duration-300 hover:border-sky-300/40 hover:bg-sky-500/5 hover:shadow-sky-100/50 shadow-sm active:scale-[0.98] group"
    >
      <div className="flex flex-col items-start truncate mr-2">
        <span className="text-[10px] text-sky-600 uppercase tracking-widest font-semibold">Contact Email</span>
        <span className="truncate text-slate-900 font-semibold">{email}</span>
      </div>

      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 group-hover:bg-sky-500/20 group-hover:text-sky-600 transition-colors border border-slate-200/50">
        <AnimatePresence mode="wait" initial={false}>
          {!copied ? (
            <motion.div
              key="copy"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <Copy size={16} />
            </motion.div>
          ) : (
            <motion.div
              key="check"
              initial={{ scale: 0.6, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="text-emerald-400"
            >
              <Check size={16} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Copy notification popup */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: -4, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            className="absolute -top-12 right-0 rounded-lg bg-emerald-500/90 px-3 py-1.5 text-xs text-white shadow-lg backdrop-blur-sm border border-emerald-400/20 flex items-center gap-1.5 font-medium"
          >
            <Check size={12} />
            Copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
