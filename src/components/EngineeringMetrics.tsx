"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FolderGit2, CloudLightning, Award, GitMerge, FileCode2 } from "lucide-react";

interface Metric {
  label: string;
  value: number;
  suffix: string;
  icon: React.ComponentType<any>;
  desc: string;
  color: string;
}

const metricsData: Metric[] = [
  {
    label: "Projects Deployed",
    value: 2,
    suffix: "",
    icon: FolderGit2,
    desc: "Production microservices active on live host platforms.",
    color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5"
  },
  {
    label: "Cloud Deployments",
    value: 99,
    suffix: ".9% Uptime",
    icon: CloudLightning,
    desc: "Active service instances running Docker container layers.",
    color: "text-blue-400 border-blue-500/20 bg-blue-500/5"
  },
  {
    label: "DSA Progress Nodes",
    value: 350,
    suffix: "+ Solved",
    icon: Award,
    desc: "Verified algorithmic solutions logged across code platforms.",
    color: "text-amber-400 border-amber-500/20 bg-amber-500/5"
  },
  {
    label: "Open Source PRs",
    value: 15,
    suffix: "+ Merged",
    icon: GitMerge,
    desc: "Relayed contributions integrated into third-party ecosystems.",
    color: "text-purple-400 border-purple-500/20 bg-purple-500/5"
  },
  {
    label: "Git Engine Commits",
    value: 840,
    suffix: "+ Logged",
    icon: FileCode2,
    desc: "Repository commits pushed to developer repositories.",
    color: "text-pink-400 border-pink-500/20 bg-pink-500/5"
  }
];

export default function EngineeringMetrics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stats" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          METRICS
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Live Engineering Metrics
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Quantifiable proof of development velocity, system availability, and code outputs.
      </p>

      {/* Metrics Row */}
      <div
        ref={ref}
        className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5"
      >
        {metricsData.map((metric, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-zinc-900 bg-zinc-950/20 p-5 hover:border-zinc-800 transition-colors duration-300 min-h-[170px]"
          >
            <div className="flex justify-between items-start">
              <div className={`h-8 w-8 rounded-lg border flex items-center justify-center ${metric.color}`}>
                <metric.icon className="h-4 w-4" />
              </div>
              <AnimatedNumber value={metric.value} suffix={metric.suffix} trigger={isInView} delay={idx * 80} />
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-bold text-zinc-200 font-mono tracking-wide uppercase">
                {metric.label}
              </h3>
              <p className="mt-1.5 text-[10px] text-zinc-500 leading-relaxed">
                {metric.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function AnimatedNumber({ value, suffix, trigger, delay }: { value: number; suffix: string; trigger: boolean; delay: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    const timeout = setTimeout(() => {
      let start = 0;
      const end = value;
      const duration = 1200; // Animation duration in ms
      const range = end - start;
      let current = start;
      const increment = end > start ? 1 : -1;
      
      // Dynamic step time to match overall duration
      const stepTime = Math.max(Math.floor(duration / Math.abs(range)), 10);
      
      const timer = setInterval(() => {
        current += Math.max(Math.ceil(range / 50), 1) * increment;
        if ((increment === 1 && current >= end) || (increment === -1 && current <= end)) {
          setDisplayValue(end);
          clearInterval(timer);
        } else {
          setDisplayValue(current);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(timeout);
  }, [trigger, value, delay]);

  return (
    <span className="font-mono text-2xl font-extrabold tracking-tight text-white">
      {displayValue}
      <span className="text-zinc-500 font-semibold text-xs ml-0.5">{suffix}</span>
    </span>
  );
}
