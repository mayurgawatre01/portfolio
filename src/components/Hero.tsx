"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, FileText, Cpu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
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

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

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

  return (
    <section className="relative min-h-[85vh] w-full flex flex-col justify-between overflow-hidden px-6 pt-20 pb-8 md:px-12 md:pb-12 bg-[#040B1C]">
      {/* 3D background particles (performance optimized) */}
      <Canvas3D mode="particles" />

      {/* Global Ambient Glow */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 opacity-20 mix-blend-screen"
        style={{
          background: useMotionTemplate`
            radial-gradient(
               600px circle at ${glowX}px ${glowY}px,
              rgba(0, 208, 132, 0.08),
              rgba(59, 130, 246, 0.02) 50%,
              transparent 80%
            )
          `,
        }}
      />

      {/* Floating Capsule Glass Navigation Header */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-40 border border-zinc-900/30 bg-[#040B1C]/60 backdrop-blur-md rounded-full shadow-lg max-w-lg w-[calc(100%-2rem)]">
        <div className="w-full h-12 flex justify-between items-center px-4">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="h-6 w-6 rounded-md bg-zinc-950 border border-zinc-800/80 flex items-center justify-center group-hover:border-emerald-500/50 transition-colors">
              <Cpu className="h-3 w-3 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
            </div>
            <span className="font-mono text-[10px] tracking-wider text-zinc-400 group-hover:text-zinc-200 transition-colors">
              MAYUR.IO
            </span>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-4 text-[10px] font-mono tracking-wider text-zinc-400"
          >
            <a href="#about" className="hover:text-emerald-400 transition-colors">ABOUT</a>
            <a href="#projects" className="hover:text-emerald-400 transition-colors">PROJECTS</a>
            <a href="#skills" className="hover:text-emerald-400 transition-colors">SKILLS</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">CONTACT</a>
          </motion.nav>
        </div>
      </header>

      {/* Hero Content with Gap Spacing */}
      <div className="relative z-10 my-auto max-w-4xl mx-auto w-full text-center flex flex-col items-center justify-center py-10 gap-[14px]">
        
        {/* Simple Grayscale Center Portrait */}
        <motion.div
          animate={{ opacity: [0, 1], scale: [0.95, 1] }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative h-[120px] w-[120px] rounded-full mb-7 opacity-90 group flex items-center justify-center"
        >
          {/* Portrait Image */}
          <div className="relative h-full w-full rounded-full overflow-hidden border border-zinc-900 shadow-2xl">
            <Image
              src="/avatar.png"
              alt="Mayur Gawatre"
              fill
              priority
              sizes="120px"
              className="object-cover grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl font-extrabold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent pb-1"
        >
          Mayur Gawatre
        </motion.h1>

        {/* Subheadline */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs md:text-sm font-mono tracking-widest text-zinc-400 uppercase"
        >
          AI/ML Engineer <span className="text-zinc-700">•</span> Full Stack Developer
        </motion.h2>

        {/* Tagline Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-sm font-mono text-zinc-400"
        >
          Building production-ready AI and full-stack applications.
        </motion.p>

        {/* Metrics Grid Cards with Hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl w-full mt-4"
        >
          <div className="rounded-xl border border-zinc-900/60 bg-[#091B34]/30 backdrop-blur-md p-3 text-center">
            <span className="block text-2xl font-bold text-white font-mono">2</span>
            <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mt-1">Projects</span>
          </div>
          <div className="rounded-xl border border-zinc-900/60 bg-[#091B34]/30 backdrop-blur-md p-3 text-center">
            <span className="block text-2xl font-bold text-white font-mono">1</span>
            <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mt-1">Internship</span>
          </div>
          <div className="rounded-xl border border-zinc-900/60 bg-[#091B34]/30 backdrop-blur-md p-3 text-center">
            <span className="block text-2xl font-bold text-white font-mono">50+</span>
            <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mt-1">DSA</span>
          </div>
          <div className="rounded-xl border border-zinc-900/60 bg-[#091B34]/30 backdrop-blur-md p-3 text-center">
            <span className="block text-2xl font-bold text-emerald-400 font-mono">AI</span>
            <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mt-1">Products</span>
          </div>
        </motion.div>

        {/* Actions with 48px heights */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-4 flex flex-wrap gap-4 justify-center w-full"
        >
          <a
            href="#projects"
            className="group flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-white text-black font-semibold text-xs transition-all hover:bg-zinc-200 cursor-pointer min-w-[130px]"
          >
            <span>View Projects</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <Link
            href="/resume"
            className="flex items-center justify-center gap-2 px-6 h-12 rounded-xl border border-zinc-850 bg-zinc-950/20 hover:bg-zinc-900/40 hover:border-zinc-700 text-zinc-300 font-semibold text-xs transition-all cursor-pointer min-w-[130px]"
          >
            <FileText className="h-3.5 w-3.5 text-zinc-500" />
            <span>Resume</span>
          </Link>

          <a
            href="https://github.com/mayurgawatre01"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 h-12 rounded-xl border border-zinc-950 hover:bg-zinc-900/20 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer font-semibold text-xs min-w-[130px]"
          >
            <GithubIcon className="h-3.5 w-3.5 text-zinc-500" />
            <span>GitHub</span>
          </a>
        </motion.div>
      </div>

      {/* Hero Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto flex justify-between items-center text-zinc-600 font-mono text-[9px] tracking-wider mt-auto pt-8 border-t border-zinc-900/40">
        <div>AVAILABLE FOR INTERNSHIP • SWE • AI</div>
        <div className="flex gap-4">
          <span>SCROLL TO EXPLORE</span>
          <span className="animate-bounce">↓</span>
        </div>
      </footer>
    </section>
  );
}
