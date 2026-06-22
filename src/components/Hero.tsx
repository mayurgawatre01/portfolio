"use client";

import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, FileText, Cpu, Eye } from "lucide-react";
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

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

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
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden px-6 py-8 md:px-12 md:py-12">
      {/* 3D background particles */}
      <Canvas3D mode="particles" />

      {/* Global Ambient Glow */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 opacity-40 mix-blend-screen"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              550px circle at ${glowX}px ${glowY}px,
              rgba(139, 92, 246, 0.08),
              rgba(59, 130, 246, 0.04) 50%,
              transparent 80%
            )
          `,
        }}
      />

      {/* Subtle top border and radial overlay */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#030303]/85 to-[#030303] -z-20" />

      {/* Navigation Header */}
      <header className="relative z-10 w-full flex justify-between items-center max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="h-8 w-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-violet-500/50 transition-colors">
            <Cpu className="h-4 w-4 text-zinc-400 group-hover:text-violet-400 transition-colors" />
          </div>
          <span className="font-mono text-xs tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">
            MG // LAB
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-6 text-xs font-mono tracking-wider text-zinc-400"
        >
          <a href="#about" className="hover:text-zinc-100 transition-colors">ABOUT</a>
          <a href="#projects" className="hover:text-zinc-100 transition-colors">WORK</a>
          <a href="#skills" className="hover:text-zinc-100 transition-colors">JOURNEY</a>
          <a href="#contact" className="hover:text-zinc-100 transition-colors">CONTACT</a>
        </motion.div>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 my-auto max-w-4xl mx-auto w-full text-center flex flex-col items-center justify-center py-12">
        
        {/* Cinematic Avatar Portrait with Interactive HUD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative h-48 w-48 rounded-full cursor-pointer mb-8 group flex items-center justify-center"
        >
          {/* Rotating Outer Telemetry Ring */}
          <motion.div
            animate={isHovered ? { scale: 1.15, opacity: 0, rotate: 180 } : { scale: 1, opacity: 0.5, rotate: 360 }}
            transition={isHovered ? { duration: 0.4 } : { duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 rounded-full border border-dashed border-violet-500/40 pointer-events-none"
          />

          {/* Dotted Inner Ring */}
          <motion.div
            animate={isHovered ? { scale: 1.25, opacity: 0, rotate: -180 } : { scale: 1, opacity: 0.3, rotate: -360 }}
            transition={isHovered ? { duration: 0.4 } : { duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-8 rounded-full border border-dotted border-blue-500/30 pointer-events-none"
          />

          {/* HUD telemetry metrics */}
          <motion.div
            animate={isHovered ? { opacity: 0, x: -10 } : { opacity: 0.4, x: 0 }}
            className="absolute -left-12 top-1/2 -translate-y-1/2 flex flex-col gap-1 items-start text-[8px] font-mono text-zinc-500 pointer-events-none select-none text-left"
          >
            <span>SYS.LOC: Mumbai</span>
            <span>IP: 192.168.1.1</span>
            <span>MODEL: ACTIVE</span>
          </motion.div>

          <motion.div
            animate={isHovered ? { opacity: 0, x: 10 } : { opacity: 0.4, x: 0 }}
            className="absolute -right-12 top-1/2 -translate-y-1/2 flex flex-col gap-1 items-end text-[8px] font-mono text-zinc-500 pointer-events-none select-none text-right"
          >
            <span>ACC: 98.2%</span>
            <span>LAT: 200ms</span>
            <span>PRs: 48</span>
          </motion.div>

          {/* Hover HUD dissolved feedback */}
          <motion.div
            animate={isHovered ? { opacity: 0.8, scale: 1 } : { opacity: 0, scale: 0.8 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/45 rounded-full backdrop-blur-[2px] transition-all pointer-events-none"
          >
            <Eye className="h-6 w-6 text-violet-400 animate-pulse" />
          </motion.div>

          {/* Core profile image */}
          <div className="relative h-full w-full rounded-full overflow-hidden border border-zinc-900 group-hover:border-violet-500/40 transition-colors shadow-2xl">
            <Image
              src="/avatar.png"
              alt="Mayur Gawatre"
              fill
              priority
              sizes="192px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-zinc-500 bg-clip-text text-transparent pb-2"
        >
          Mayur Gawatre
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-xs md:text-sm font-mono tracking-widest text-zinc-400 uppercase"
        >
          AI/ML Engineer <span className="text-zinc-700">•</span> Full Stack Builder <span className="text-zinc-700">•</span> Open Source Learner
        </motion.h2>

        {/* Value statement */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-md text-zinc-400 text-xs md:text-sm leading-relaxed"
        >
          Engineering robust intelligence systems and full-stack software. I build production-ready pipelines, focus on scalable integration, and solve real-world engineering bottlenecks.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs transition-all hover:bg-zinc-250 cursor-pointer"
          >
            View Work
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="https://github.com/mayurgawatre01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-900 bg-zinc-950/20 hover:bg-zinc-900/40 hover:border-zinc-800 text-zinc-300 font-semibold text-xs transition-all cursor-pointer"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-900 bg-zinc-950/20 hover:bg-zinc-900/40 hover:border-zinc-800 text-zinc-300 font-semibold text-xs transition-all cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>
        </motion.div>
      </div>

      {/* Hero Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto flex justify-between items-center text-zinc-600 font-mono text-[9px] tracking-wider mt-auto pt-8 border-t border-zinc-900/40">
        <div>DESIGNED WITH PRECISION // 2026</div>
        <div className="flex gap-4">
          <span>SCROLL TO ENTER LAB</span>
          <span className="animate-bounce">↓</span>
        </div>
      </footer>
    </section>
  );
}
