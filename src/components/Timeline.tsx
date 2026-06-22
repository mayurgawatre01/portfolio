"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Terminal, LineChart, Server, Binary, CloudLightning, GitPullRequest } from "lucide-react";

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
    name: "Python Core",
    year: "2022",
    category: "Languages",
    icon: Terminal,
    desc: "Established programming foundation. Wrote custom data manipulation scripts, automation utilities, and basic mathematical operations (NumPy).",
    metrics: "2000+ lines of analytical scripting",
    color: "text-blue-400 border-blue-500/20 bg-blue-500/5"
  },
  {
    name: "Data Analytics",
    year: "2023",
    category: "ML Ops",
    icon: LineChart,
    desc: "Mastered tabular data pipelines. Implemented exploratory data analysis (EDA), statistical cleansers, and customized distribution plots (Pandas, Matplotlib, Seaborn).",
    metrics: "50+ datasets cleaned & analyzed",
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5"
  },
  {
    name: "Flask / FastAPI",
    year: "2024",
    category: "Backend",
    icon: Server,
    desc: "Built scalable web service entry points. Integrated microservices, routed client HTTP payloads to background scripts, and configured RESTful APIs.",
    metrics: "<50ms API request routing latency",
    color: "text-purple-400 border-purple-500/20 bg-purple-500/5"
  },
  {
    name: "DSA / Systems",
    year: "2024",
    category: "Algorithmic",
    icon: Binary,
    desc: "Refined algorithmic execution. Implemented graph traversals, optimized search trees, and completed performance reviews for high-throughput structures.",
    metrics: "LeetCode top percent rankings",
    color: "text-orange-400 border-orange-500/20 bg-orange-500/5"
  },
  {
    name: "Cloud & Deployment",
    year: "2025",
    category: "Ops",
    icon: CloudLightning,
    desc: "Shipped code to production. Containerized apps with Docker, configured AWS S3/EC2 hosting, and established automated CI/CD deployment pipelines.",
    metrics: "99.9% deployed project uptime",
    color: "text-sky-400 border-sky-500/20 bg-sky-500/5"
  },
  {
    name: "Open Source Learner",
    year: "2026",
    category: "Ecosystem",
    icon: GitPullRequest,
    desc: "Contributing features directly to global AI and web orchestrations. Submitting updates, fixing library bugs, and collaborating on public packages.",
    metrics: "15+ merged pull requests",
    color: "text-pink-400 border-pink-500/20 bg-pink-500/5"
  }
];

export default function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Glow highlight */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-violet-600/5 blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          JOURNEY
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Build Journey Roadmap
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Tracing the development of my engineering stack from initial script compilation to deployed products.
      </p>

      {/* Vertical Roadmap Timeline */}
      <div ref={ref} className="relative mt-20 max-w-4xl mx-auto">
        {/* Center vertical track line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-zinc-900/80 -translate-x-1/2" />

        <div className="flex flex-col gap-12 md:gap-16">
          {milestones.map((item, index) => {
            const Icon = item.icon;
            const isLeft = index % 2 === 0;

            return (
              <div key={index} className="relative flex flex-col md:flex-row items-start md:justify-between w-full">
                {/* Timeline Icon Circle */}
                <div className="absolute left-4 md:left-1/2 top-1.5 h-8 w-8 rounded-full border border-zinc-900 bg-[#030303] flex items-center justify-center -translate-x-1/2 z-20">
                  <Icon className="h-3.5 w-3.5 text-zinc-500 group-hover:text-violet-400 transition-colors" />
                </div>

                {/* Left side card for Desktop */}
                <div className={`hidden md:block w-[45%] ${isLeft ? "" : "pointer-events-none opacity-0"}`}>
                  {isLeft && (
                    <JourneyCard item={item} isLeft={true} isInView={isInView} delay={index * 0.08} />
                  )}
                </div>

                {/* Right side card for Desktop */}
                <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${!isLeft ? "" : "md:hidden"}`}>
                  <JourneyCard item={item} isLeft={false} isInView={isInView} delay={index * 0.08} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function JourneyCard({ item, isLeft, isInView, delay }: { item: Milestone; isLeft: boolean; isInView: boolean; delay: number }) {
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
      
      <div className="mt-4 pt-3 border-t border-zinc-900/60 w-full flex justify-between items-center text-[9px] font-mono text-violet-400">
        <span className="text-zinc-500">IMPACT LOG:</span>
        <span>{item.metrics.toUpperCase()}</span>
      </div>
    </motion.div>
  );
}
