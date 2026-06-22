"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScroll from "@/components/IntroScroll";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import SkillsInteractive from "@/components/SkillsInteractive";
import Timeline from "@/components/Timeline";
import GitHubSection from "@/components/GitHubSection";
import EngineeringMetrics from "@/components/EngineeringMetrics";
import CommandCenter from "@/components/CommandCenter";
import ContactRelay from "@/components/ContactRelay";

export default function Home() {
  const [showIntro, setShowIntro] = useState<boolean | null>(null);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("hasSeenIntro");
    if (hasSeen === "true") {
      setShowIntro(false);
    } else {
      setShowIntro(true);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem("hasSeenIntro", "true");
    setShowIntro(false);
  };

  if (showIntro === null) {
    return <div className="min-h-screen bg-black" />;
  }

  return (
    <div className="relative min-h-screen bg-[#0b1020] text-zinc-100 flex flex-col items-center overflow-x-hidden">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <motion.div
            key="intro"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 overflow-hidden"
          >
            <IntroScroll onComplete={handleIntroComplete} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full flex flex-col items-center"
          >
            {/* Background Radial Grid */}
            <div className="absolute inset-0 radial-grid pointer-events-none -z-35" />
            
            <main className="w-full flex flex-col items-center">
              <Hero />
              <About />
              <Projects />
              <EngineeringMetrics />
              <Timeline />
              <SkillsInteractive />
              <GitHubSection />
              <CommandCenter />
              <ContactRelay />
            </main>
            
            {/* Footer */}
            <footer className="w-full py-12 text-center text-zinc-600 text-xs font-mono border-t border-zinc-900/50 max-w-7xl mx-auto mt-16 px-6 bg-[#0b1020]">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>&copy; 2026 MAYUR GAWATRE. ALL RIGHTS RESERVED.</div>
                <div className="flex gap-4 text-[10px] text-zinc-500 font-semibold">
                  <span>BUILT WITH: NEXT.JS 15 • FRAMER MOTION • VERCEL</span>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
