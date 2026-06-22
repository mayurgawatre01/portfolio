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
    name: "PES Modern College of Engineering",
    year: "2023 - 2027",
    category: "Education",
    icon: Play,
    desc: "Enrolled in Bachelor of Engineering in Artificial Intelligence and Machine Learning at Pune. Maintained academic excellence with a CGPA of 8.01.",
    metrics: "CGPA: 8.01 / 10",
    color: "text-blue-400 border-blue-500/20 bg-blue-500/5"
  },
  {
    name: "VitaCure Platform",
    year: "2024",
    category: "Projects",
    icon: Code,
    desc: "Built a full-stack clinical advisor MVP with doctor-patient workflows, OpenRouter symptom analysis, and auto-generated patient diagnostic PDF reports.",
    metrics: "Full-Stack AI Portal",
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5"
  },
  {
    name: "CropSense Suite",
    year: "2025",
    category: "Projects",
    icon: CloudLightning,
    desc: "Built a smart agriculture analytics dashboard for crop recommendation and yield estimation using Flask, Machine Learning classifiers, and SQLite.",
    metrics: "Local ML Inference",
    color: "text-purple-400 border-purple-500/20 bg-purple-500/5"
  },
  {
    name: "ThynkTech India",
    year: "2026",
    category: "Experience",
    icon: Search,
    desc: "Data Analyst Intern. Engineered data preprocessing pipelines, exploratory data analysis workflows, and built reporting dashboards.",
    metrics: "EDA Workflows & Insights",
    color: "text-sky-400 border-sky-500/20 bg-sky-500/5"
  },
  {
    name: "Open Source Contributions",
    year: "2026",
    category: "Open Source",
    icon: GitPullRequest,
    desc: "Actively building contribution history through GitHub, working on pull requests, and shipping deployment improvements.",
    metrics: "Git & Deployment Repos",
    color: "text-orange-400 border-orange-500/20 bg-orange-500/5"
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
