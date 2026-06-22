"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Laptop, Database, Cpu, HardDrive, Cloud } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // Percentage (e.g. 90)
}

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  items: SkillItem[];
}

const skillsData: SkillCategory[] = [
  {
    id: "languages",
    name: "Languages",
    icon: Laptop,
    items: [
      { name: "Python", level: 95 },
      { name: "JavaScript", level: 85 },
      { name: "SQL", level: 90 }
    ]
  },
  {
    id: "frontend",
    name: "Frontend",
    icon: Laptop,
    items: [
      { name: "React.js", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML / CSS", level: 90 }
    ]
  },
  {
    id: "backend",
    name: "Backend & API",
    icon: HardDrive,
    items: [
      { name: "Flask", level: 90 },
      { name: "REST APIs", level: 90 },
      { name: "OpenRouter & Gemini API", level: 85 }
    ]
  },
  {
    id: "database",
    name: "Database",
    icon: Database,
    items: [
      { name: "SQLite", level: 90 },
      { name: "MySQL", level: 85 },
      { name: "SQL", level: 90 }
    ]
  },
  {
    id: "tools",
    name: "Tools & Cloud",
    icon: Cloud,
    items: [
      { name: "Git & GitHub", level: 95 },
      { name: "VS Code", level: 95 },
      { name: "Power BI", level: 80 },
      { name: "Render & Vercel", level: 90 }
    ]
  },
  {
    id: "core",
    name: "Core CS",
    icon: Cpu,
    items: [
      { name: "OOP (Object Oriented Programming)", level: 85 },
      { name: "DBMS (Database Management)", level: 85 },
      { name: "Computer Networks", level: 80 },
      { name: "Operating Systems", level: 80 }
    ]
  }
];

export default function SkillsInteractive() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedTab, setSelectedTab] = useState("languages");

  const currentCategory = skillsData.find((c) => c.id === selectedTab) || skillsData[0];

  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-emerald-600/5 blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          SKILLS
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Technical Capabilities
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Select a category below to audit detailed software proficiencies and framework limits.
      </p>

      {/* Skills Tab Layout */}
      <div ref={ref} className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Tab Selectors (Spanning 4 cols) */}
        <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-3 lg:pb-0 scrollbar-none">
          {skillsData.map((category) => {
            const Icon = category.icon;
            const active = selectedTab === category.id;

            return (
              <button
                key={category.id}
                onClick={() => setSelectedTab(category.id)}
                className={`flex-none md:flex-initial flex items-center gap-3 px-5 py-3.5 rounded-xl border text-left font-mono text-xs cursor-pointer transition-all ${
                  active
                    ? "bg-zinc-950/40 border-emerald-500/30 text-emerald-400 shadow-lg"
                    : "border-zinc-900/80 bg-zinc-950/10 text-zinc-400 hover:border-zinc-800 hover:text-zinc-300"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{category.name.toUpperCase()}</span>
              </button>
            );
          })}
        </div>

        {/* Right Column: Skill Progress bars (Spanning 8 cols) */}
        <div className="lg:col-span-8">
          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/20 backdrop-blur-md p-6 md:p-8 min-h-[300px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center pb-3 border-b border-zinc-900/80">
                  <h3 className="font-mono text-sm font-bold text-zinc-300">
                    {currentCategory.name.toUpperCase()} SKILLSET
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-500">AUDITED LEVEL</span>
                </div>

                <div className="space-y-5">
                  {currentCategory.items.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-zinc-300 font-semibold">{skill.name}</span>
                        <span className="text-zinc-500">{skill.level}%</span>
                      </div>
                      
                      {/* Progress Track */}
                      <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-950">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ type: "spring", stiffness: 100, damping: 20, delay: sIdx * 0.05 }}
                          className="h-full bg-emerald-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
