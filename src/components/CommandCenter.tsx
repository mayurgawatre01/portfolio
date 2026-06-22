"use client";

import React, { useRef, useState, useEffect } from "react";
import { Terminal, CornerDownLeft, Command } from "lucide-react";

interface LogLine {
  text: string;
  type: "input" | "system" | "success" | "error" | "info";
}

export default function CommandCenter() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState<LogLine[]>([
    { text: "Mayur Command Center [Version 1.0.0]", type: "system" },
    { text: "Type 'help' to review navigation controls or search channels.", type: "system" },
  ]);

  const focusTerminal = () => {
    if (inputRef.current) inputRef.current.focus();
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = inputValue.trim();
    if (!cleanInput) return;

    const newHistory = [...history, { text: `> ${cleanInput}`, type: "input" as const }];
    setInputValue("");

    const cmd = cleanInput.toLowerCase();

    // Scroll helper
    const scrollToSection = (id: string, name: string) => {
      const el = document.getElementById(id);
      if (el) {
        newHistory.push({ text: `Navigating to ${name} section...`, type: "success" });
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        newHistory.push({ text: `Target section ${name} not found.`, type: "error" });
      }
    };

    switch (cmd) {
      case "help":
        newHistory.push({ text: "Available commands:", type: "info" });
        newHistory.push({ text: "  about       - Scroll to About profile section", type: "info" });
        newHistory.push({ text: "  projects    - Scroll to Deployed Projects", type: "info" });
        newHistory.push({ text: "  skills      - Scroll to Skillset matrix", type: "info" });
        newHistory.push({ text: "  stats       - Scroll to Live metrics", type: "info" });
        newHistory.push({ text: "  contact     - Scroll to Contact relays", type: "info" });
        newHistory.push({ text: "  cropsense   - Open CropSense repository details", type: "info" });
        newHistory.push({ text: "  vitacure    - Open VitaCure repository details", type: "info" });
        newHistory.push({ text: "  resume      - Dispatched resume download relay", type: "info" });
        newHistory.push({ text: "  github      - Open GitHub developer profile", type: "info" });
        newHistory.push({ text: "  linkedin    - Open LinkedIn profile link", type: "info" });
        newHistory.push({ text: "  clear       - Flush terminal history logs", type: "info" });
        break;

      case "about":
        scrollToSection("about", "About");
        break;

      case "projects":
        scrollToSection("projects", "Projects");
        break;

      case "skills":
        scrollToSection("skills", "Skills");
        break;

      case "stats":
        scrollToSection("stats", "Metrics");
        break;

      case "contact":
        scrollToSection("contact", "Contact");
        break;

      case "cropsense":
      case "farmos":
        newHistory.push({ text: "Redirecting to https://github.com/mayurgawatre01/CropSense", type: "success" });
        window.open("https://github.com/mayurgawatre01/CropSense", "_blank");
        break;

      case "vitacure":
      case "arogya":
      case "aarogyaai":
        newHistory.push({ text: "Redirecting to https://github.com/mayurgawatre01/AarogyaAI", type: "success" });
        window.open("https://github.com/mayurgawatre01/AarogyaAI", "_blank");
        break;

      case "github":
        newHistory.push({ text: "Redirecting to GitHub profile...", type: "success" });
        window.open("https://github.com/mayurgawatre01", "_blank");
        break;

      case "linkedin":
        newHistory.push({ text: "Redirecting to LinkedIn profile...", type: "success" });
        window.open("https://linkedin.com/in/mayur-gawatre", "_blank");
        break;

      case "resume":
        newHistory.push({ text: "Opening resume document...", type: "success" });
        window.open("/resume.pdf", "_blank");
        break;

      case "clear":
        setHistory([]);
        return;

      default:
        newHistory.push({ text: `Command not found: ${cleanInput}. Type 'help' for options.`, type: "error" });
    }

    setHistory(newHistory);
  };

  return (
    <section id="terminal" className="relative py-24 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          CONSOLE
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center font-sans">
        Command Center Navigation
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Input control variables to scroll navigate through layout sections and database nodes.
      </p>

      {/* Terminal emulator box */}
      <div className="mt-16 max-w-3xl mx-auto rounded-2xl border border-zinc-900 bg-black/60 backdrop-blur-xl shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="flex justify-between items-center px-5 py-3.5 border-b border-zinc-900/80 bg-zinc-950/60">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/30 border border-red-500/20" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/30 border border-yellow-500/20" />
            <div className="h-3 w-3 rounded-full bg-green-500/30 border border-emerald-500/20" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
            <Terminal className="h-3.5 w-3.5" />
            <span>Bash - mayur@telemetry</span>
          </div>
          <div className="w-12" />
        </div>

        {/* Text Area */}
        <div
          onClick={focusTerminal}
          className="h-72 overflow-y-auto p-6 font-mono text-xs md:text-sm flex flex-col gap-2.5 cursor-text text-zinc-300 select-text"
        >
          {history.map((line, idx) => {
            let color = "text-zinc-300";
            if (line.type === "system") color = "text-zinc-500";
            if (line.type === "success") color = "text-emerald-400";
            if (line.type === "error") color = "text-rose-500";
            if (line.type === "info") color = "text-sky-400";

            return (
              <div key={idx} className={color}>
                {line.text}
              </div>
            );
          })}

          {/* Form input */}
          <form onSubmit={handleCommandSubmit} className="flex items-center">
            <span className="text-emerald-500 mr-2">mayur@console:~$</span>
            <input
              ref={inputRef}
              type="text"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-zinc-100 p-0 m-0 caret-transparent focus:ring-0"
            />
            <span className="relative left-0 right-0 flex-none">
              {/* Fake cursor simulation */}
              <span className="absolute -left-[calc(100%-6px)] bottom-[1px] w-1.5 h-3.5 bg-emerald-400 animate-pulse pointer-events-none" />
            </span>
            <button type="submit" className="hidden">
              <CornerDownLeft className="h-3 w-3" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
