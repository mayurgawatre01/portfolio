"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, FileText, Printer, Check, Copy, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function RecruiterHub() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <section className="relative py-12 px-6 max-w-5xl mx-auto w-full z-10">
      {/* Background soft green highlight */}
      <div className="absolute inset-0 rounded-3xl bg-emerald-500/[0.02] border border-emerald-500/10 pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between p-6 md:p-8">
        {/* Left Side: Context Summary */}
        <div className="flex-1 space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
            Recruiter Quick Hub
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Looking for a fast evaluation?
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-lg">
            Skip the scrolling. Get instant access to my verified credentials, project summaries, and one-click contact relays.
          </p>
          
          <div className="flex flex-wrap gap-4 text-xs font-mono text-zinc-500">
            <span>📍 Pune, MH</span>
            <span>•</span>
            <span>🎓 B.E. Artificial Intelligence & Machine Learning</span>
            <span>•</span>
            <span>💼 Data Analyst Intern</span>
          </div>
        </div>

        {/* Right Side: Quick Action Panel */}
        <div className="w-full md:w-auto flex flex-col sm:flex-row md:flex-col gap-3 min-w-[280px]">
          {/* Main CTAs */}
          <Link
            href="/resume"
            className="group flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-semibold text-xs transition-all hover:bg-zinc-200 cursor-pointer animate-pulse"
          >
            <FileText className="h-4 w-4" />
            <span>View Web Resume</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            href="/resume?print=true"
            target="_blank"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900/60 hover:border-zinc-700 text-zinc-300 font-semibold text-xs transition-all cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save PDF</span>
          </Link>

          {/* Quick Contact Relays */}
          <div className="grid grid-cols-2 gap-2 mt-1">
            <button
              onClick={() => copyToClipboard("mayur61771@gmail.com", "email")}
              className="relative flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-zinc-900 bg-zinc-950/20 hover:bg-zinc-900/30 hover:border-zinc-800 text-zinc-400 hover:text-zinc-200 text-[10px] font-mono transition-all cursor-pointer"
            >
              {copiedText === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5 text-zinc-500" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <button
              onClick={() => copyToClipboard("+919657849610", "phone")}
              className="relative flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-zinc-900 bg-zinc-950/20 hover:bg-zinc-900/30 hover:border-zinc-800 text-zinc-400 hover:text-zinc-200 text-[10px] font-mono transition-all cursor-pointer"
            >
              {copiedText === "phone" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Phone className="h-3.5 w-3.5 text-zinc-500" />
                  <span>Copy Phone</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
