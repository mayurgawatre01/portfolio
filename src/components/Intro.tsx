"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroProps {
  onComplete: () => void;
}

export default function Intro({ onComplete }: IntroProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),   // Show phase 1
      setTimeout(() => setPhase(2), 2200),  // Show phase 2
      setTimeout(() => setPhase(3), 3900),  // Show phase 3
      setTimeout(() => {
        onComplete();
      }, 5800), // Transition to main
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  // Keyboard escape shortcut to skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onComplete();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onComplete]);

  const phrases = [
    "",
    "Most people learn.",
    "I build.",
    "From idea → deployed products."
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center font-sans text-white select-none">
      <AnimatePresence mode="wait">
        {phase > 0 && phase < 4 && (
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-center px-6"
          >
            <h1 className={`text-3xl md:text-5xl font-bold tracking-tight leading-normal ${
              phase === 2 
                ? "bg-gradient-to-r from-violet-400 via-purple-500 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(139,92,246,0.2)]" 
                : "text-zinc-200"
            }`}>
              {phrases[phase]}
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip option */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        whileHover={{ opacity: 0.8 }}
        onClick={() => {
          onComplete();
        }}
        className="absolute bottom-6 right-6 font-mono text-[9px] tracking-widest text-zinc-500 border border-zinc-900 rounded-full px-3 py-1.5 hover:border-zinc-800 bg-zinc-950/20 cursor-pointer transition-all"
      >
        SKIP INTRO [ESC]
      </motion.button>
    </div>
  );
}
