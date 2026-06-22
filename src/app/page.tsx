"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Intro from "@/components/Intro";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import GitHubSection from "@/components/GitHubSection";
import ContactPortal from "@/components/ContactPortal";

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!introFinished ? (
        <Intro key="intro" onComplete={() => setIntroFinished(true)} />
      ) : (
        <motion.div
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="relative min-h-screen bg-[#030303] text-zinc-100 flex flex-col items-center"
        >
          {/* Background Radial Grid */}
          <div className="absolute inset-0 radial-grid pointer-events-none -z-30" />
          
          <main className="w-full flex flex-col items-center">
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Timeline />
            <GitHubSection />
            <ContactPortal />
          </main>
          
          {/* Footer */}
          <footer className="w-full py-12 text-center text-zinc-600 text-xs font-mono border-t border-zinc-900/50 max-w-7xl mx-auto mt-16 px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>&copy; 2026 MAYUR GAWATRE. ALL RIGHTS RESERVED.</div>
              <div className="flex gap-6">
                <a href="https://github.com/mayurgawatre01" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors font-mono">GITHUB</a>
                <a href="#about" className="hover:text-zinc-400 transition-colors font-mono">ABOUT</a>
                <a href="#projects" className="hover:text-zinc-400 transition-colors font-mono">PROJECTS</a>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
