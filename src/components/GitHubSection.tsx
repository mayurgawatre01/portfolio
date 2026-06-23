"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GitPullRequest, Star, GitFork, ArrowUpRight } from "lucide-react";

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
    name: "CropSense",
    desc: "Smart Agriculture Analytics Platform. Provides crop recommendations, yield estimation, and farmer dashboards built with Python, Flask, and SQLite.",
    stars: 34,
    forks: 8,
    lang: "Python",
    langColor: "bg-blue-500",
    link: "https://github.com/mayurgawatre01/CropSense"
  },
  {
    name: "AarogyaAI",
    desc: "AI-Powered Healthcare Platform. Fully featured clinician dashboard with doctor-patient flows, OpenRouter symptom analysis, and report generation.",
    stars: 28,
    forks: 6,
    lang: "Python",
    langColor: "bg-blue-500",
    link: "https://github.com/mayurgawatre01/AarogyaAI"
  }
];

// 40 columns (weeks) x 7 rows (days) fake contribution grid data
const generateHeatmap = () => {
  const weeks = 40;
  const grid = [];
  for (let w = 0; w < weeks; w++) {
    const weekDays = [];
    for (let d = 0; d < 7; d++) {
      // Deterministic pseudo-random values to prevent SSR/hydration mismatches
      const pseudoVal = ((w * 3 + d * 7) % 11) / 10;
      let level = 0;
      if (pseudoVal > 0.88) level = 4;
      else if (pseudoVal > 0.72) level = 3;
      else if (pseudoVal > 0.45) level = 2;
      else if (pseudoVal > 0.18) level = 1;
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

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return "bg-emerald-950/40 border border-emerald-900/10";
      case 2: return "bg-emerald-900/40 border border-emerald-800/10";
      case 3: return "bg-emerald-800/60 border border-emerald-700/20";
      case 4: return "bg-emerald-500 border border-emerald-400/30";
      default: return "bg-zinc-900/30 border border-zinc-900/10";
    }
  };

  const contributionStats = [
    { label: "TOTAL REPOS", value: "10+" },
    { label: "PRs MERGED", value: "15+" },
    { label: "DEPLOYMENTS", value: "2" },
    { label: "DSA SOLVED", value: "50+" }
  ];

  return (
    <section id="github" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          GITHUB ENGINE
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Code Repository Analytics
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Audit continuous integration volume, repository stars, and open source commits.
      </p>

      {/* Grid container */}
      <div ref={ref} className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Heatmap & Stats column - spanning 7 cols */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/15 p-6 relative overflow-hidden flex-1 flex flex-col justify-between min-h-[220px]">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-mono text-zinc-500">mayurgawatre01 / contributions</span>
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
                <div className="h-2 w-2 rounded-[2px] bg-emerald-950/40 border border-emerald-900/10" />
                <div className="h-2 w-2 rounded-[2px] bg-emerald-900/40 border border-emerald-800/10" />
                <div className="h-2 w-2 rounded-[2px] bg-emerald-800/60 border border-emerald-700/20" />
                <div className="h-2 w-2 rounded-[2px] bg-emerald-500 border border-emerald-400/30" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>

        {/* Repositories column - spanning 5 cols */}
        <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest pl-2">
            Pinned Repositories
          </span>

          <div className="flex flex-col gap-3 flex-1 justify-center">
            {featuredRepos.map((repo, idx) => (
              <motion.a
                key={idx}
                href={repo.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 15 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group flex flex-col justify-between p-5 rounded-2xl border border-zinc-900 bg-zinc-950/10 hover:border-zinc-800 transition-all duration-300 relative overflow-hidden"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-xs font-bold text-zinc-200 group-hover:text-emerald-400 transition-colors">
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
        </div>
      </div>
    </section>
  );
}
