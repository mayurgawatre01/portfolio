"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Cpu, Server, Layout, Cloud, GitFork } from "lucide-react";

interface SkillBar {
  name: string;
  percentage: number;
  icon: React.ComponentType<any>;
  desc: string;
  details: string[];
}

const skillBars: SkillBar[] = [
  {
    name: "Backend",
    percentage: 80,
    icon: Server,
    desc: "Robust server logic, routing, and database models.",
    details: ["Flask API Gateways", "SQLite & MySQL Relations", "REST Services"]
  },
  {
    name: "Deployment",
    percentage: 75,
    icon: Cloud,
    desc: "Application hosting and pipeline automation.",
    details: ["Render Deploys", "Vercel Frontends", "Git Workflows"]
  },
  {
    name: "Frontend",
    percentage: 65,
    icon: Layout,
    desc: "Stateful React dashboards and premium UI logic.",
    details: ["React.js Components", "Tailwind CSS Layouts", "Mobile-First UX"]
  },
  {
    name: "AI/ML",
    percentage: 60,
    icon: Cpu,
    desc: "Algorithm pipelines and API models integration.",
    details: ["OpenRouter & LLM Prompts", "Gemini API Relays", "Yield Estimation Models"]
  },
  {
    name: "DSA",
    percentage: 40,
    icon: GitFork,
    desc: "Core computational foundations and problem solving.",
    details: ["50+ Challenges Solved", "Data Structures", "Big-O Optimization"]
  }
];

export default function EngineeringDashboard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 max-w-5xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-emerald-500/[0.03] blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          Capabilities
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Engineering Dashboard
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Scannable audit of development competencies, backed by real academic and internship outcomes.
      </p>

      {/* Skills Grid */}
      <div ref={ref} className="mt-16 space-y-6">
        {skillBars.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div
              key={index}
              className="p-5 md:p-6 rounded-2xl border border-zinc-900 bg-zinc-950/20 hover:border-zinc-850 hover:bg-zinc-950/40 transition-all duration-300 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              {/* Left Side: Info */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                    {skill.name}
                  </h3>
                </div>
                <p className="text-xs text-zinc-400 max-w-md">
                  {skill.desc}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {skill.details.map((detail, dIdx) => (
                    <span
                      key={dIdx}
                      className="px-2 py-0.5 rounded bg-zinc-900/60 border border-zinc-850 text-[9px] font-mono text-zinc-500"
                    >
                      {detail}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Side: Animated Percentage Bar */}
              <div className="w-full lg:w-[45%] space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-500">proficiency</span>
                  <span className="text-emerald-400 font-bold">{skill.percentage}%</span>
                </div>
                
                {/* Custom ASCII style segment bar or smooth progress line */}
                <div className="h-4 w-full bg-zinc-900 rounded-lg overflow-hidden border border-zinc-950 flex items-center p-[2px]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.percentage}%` } : {}}
                    transition={{ type: "spring", stiffness: 80, damping: 20, delay: index * 0.08 }}
                    className="h-full bg-emerald-500 rounded-md relative flex items-center justify-end"
                  >
                    <div className="absolute right-1 text-[8px] font-mono text-black font-extrabold select-none opacity-40">
                      |||||||||||||||||||||||||||||||||||||||||||||
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
