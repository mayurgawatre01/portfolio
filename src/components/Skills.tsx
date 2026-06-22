"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Network, Terminal } from "lucide-react";

interface Node {
  id: string;
  name: string;
  layer: number;
  x: number;
  y: number;
  category: string;
  details: string;
}

interface Connection {
  from: string;
  to: string;
}

const nodes: Node[] = [
  // Layer 1: Foundations (Languages / Tools)
  { id: "python", name: "Python", layer: 1, x: 100, y: 60, category: "Language", details: "Core language for ML pipelines, PyTorch modeling, and script automation." },
  { id: "js", name: "JavaScript", layer: 1, x: 100, y: 160, category: "Language", details: "Frontend UI logic, interactivity, and Next.js integrations." },
  { id: "sql", name: "SQL", layer: 1, x: 100, y: 260, category: "Database", details: "Relational modeling, transaction queries, and vector storage integration." },
  { id: "git", name: "Git", layer: 1, x: 100, y: 360, category: "Tool", details: "Version control, branching workflows, and GitHub collaboration." },

  // Layer 2: Core Engineering / Frameworks
  { id: "ml", name: "Machine Learning", layer: 2, x: 400, y: 80, category: "Core", details: "Supervised/Unsupervised models, regression, clustering, and evaluation." },
  { id: "pytorch", name: "PyTorch", layer: 2, x: 400, y: 180, category: "ML Framework", details: "Deep Learning neural nets, CNNs, model optimization, and training loops." },
  { id: "flask", name: "Flask / FastAPI", layer: 2, x: 400, y: 280, category: "Backend", details: "REST API development, asynchronous routing, and model endpoints." },
  { id: "nextjs", name: "Next.js / Tailwind", layer: 2, x: 400, y: 380, category: "Frontend", details: "Server-side rendering, layout optimization, and premium UI styling." },

  // Layer 3: Deployed Systems (Outputs)
  { id: "cropsense", name: "CropSense AI", layer: 3, x: 700, y: 150, category: "Product", details: "Integrated plant diagnostics utilizing PyTorch CNNs & Next.js." },
  { id: "aarogya", name: "Aarogya AI", layer: 3, x: 700, y: 290, category: "Product", details: "RAG medical advisor using vector databases, LLMs & Flask backend." }
];

