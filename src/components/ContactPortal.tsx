"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Send, CheckCircle2, RefreshCw, Cpu } from "lucide-react";
import Canvas3D from "./Canvas3D";

export default function ContactPortal() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "encrypting" | "connecting" | "transmitting" | "success">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setError("All signal channels must contain data payload.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Relay email address format is invalid.");
      return;
    }

    // Submission progression timers
    setStatus("encrypting");

    setTimeout(() => {
      setStatus("connecting");
    }, 900);

    setTimeout(() => {
      setStatus("transmitting");
    }, 1800);

    setTimeout(() => {
      setStatus("success");
    }, 2800);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", message: "" });
    setStatus("idle");
    setError(null);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* 3D background */}
      <Canvas3D mode="network" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          CONTACT
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Neural Relay Portal
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Send an encrypted payload transmission to connect with Mayur's terminal lab.
      </p>

      {/* Glass Card Portal */}
      <div ref={ref} className="mt-16 max-w-2xl mx-auto">
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950/20 backdrop-blur-xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 p-4 flex gap-4 text-zinc-900 pointer-events-none select-none">
            <Cpu className="h-12 w-12 stroke-[0.3]" />
          </div>

          <div className="flex justify-between items-center pb-4 border-b border-zinc-900/80 mb-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
              <span className="font-mono text-[9px] text-zinc-500 tracking-wider">PORTAL ACTIVE // CHANNEL: SECURED</span>
            </div>
            <span className="font-mono text-[9px] text-zinc-600 font-bold">TLS 1.3</span>
          </div>

          <AnimatePresence mode="wait">
            {status === "idle" && (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Inputs Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider pl-1">
                      Sender Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="eg. John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-900 bg-black/40 text-xs md:text-sm text-zinc-200 placeholder:text-zinc-700 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all font-mono"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider pl-1">
                      Relay Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="eg. contact@agency.ai"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-900 bg-black/40 text-xs md:text-sm text-zinc-200 placeholder:text-zinc-700 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all font-mono"
                    />
                  </div>
                </div>

                {/* Message Area */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider pl-1">
                    Payload Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe role specifications, project details, or inquiry telemetry logs..."
                    className="w-full px-4 py-3 rounded-xl border border-zinc-900 bg-black/40 text-xs md:text-sm text-zinc-200 placeholder:text-zinc-700 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all resize-none font-mono leading-relaxed"
                  />
                </div>

                {/* Error Box */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 rounded-xl border border-rose-900/30 bg-rose-950/10 text-rose-500 text-xs font-mono"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-100 hover:bg-zinc-250 text-black font-semibold text-xs md:text-sm transition-colors cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  Transmit Payload
                </button>
              </motion.form>
            )}

            {/* Loader Steps */}
            {status === "encrypting" && (
              <LoadingState key="encrypting" text="Encrypting payload vectors..." desc="Converting string arrays to binary cryptographic slices." />
            )}

            {status === "connecting" && (
              <LoadingState key="connecting" text="Connecting to relay channels..." desc="Locating active SSH handshake sockets." />
            )}

            {status === "transmitting" && (
              <LoadingState key="transmitting" text="Transmitting package logs (100%)..." desc="Broadcasting secure stream signal." />
            )}

            {/* Success state */}
            {status === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8 flex flex-col items-center justify-center"
              >
                <div className="h-12 w-12 rounded-full border border-emerald-500/20 bg-emerald-500/5 flex items-center justify-center text-emerald-400 mb-6">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white font-mono">Relay Confirmed</h3>
                <p className="mt-2 text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed font-sans">
                  Your message has been secure-tunneled. A package confirmation will be dispatched to your inbox shortly.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-900 bg-zinc-950/40 hover:bg-zinc-900/60 hover:border-zinc-800 text-[10px] font-mono text-zinc-400 cursor-pointer transition-all"
                >
                  <RefreshCw className="h-3 w-3" />
                  Open New Channel
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function LoadingState({ text, desc }: { text: string; desc: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="text-center py-12 flex flex-col items-center justify-center font-mono"
    >
      <div className="flex justify-center items-center gap-1.5 mb-6">
        <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.3s]" />
        <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.15s]" />
        <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce" />
      </div>
      <h3 className="text-xs font-semibold text-zinc-300">{text}</h3>
      <p className="mt-2 text-[9px] text-zinc-500 max-w-xs leading-relaxed">{desc}</p>
    </motion.div>
  );
}
