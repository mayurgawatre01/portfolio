"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { GitPullRequest, Star, GitFork, ArrowUpRight, Terminal } from "lucide-react";

interface Repo {
  name: string;
  desc: string;
  stars: number;
  forks: number;
  lang: string;
  langColor: string;
  link: string;
}

const featuredRepos: Repo[] = [
  {
    name: "cropsense",
    desc: "AI plant crop disease diagnosis application. PyTorch classification models deployed via FastAPI.",
    stars: 34,
    forks: 8,
    lang: "Python",
    langColor: "bg-blue-500",
    link: "https://github.com/mayurgawatre01/cropsense"
  },
  {
    name: "aarogya-ai",
    desc: "Personalized medical RAG & LLM agent using LangChain, ChromaDB vector store, and local Flask endpoints.",
    stars: 28,
    forks: 6,
    lang: "Python",
    langColor: "bg-blue-500",
    link: "https://github.com/mayurgawatre01/aarogya-ai"
  }
];

interface LogLine {
  text: string;
  type: "system" | "success" | "info" | "success_bold";
}

const logSteps: LogLine[] = [
  { text: "Auth: establishing ssh payload channel...", type: "info" },
  { text: "Handshake verified. Fetching code commits...", type: "info" },
  { text: "Build: compiling CropSense PyTorch parameters...", type: "system" },
  { text: "Model checkpoint verified: 98.2% class accuracy.", type: "success" },
  { text: "Server: packing FastAPI backend in Docker container...", type: "info" },
  { text: "ChromaDB: building Aarogya vector index partitions...", type: "system" },
  { text: "RAG Pipeline operational: sub-200ms latency logged.", type: "success" },
  { text: "Optimization: Next.js static layers compiled cleanly.", type: "success" },
  { text: "Syncing project distributions to Vercel global edge...", type: "info" },
  { text: "Route registered: active. Mayur OS operational.", type: "success" },
  { text: "STATUS: ALL SYSTEMS DEPLOYED & ONLINE [STABLE]", type: "success_bold" }
];

// 40 columns (weeks) x 7 rows (days) fake contribution grid data
const generateHeatmap = () => {
  const weeks = 40;
  const grid = [];
  for (let w = 0; w < weeks; w++) {
    const weekDays = [];
    for (let d = 0; d < 7; d++) {
      let level = 0;
      const rand = Math.random();
      if (rand > 0.88) level = 4;
      else if (rand > 0.72) level = 3;
      else if (rand > 0.45) level = 2;
      else if (rand > 0.18) level = 1;
      weekDays.push(level);
    }
    grid.push(weekDays);
  }
  return grid;
};