const connections: Connection[] = [
  // Layer 1 to Layer 2
  { from: "python", to: "ml" },
  { from: "python", to: "pytorch" },
  { from: "python", to: "flask" },
  { from: "js", to: "nextjs" },
  { from: "sql", to: "flask" },
  { from: "sql", to: "aarogya" },
  { from: "git", to: "ml" },
  { from: "git", to: "pytorch" },
  { from: "git", to: "flask" },
  { from: "git", to: "nextjs" },

  // Layer 2 to Layer 3
  { from: "ml", to: "cropsense" },
  { from: "pytorch", to: "cropsense" },
  { from: "flask", to: "cropsense" },
  { from: "flask", to: "aarogya" },
  { from: "nextjs", to: "cropsense" },
  { from: "nextjs", to: "aarogya" }
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Helper to determine if a line should be highlighted
  const isLineHighlighted = (conn: Connection) => {
    if (!hoveredNode) return false;
    // Highlight connection if the hovered node is the sender or receiver
    if (conn.from === hoveredNode || conn.to === hoveredNode) return true;
    
    // Check downstream/upstream connections
    const hoveredObj = nodes.find(n => n.id === hoveredNode);
    if (hoveredObj?.layer === 1) {
      // If hovered language connects to a framework, and that framework connects to the product
      const intermediateFrameworks = connections.filter(c => c.from === hoveredNode).map(c => c.to);
      if (intermediateFrameworks.includes(conn.from) && conn.to === "cropsense") return true;
      if (intermediateFrameworks.includes(conn.from) && conn.to === "aarogya") return true;
    }
    return false;
  };

  const activeNodeDetails = nodes.find(n => n.id === hoveredNode);

  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          SKILLS
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Neural Skill Mapping
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Hover over nodes to explore the compilation, frameworks, and deployment connections of my stack.
      </p>

      <div ref={ref} className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Interactive Neural Network SVG - spanning 7 cols */}
        <div className="lg:col-span-8 overflow-x-auto pb-4 flex justify-center bg-zinc-950/20 rounded-3xl border border-zinc-900 p-6">
          <svg
            width="800"
            height="420"
            viewBox="0 0 800 420"
            className="w-full max-w-[800px] select-none"
          >
            {/* SVG Connections (Lines) */}
            <g>
              {connections.map((conn, index) => {
                const fromNode = nodes.find(n => n.id === conn.from);
                const toNode = nodes.find(n => n.id === conn.to);
                if (!fromNode || !toNode) return null;

                const active = isLineHighlighted(conn);

                return (
                  <g key={index}>
                    <line
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={active ? "#8b5cf6" : "#27272a"}
                      strokeWidth={active ? 1.5 : 1}
                      className="transition-colors duration-300"
                      strokeDasharray={active ? "4 4" : "none"}
                    />
                    {active && (
                      <motion.circle
                        r="3"
                        fill="#a78bfa"
                        animate={{
                          cx: [fromNode.x, toNode.x],
                          cy: [fromNode.y, toNode.y],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      />
                    )}
                  </g>
                );
              })}
            </g>

            {/* SVG Nodes */}
            <g>
              {nodes.map((node) => {
                const isHovered = hoveredNode === node.id;
                
                // Determine if this node is connected to the hovered node
                let isConnected = false;
                if (hoveredNode) {
                  if (node.id === hoveredNode) isConnected = true;
                  else {
                    isConnected = connections.some(
                      c => (c.from === hoveredNode && c.to === node.id) ||
                           (c.to === hoveredNode && c.from === node.id)
                    );
                  }
                }

                return (
                  <g
                    key={node.id}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className="cursor-pointer"
                  >
                    {/* Glowing outer shadow ring */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHovered ? 12 : 8}
                      fill={isHovered ? "rgba(139, 92, 246, 0.2)" : isConnected ? "rgba(59, 130, 246, 0.15)" : "rgba(39, 39, 42, 0.4)"}
                      stroke={isHovered ? "#8b5cf6" : isConnected ? "#3b82f6" : "#27272a"}
                      strokeWidth="1"
                      className="transition-all duration-300"
                    />

                    {/* Core node dot */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHovered ? 5 : 4}
                      fill={isHovered ? "#8b5cf6" : isConnected ? "#3b82f6" : "#52525b"}
                      className="transition-all duration-300"
                    />

                    {/* Text Label */}
                    <text
                      x={node.x}
                      y={node.y - 14}
                      textAnchor="middle"
                      fill={isHovered ? "#ffffff" : isConnected ? "#d4d4d8" : "#71717a"}
                      className="text-[10px] font-mono font-medium tracking-wide transition-colors duration-300"
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Dynamic Detail Panel - spanning 4 cols */}
        <div className="lg:col-span-4 h-full flex flex-col justify-center">
          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/30 p-6 min-h-[220px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 text-zinc-800">
              <Network className="h-10 w-10 stroke-[0.5]" />
            </div>

            {activeNodeDetails ? (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <span className="px-2 py-0.5 rounded border border-violet-500/20 bg-violet-500/5 text-violet-400 font-mono text-[9px] uppercase tracking-wider">
                    {activeNodeDetails.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-2 font-mono">
                    {activeNodeDetails.name}
                  </h3>
                  <p className="mt-4 text-xs text-zinc-400 leading-relaxed">
                    {activeNodeDetails.details}
                  </p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-zinc-900 flex items-center gap-1.5 text-[10px] font-mono text-zinc-500">
                  <Terminal className="h-3 w-3" />
                  <span>NODE STATE: HOVERED</span>
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col h-full justify-between text-zinc-500">
                <div>
                  <span className="px-2 py-0.5 rounded border border-zinc-800 bg-zinc-900/40 font-mono text-[9px] uppercase tracking-wider">
                    COMPILER
                  </span>
                  <h3 className="text-xl font-bold text-zinc-400 mt-2 font-mono">
                    System Mapping
                  </h3>
                  <p className="mt-4 text-xs leading-relaxed">
                    Hover over any node in the neural network graph to inspect stack details, classification categories, and systemic integration paths.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center gap-1.5 text-[10px] font-mono text-zinc-600">
                  <Terminal className="h-3 w-3 animate-pulse" />
                  <span>AWAITING INPUT...</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
