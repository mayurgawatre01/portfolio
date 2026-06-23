"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Lightbulb, Layers, CloudLightning, MessageSquareCode, ArrowUpRight } from "lucide-react";

interface BuildStep {
  name: string;
  desc: string;
  icon: React.ComponentType<any>;
  details: string;
}

const buildSteps: BuildStep[] = [
  {
    name: "Idea",
    desc: "Problem Spec",
    icon: Lightbulb,
    details: "Identify real-world gaps (like agricultural diagnostic delays or clinical reporting overhead), analyze requirements, and gather datasets."
  },
  {
    name: "Prototype",
    desc: "Local Dev",
    icon: Layers,
    details: "Build working model baselines, design lightweight database schemas (SQLite), and write API endpoints (Flask/Python)."
  },
  {
    name: "Deploy",
    desc: "Host & Ship",
    icon: CloudLightning,
    details: "Package applications and deploy to live hosting environments (Render & Vercel) for immediate public access."
  },
  {
    name: "Feedback",
    desc: "Audit & Log",
    icon: MessageSquareCode,
    details: "Monitor latency parameters, review user flow bottlenecks, and gather raw feedback from live users."
  },
  {
    name: "Improve",
    desc: "Scale & Refactor",
    icon: ArrowUpRight,
    details: "Refactor backend queries, scale frontends, optimize model performance, and clean up source structure."
  }
];

export default function HowIBuild() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-i-build" className="relative py-24 md:py-32 px-6 max-w-5xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          Workflow
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        How I Build
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm mb-16">
        A pragmatic approach to engineering software: transitioning rapidly from initial specification to robust deployed code.
      </p>

      {/* Timeline Steps Layout */}
      <div ref={ref} className="relative grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Horizontal Connector Line for Desktop */}
        <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-zinc-900/80 -z-10" />

        {buildSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center md:items-start text-center md:text-left group"
            >
              {/* Step Node Marker */}
              <div className="h-14 w-14 rounded-full border border-zinc-900 bg-[#070a13] flex items-center justify-center text-zinc-400 group-hover:border-emerald-500/50 group-hover:text-emerald-400 transition-all duration-300 shadow-xl relative">
                <Icon className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-zinc-900 border border-zinc-800 text-[9px] font-mono font-bold flex items-center justify-center text-zinc-500 group-hover:border-emerald-500/20 group-hover:text-emerald-400">
                  {index + 1}
                </span>
              </div>

              {/* Title & Info */}
              <div className="mt-6 space-y-2">
                <h3 className="text-md font-bold text-white font-mono tracking-tight">
                  {step.name}
                </h3>
                <span className="inline-block text-[9px] font-mono uppercase tracking-wider text-zinc-500">
                  {step.desc}
                </span>
                <p className="text-[11px] text-zinc-400 leading-relaxed max-w-[200px] md:max-w-none pt-2 border-t border-zinc-900/40">
                  {step.details}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
