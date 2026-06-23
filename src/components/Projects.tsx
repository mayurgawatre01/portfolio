"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ExternalLink, Layers, CheckCircle2, ChevronRight, BookOpen, Lightbulb } from "lucide-react";
import Image from "next/image";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
  features: string[];
  lessons: string;
  badges: string[];
  architecture: {
    steps: { name: string; desc: string }[];
  };
}

const projectsData: Project[] = [
  {
    id: "cropsense",
    title: "CropSense",
    subtitle: "Smart Agriculture Analytics Platform",
    description: "A smart agriculture platform designed for crop recommendation, yield estimation, fertilizer recommendations, and interactive farmer utility dashboards.",
    metrics: "Smart Agriculture Platform",
    tech: ["Python", "Flask", "Machine Learning", "SQLite"],
    github: "https://github.com/mayurgawatre01/CropSense",
    demo: "#",
    image: "/farmos.png",
    badges: ["🟢 Live", "⚙ Flask • ML • Gemini", "👥 Farmer Dashboard", "🚀 Deployed"],
    features: [
      "Built agriculture platform for crop recommendation and yield estimation.",
      "Implemented dashboard analytics and reporting workflow.",
      "Added fertilizer recommendation and farmer utilities.",
      "Integrated AI-assisted agriculture features and deployment flow."
    ],
    lessons: "Tuning machine learning classifiers to run local predictions inside standard Flask workers was essential to minimize hosting costs while ensuring zero-latency recommendations.",
    architecture: {
      steps: [
        { name: "Soil & Climate", desc: "Farmer input logs (pH, soil metrics, rainfall) are captured via frontend forms." },
        { name: "Local Inference", desc: "Flask backend processes the inputs through a locally embedded ML classification model." },
        { name: "Analytics & UI", desc: "Compiles yield estimates, fertilizer guidelines, and dashboard metrics." },
        { name: "SQLite Logging", desc: "Saves farmers' inputs and analytical outputs locally for future tracking." }
      ]
    }
  },
  {
    id: "vitacure",
    title: "AarogyaAI",
    subtitle: "AI-Powered Healthcare Platform",
    description: "A full-stack healthcare application with patient and doctor workflows, featuring AI symptom analysis, structured health recommendations, appointment management, and automated patient dashboard PDF generation.",
    metrics: "AI-Powered Healthcare Platform",
    tech: ["Python", "Flask", "SQLite", "OpenRouter", "REST API"],
    github: "https://github.com/mayurgawatre01/AarogyaAI",
    demo: "#",
    image: "/arogya.png",
    badges: ["🟢 Live", "🧠 LLaMA 3.1", "📄 PDF Reports", "🏥 Symptom Analysis"],
    features: [
      "Built a full-stack healthcare application with patient and doctor workflows.",
      "Integrated AI symptom analysis and structured health recommendations.",
      "Implemented PDF report generation and dashboard-based patient management.",
      "Developed appointment management and consultation support features."
    ],
    lessons: "Successfully integrated OpenRouter APIs with custom retry and fallback logic to protect critical clinician diagnostic aids from upstream latency spikes and API rate limits.",
    architecture: {
      steps: [
        { name: "Patient Portal", desc: "Allows symptoms input, scheduling, and view dashboard reports." },
        { name: "Flask Gateway", desc: "Validates routing, manages authentication, and invokes AI services." },
        { name: "OpenRouter & AI", desc: "Invokes open LLM endpoints to perform symptom and diagnostic evaluation." },
        { name: "Storage & PDFs", desc: "Encrypts diagnostic records in SQLite and renders consultation PDF reports." }
      ]
    }
  }
];

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative mouse position from card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Tilt limit to +/- 6 degrees
    const rX = -(mouseY / height) * 8;
    const rY = (mouseX / width) * 8;
    
    setRotateX(rX);
    setRotateY(rY);
    
    // Relative position from top-left for spotlight glow
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 350, damping: 30 }}
      style={{ transformStyle: "preserve-3d" }}
      className={`relative overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950/20 p-6 md:p-8 hover:border-zinc-800 transition-all duration-300 group cursor-default ${className}`}
    >
      {/* Light spotlight highlight effect */}
      {isHovered && (
        <div
          className="pointer-events-none absolute -inset-px rounded-3xl transition duration-300 z-30"
          style={{
            background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(34, 197, 94, 0.08), rgba(59, 130, 246, 0.02) 50%, transparent 80%)`,
          }}
        />
      )}
      <div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeDetails, setActiveDetails] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const toggleDetails = (projectId: string) => {
    setActiveDetails(activeDetails === projectId ? null : projectId);
  };

  return (
    <section id="projects" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-emerald-600/5 blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          PROJECTS
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Deployed Products
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Production-ready architectures built for high-performance AI deployment and scalable UI integrations.
      </p>

      {/* Projects Grid */}
      <div ref={ref} className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12" style={{ perspective: 1000 }}>
        {projectsData.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <TiltCard>
              {/* Top row - Evidence Badges */}
              <div className="flex flex-wrap gap-2 items-center" style={{ transform: "translateZ(8px)" }}>
                {project.badges.map((badge, bIdx) => (
                  <span
                    key={bIdx}
                    className="inline-flex items-center px-2.5 py-0.5 rounded border border-zinc-900 bg-zinc-950/40 text-[10px] font-mono font-semibold text-zinc-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Title */}
              <div className="mt-6" style={{ transform: "translateZ(12px)" }}>
                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-zinc-500 mt-1">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-zinc-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Screenshot click-to-preview */}
              <div 
                className="mt-6 relative h-48 rounded-2xl overflow-hidden border border-zinc-900 bg-zinc-950 cursor-zoom-in"
                onClick={() => setPreviewImage(project.image)}
                style={{ transform: "translateZ(15px)" }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top opacity-60 group-hover:scale-[1.01] group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-zinc-850 text-[10px] font-mono text-zinc-300">
                  <span>CLICK TO PREVIEW</span>
                </div>
              </div>

              {/* Tech tags */}
              <div className="mt-6 flex flex-wrap gap-2" style={{ transform: "translateZ(10px)" }}>
                {project.tech.map((tag, tIndex) => (
                  <span
                    key={tIndex}
                    className="px-2.5 py-1 rounded-md bg-zinc-900/50 border border-zinc-800/40 text-[11px] font-mono text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Recruiter Action Buttons (Demo | GitHub | Architecture) */}
              <div className="mt-8 border-t border-zinc-900/60 pt-4 flex flex-wrap gap-2 items-center justify-between no-print" style={{ transform: "translateZ(8px)" }}>
                <div className="flex gap-2">
                  <a
                    href={project.demo === "#" ? undefined : project.demo}
                    onClick={(e) => {
                      if (project.demo === "#") {
                        e.preventDefault();
                        setPreviewImage(project.image);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950/20 hover:bg-zinc-900/40 hover:border-zinc-700 text-zinc-300 font-semibold text-xs transition-all cursor-pointer"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Demo</span>
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950/20 hover:bg-zinc-900/40 hover:border-zinc-700 text-zinc-300 font-semibold text-xs transition-all cursor-pointer"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>

                <button
                  onClick={() => toggleDetails(project.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer text-xs font-semibold ${
                    activeDetails === project.id
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      : "border-zinc-800 bg-zinc-950/10 hover:bg-zinc-900/20 text-zinc-400 hover:text-zinc-300"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Architecture</span>
                </button>

                <AnimatePresence>
                  {activeDetails === project.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden mt-4 space-y-5 bg-zinc-950/40 rounded-2xl border border-zinc-900 p-4"
                    >
                      {/* Features */}
                      <div>
                        <h4 className="flex items-center gap-1.5 text-xs font-bold text-zinc-300 font-mono tracking-wider mb-2">
                          <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
                          KEY FEATURES
                        </h4>
                        <ul className="list-none space-y-1.5 pl-1 text-[11px] text-zinc-400">
                          {project.features.map((feat, fIndex) => (
                            <li key={fIndex} className="flex gap-2 items-start">
                              <span className="text-emerald-500 font-mono">•</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Architecture */}
                      <div>
                        <h4 className="flex items-center gap-1.5 text-xs font-bold text-zinc-300 font-mono tracking-wider mb-3">
                          <Layers className="h-3.5 w-3.5 text-emerald-400" />
                          PIPELINE ARCHITECTURE
                        </h4>
                        <div className="flex flex-col gap-3.5 pl-1">
                          {project.architecture.steps.map((step, sIndex) => (
                            <div key={sIndex} className="flex gap-4 relative">
                              <div className="flex flex-col items-center">
                                <div className="h-4.5 w-4.5 rounded-full border border-emerald-500/40 bg-emerald-950/20 text-emerald-400 flex items-center justify-center font-mono text-[9px] z-10">
                                  {sIndex + 1}
                                </div>
                                {sIndex < project.architecture.steps.length - 1 && (
                                  <div className="w-[1px] h-full bg-zinc-900 absolute top-4.5 left-2.25 -translate-x-1/2" />
                                )}
                              </div>
                              <div>
                                <h5 className="text-[11px] font-bold text-zinc-300 font-mono">{step.name}</h5>
                                <p className="text-[10px] text-zinc-500 mt-0.5">{step.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Lessons Learned */}
                      <div className="pt-2 border-t border-zinc-900/60">
                        <h4 className="flex items-center gap-1.5 text-xs font-bold text-zinc-300 font-mono tracking-wider mb-2">
                          <Lightbulb className="h-3.5 w-3.5 text-emerald-400" />
                          LESSONS LEARNED
                        </h4>
                        <p className="text-[11px] text-zinc-400 leading-relaxed pl-1">
                          {project.lessons}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Image Preview Overlay Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-12 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative max-w-5xl w-full h-[60vh] md:h-[80vh] rounded-3xl overflow-hidden border border-zinc-800"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={previewImage}
                alt="Project Preview"
                fill
                className="object-contain"
              />
              <button 
                onClick={() => setPreviewImage(null)}
                className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-mono text-zinc-300 cursor-pointer"
              >
                CLOSE [ESC]
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
