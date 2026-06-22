"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Database, ShieldCheck, Flame, GitFork } from "lucide-react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/30 p-6 transition-all duration-300 hover:border-zinc-800 ${className}`}
    >
      {isHovered && (
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl transition duration-300"
          style={{
            background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(139, 92, 246, 0.06), rgba(59, 130, 246, 0.03) 50%, transparent 80%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const stats = [
    {
      value: "2+",
      label: "Deployed MVPs",
      desc: "VitaCure (Healthcare) and CropSense (Agri-tech) full-stack platforms.",
      icon: ShieldCheck,
      color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
    },
    {
      value: "8.01",
      label: "Academic CGPA",
      desc: "Artificial Intelligence and Machine Learning B.E. student.",
      icon: Database,
      color: "text-blue-400 border-blue-500/20 bg-blue-500/5",
    },
    {
      value: "Jan-Apr",
      label: "Industry Experience",
      desc: "Data Analyst Intern at ThynkTech India building EDA workflows.",
      icon: GitFork,
      color: "text-purple-400 border-purple-500/20 bg-purple-500/5",
    },
    {
      value: "Active",
      label: "Open Source Contributor",
      desc: "Continuous integration workflows and GitHub code contributions.",
      icon: Flame,
      color: "text-orange-400 border-orange-500/20 bg-orange-500/5",
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10">
      {/* Glow highlight */}
      <div className="absolute top-1/4 right-0 w-72 h-72 rounded-full bg-violet-600/5 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 rounded-full bg-blue-600/5 blur-3xl pointer-events-none -z-10" />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
      >
        {/* Left Column: Identity & Bio */}
        <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-zinc-800" />
            <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
              ABOUT ME
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
            Bridging AI Research with Scalable Implementations
          </h2>

          <p className="mt-6 text-zinc-400 text-sm md:text-base leading-relaxed">
            I am an AI/ML and Full-Stack builder focused on engineering intelligent systems. I specialize in designing and deploying full-stack web applications integrated with local machine learning models and premium AI APIs.
          </p>

          <p className="mt-4 text-zinc-400 text-sm md:text-base leading-relaxed">
            Currently pursuing my Bachelor's degree in Artificial Intelligence and Machine Learning, while actively contributing to open-source software and shipping production-ready products.
          </p>

          <div className="mt-8 pt-8 border-t border-zinc-900/60 grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-mono text-xs text-zinc-500 uppercase">Location</h4>
              <p className="mt-1 text-sm font-semibold text-zinc-300">Pune, Maharashtra</p>
            </div>
            <div>
              <h4 className="font-mono text-xs text-zinc-500 uppercase">Focus</h4>
              <p className="mt-1 text-sm font-semibold text-zinc-300">AI/ML & Full-Stack</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Key Stats / Metrics */}
        <motion.div variants={itemVariants} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <SpotlightCard key={i} className="flex flex-col justify-between h-52">
                <div className="flex justify-between items-start">
                  <div className={`h-8 w-8 rounded-lg border flex items-center justify-center ${stat.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-3xl font-bold tracking-tight text-white">
                    {stat.value}
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-zinc-200">
                    {stat.label}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500 leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
