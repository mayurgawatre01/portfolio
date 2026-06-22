"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Play, Code, CloudLightning, GitPullRequest, Search } from "lucide-react";

interface Milestone {
  name: string;
  year: string;
  category: string;
  icon: React.ComponentType<any>;
  desc: string;
  metrics: string;
  color: string;
}

const milestones: Milestone[] = [
  {
    name: "Start",
    year: "2022",
    category: "Academics",
    icon: Play,
    desc: "Began computer science studies. Mastered data processing with Python, analytical script writing, and computational mathematics.",
    metrics: "2000+ lines of structural scripting",
    color: "text-blue-400 border-blue-500/20 bg-blue-500/5"
  },
  {
    name: "Projects",
    year: "2023",
    category: "AI & modeling",
    icon: Code,
    desc: "Trained and optimized plant disease classification CNN backbones (ResNet-50) using PyTorch. Built exploratory analytics dashboards.",
    metrics: "98.2% image diagnostics accuracy",
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5"
  },
  {
    name: "Deployment",
    year: "2024",
    category: "Operations",
    icon: CloudLightning,
    desc: "Containerized application architectures via Docker. Set up REST API gateways using FastAPI and Flask hosted on cloud clusters (AWS).",
    metrics: "Dockerized sub-100ms API routes",
    color: "text-purple-400 border-purple-500/20 bg-purple-500/5"
  },
  {
    name: "Open Source",
    year: "2025",
    category: "Community",
    icon: GitPullRequest,
    desc: "Contributed logic improvements and documentation patches to AI ecosystem libraries, including LangChain helper utility classes.",
    metrics: "15+ merged pull requests",
    color: "text-orange-400 border-orange-500/20 bg-orange-500/5"
  },
  {
    name: "Current Focus",
    year: "2026",
    category: "RAG & Systems",
    icon: Search,
    desc: "Engineering high-speed vector retrieval database applications (ChromaDB), streaming open-source LLM tokens, and designing accessible UIs.",
    metrics: "Sub-200ms document match queries",
    color: "text-sky-400 border-sky-500/20 bg-sky-500/5"
  }
];

export default function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="journey" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          ROADMAP
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Build Journey
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Tracing the development milestones of a deployed systems engineer.
      </p>

      {/* Vertical Timeline Tree */}
      <div ref={ref} className="relative mt-20 max-w-4xl mx-auto">
        {/* Center vertical trunk line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-zinc-900/80 -translate-x-1/2" />

        <div className="flex flex-col gap-12 md:gap-16">
          {milestones.map((item, index) => {
            const Icon = item.icon;
            const isLeft = index % 2 === 0;

            return (
              <div key={index} className="relative flex flex-col md:flex-row items-start md:justify-between w-full">
                {/* Timeline Icon Node */}
                <div className="absolute left-4 md:left-1/2 top-1.5 h-8 w-8 rounded-full border border-zinc-900 bg-[#0b1020] flex items-center justify-center -translate-x-1/2 z-20">
                  <Icon className="h-3.5 w-3.5 text-zinc-400" />
                </div>

                {/* Left Card Placeholder for Desktop */}
                <div className={`hidden md:block w-[45%] ${isLeft ? "" : "pointer-events-none opacity-0"}`}>
                  {isLeft && (
                    <TimelineCard item={item} isLeft={true} isInView={isInView} delay={index * 0.08} />
                  )}
                </div>

                {/* Right Card Placeholder for Desktop */}
                <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${!isLeft ? "" : "md:hidden"}`}>
                  <TimelineCard item={item} isLeft={false} isInView={isInView} delay={index * 0.08} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ item, isLeft, isInView, delay }: { item: Milestone; isLeft: boolean; isInView: boolean; delay: number }) {
  const alignClass = isLeft ? "md:text-right md:items-end" : "md:text-left md:items-start";

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -15 : 15 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`flex flex-col ${alignClass} rounded-2xl border border-zinc-900 bg-zinc-950/20 p-5 hover:border-zinc-800 transition-colors duration-300`}
    >
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider border ${item.color}`}>
          {item.category}
        </span>
        <span className="text-[10px] font-mono text-zinc-500 font-bold">{item.year}</span>
      </div>

      <h3 className="text-md font-bold text-white font-mono tracking-tight">{item.name}</h3>
      <p className="mt-2 text-xs text-zinc-500 leading-relaxed font-sans">{item.desc}</p>
      
      <div className="mt-4 pt-3 border-t border-zinc-900/60 w-full flex justify-between items-center text-[9px] font-mono text-emerald-400">
        <span className="text-zinc-500">IMPACT LOG:</span>
        <span>{item.metrics.toUpperCase()}</span>
      </div>
    </motion.div>
  );
}