export default function GitHubSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [heatmap] = useState(generateHeatmap());
  const [hoveredBox, setHoveredBox] = useState<{ count: number } | null>(null);

  // Engine log stream state
  const [activeLogs, setActiveLogs] = useState<LogLine[]>([]);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    if (logIndex < logSteps.length) {
      const timer = setTimeout(() => {
        setActiveLogs((prev) => [...prev, logSteps[logIndex]]);
        setLogIndex((idx) => idx + 1);
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [isInView, logIndex]);

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return "bg-violet-950/40 border border-violet-900/10";
      case 2: return "bg-violet-900/40 border border-violet-800/10";
      case 3: return "bg-violet-800/60 border border-violet-700/20";
      case 4: return "bg-violet-500 border border-violet-400/30";
      default: return "bg-zinc-900/30 border border-zinc-900/10";
    }
  };

  const contributionStats = [
    { label: "ENGINE COMMITS", value: "842" },
    { label: "PRs MERGED", value: "48" },
    { label: "STARRED REPOS", value: "62" }
  ];

  return (
    <section id="github" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          ENGINE
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        GitHub Build Engine
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Simulated CI/CD telemetry tracking model compilations, RAG indexes, and cloud deployments.
      </p>

      {/* Grid container */}
      <div ref={ref} className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Build Engine Console logs - spanning 6 cols */}
        <div className="lg:col-span-6 flex flex-col rounded-3xl border border-zinc-900 bg-black/40 backdrop-blur-md p-6 h-[340px] justify-between relative overflow-hidden">
          <div className="flex justify-between items-center pb-3 border-b border-zinc-900/80">
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
              <Terminal className="h-3.5 w-3.5" />
              <span>CI-CD Build Relays</span>
            </div>
            <span className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
          </div>

          {/* Log text buffer */}
          <div className="flex-1 overflow-y-auto font-mono text-[10px] md:text-xs text-zinc-400 flex flex-col gap-2 py-4">
            {activeLogs.map((log, index) => {
              let color = "text-zinc-500";
              if (log.type === "success") color = "text-emerald-500";
              if (log.type === "info") color = "text-zinc-400";
              if (log.type === "success_bold") color = "text-violet-400 font-bold border border-violet-500/20 bg-violet-500/5 px-2 py-1 rounded inline-block mt-1";

              return (
                <div key={index} className={color}>
                  {log.type === "success_bold" ? "" : "> "}{log.text}
                </div>
              );
            })}
            {logIndex < logSteps.length && (
              <span className="terminal-cursor w-1.5 h-3.5 bg-zinc-500 animate-pulse inline-block" />
            )}
          </div>

          <div className="pt-3 border-t border-zinc-900/80 flex justify-between items-center text-[9px] font-mono text-zinc-600">
            <span>ENGINE: LOGGING ACTIVE</span>
            <span>SHIPPED MODULES</span>
          </div>
        </div>

        {/* Right Column: Heatmap and stats - spanning 6 cols */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          {/* Stats count */}
          <div className="grid grid-cols-3 gap-4">
            {contributionStats.map((stat, idx) => (
              <div key={idx} className="rounded-2xl border border-zinc-900 bg-zinc-950/20 p-4 text-center">
                <span className="block text-[8px] font-mono text-zinc-500 tracking-wider">
                  {stat.label}
                </span>
                <span className="block mt-1.5 text-2xl font-bold text-white font-mono">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          {/* Interactive Heatmap */}
          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/15 p-6 relative overflow-hidden flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-mono text-zinc-500">mayurgawatre01 / logs</span>
              <span className="text-[9px] font-mono text-zinc-500 uppercase">Commits</span>
            </div>

            {/* Scrollable grid wrapper */}
            <div className="overflow-x-auto pb-2 scrollbar-none">
              <div className="flex gap-1.5 min-w-[450px] justify-between">
                {heatmap.map((week, wIndex) => (
                  <div key={wIndex} className="flex flex-col gap-1.5">
                    {week.map((level, dIndex) => {
                      const counts = [0, 1, 3, 5, 8];
                      const count = counts[level];

                      return (
                        <div
                          key={dIndex}
                          onMouseEnter={() => setHoveredBox({ count })}
                          onMouseLeave={() => setHoveredBox(null)}
                          className={`h-3 w-3 rounded-[3px] transition-all duration-150 cursor-pointer ${getLevelColor(level)} hover:scale-[1.2]`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="flex justify-between items-center mt-3 text-[9px] font-mono text-zinc-500">
              <div className="min-h-[14px]">
                {hoveredBox ? (
                  <span className="text-zinc-300">
                    {hoveredBox.count === 0 ? "No" : hoveredBox.count} commits logged on active day
                  </span>
                ) : (
                  <span>Hover grid cells for daily values</span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <div className="h-2 w-2 rounded-[2px] bg-zinc-900/30 border border-zinc-900/10" />
                <div className="h-2 w-2 rounded-[2px] bg-violet-950/40 border border-violet-900/10" />
                <div className="h-2 w-2 rounded-[2px] bg-violet-900/40 border border-violet-800/10" />
                <div className="h-2 w-2 rounded-[2px] bg-violet-800/60 border border-violet-700/20" />
                <div className="h-2 w-2 rounded-[2px] bg-violet-500 border border-violet-400/30" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Repos lists below the grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {featuredRepos.map((repo, idx) => (
          <motion.a
            key={idx}
            href={repo.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between p-5 rounded-2xl border border-zinc-900 bg-zinc-950/10 hover:border-zinc-800 transition-all duration-300 relative overflow-hidden"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs font-bold text-zinc-200 group-hover:text-violet-400 transition-colors">
                  {repo.name}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 group-hover:text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <p className="mt-2 text-[11px] text-zinc-500 leading-relaxed font-sans">
                {repo.desc}
              </p>
            </div>

            <div className="mt-4 flex items-center gap-4 text-[9px] font-mono text-zinc-500">
              <div className="flex items-center gap-1.5">
                <div className={`h-2 w-2 rounded-full ${repo.langColor}`} />
                <span>{repo.lang}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3" />
                <span>{repo.stars}</span>
              </div>
              <div className="flex items-center gap-1">
                <GitFork className="h-3 w-3" />
                <span>{repo.forks}</span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
