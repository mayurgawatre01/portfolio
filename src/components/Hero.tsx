"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, FileText, Cpu } from "lucide-react";
import Image from "next/image";
import Canvas3D from "./Canvas3D";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const words = ["Build.", "Improve.", "Deploy."];

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [wordIdx, setWordIdx] = useState(0);

  // Smooth out mouse movement for lag effect
  const glowX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const glowY = useSpring(mouseY, { stiffness: 60, damping: 25 });

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleGlobalMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden px-6 py-8 md:px-12 md:py-12 bg-[#0b1020]">
      {/* 3D background particles (performance optimized) */}
      <Canvas3D mode="particles" />

      {/* Global Ambient Glow */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 opacity-30 mix-blend-screen"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${glowX}px ${glowY}px,
              rgba(34, 197, 94, 0.08),
              rgba(59, 130, 246, 0.03) 50%,
              transparent 80%
            )
          `,
        }}
      />

      {/* Navigation Header */}
      <header className="relative z-10 w-full flex justify-between items-center max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="h-8 w-8 rounded-lg bg-zinc-950 border border-zinc-800/80 flex items-center justify-center group-hover:border-emerald-500/50 transition-colors">
            <Cpu className="h-4 w-4 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
          </div>
          <span className="font-mono text-xs tracking-widest text-zinc-400 group-hover:text-zinc-200 transition-colors">
            MAYUR.IO
          </span>
        </motion.div>

        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-6 text-xs font-mono tracking-wider text-zinc-400"
        >
          <a href="#about" className="hover:text-emerald-400 transition-colors">ABOUT</a>
          <a href="#projects" className="hover:text-emerald-400 transition-colors">PROJECTS</a>
          <a href="#skills" className="hover:text-emerald-400 transition-colors">SKILLS</a>
          <a href="#contact" className="hover:text-emerald-400 transition-colors">CONTACT</a>
        </motion.nav>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 my-auto max-w-4xl mx-auto w-full text-center flex flex-col items-center justify-center py-16">
        
        {/* Simple Center Portrait with Emerald Ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative h-40 w-40 rounded-full mb-8 group flex items-center justify-center"
        >
          {/* Subtle Emerald Border Glow */}
          <div className="absolute -inset-1.5 rounded-full border border-emerald-500/20 group-hover:border-emerald-500/40 transition-colors pointer-events-none" />

          {/* Portrait Image */}
          <div className="relative h-full w-full rounded-full overflow-hidden border border-zinc-900 shadow-2xl">
            <Image
              src="/avatar.png"
              alt="Mayur Gawatre"
              fill
              priority
              sizes="160px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl font-extrabold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent pb-3"
        >
          Mayur Gawatre
        </motion.h1>

        {/* Subheadline */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-xs md:text-sm font-mono tracking-widest text-zinc-400 uppercase"
        >
          AI/ML Engineer <span className="text-zinc-700">•</span> Full Stack Developer
        </motion.h2>

        {/* Animated word cycler */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 flex items-center gap-2 justify-center h-10 font-mono text-sm md:text-base text-zinc-400"
        >
          <span>I design architectures to</span>
          <div className="relative inline-block w-24 h-full text-emerald-500 text-left align-top">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute font-bold"
              >
                {words[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-xs transition-all hover:bg-zinc-200 cursor-pointer"
          >
            View Projects
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <a
            href="https://github.com/mayurgawatre01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-800 bg-zinc-950/20 hover:bg-zinc-900/40 hover:border-zinc-700 text-zinc-300 font-semibold text-xs transition-all cursor-pointer"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-800 bg-zinc-950/20 hover:bg-zinc-900/40 hover:border-zinc-700 text-zinc-300 font-semibold text-xs transition-all cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>
        </motion.div>
      </div>

      {/* Hero Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto flex justify-between items-center text-zinc-600 font-mono text-[9px] tracking-wider mt-auto pt-8 border-t border-zinc-900/40">
        <div>BUILT FOR SCALE // 2026</div>
        <div className="flex gap-4">
          <span>SCROLL TO EXPLORE</span>
          <span className="animate-bounce">↓</span>
        </div>
      </footer>
    </section>
  );
}
