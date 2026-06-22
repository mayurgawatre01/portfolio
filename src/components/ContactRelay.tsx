"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Mail, Copy, Check, ExternalLink } from "lucide-react";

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

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ContactRelay() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("mayur61771@gmail.com");
    setCopied(true);
    setToast(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
    setTimeout(() => {
      setToast(false);
    }, 3000);
  };

  const contacts = [
    {
      name: "Email Address",
      value: "mayur61771@gmail.com",
      icon: Mail,
      action: copyEmail,
      actionLabel: "Copy to Clipboard",
      color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
      isCopy: true
    },
    {
      name: "LinkedIn Portal",
      value: "linkedin.com/in/mayur-gawatre",
      icon: LinkedinIcon,
      action: () => window.open("https://linkedin.com/in/mayur-gawatre", "_blank"),
      actionLabel: "Open Connection",
      color: "text-blue-400 border-blue-500/20 bg-blue-500/5",
      isCopy: false
    },
    {
      name: "GitHub Profile",
      value: "github.com/mayurgawatre01",
      icon: GithubIcon,
      action: () => window.open("https://github.com/mayurgawatre01", "_blank"),
      actionLabel: "Open Repositories",
      color: "text-purple-400 border-purple-500/20 bg-purple-500/5",
      isCopy: false
    }
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 max-w-7xl mx-auto w-full z-10 border-t border-zinc-900/50">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="h-[1px] w-8 bg-zinc-800" />
        <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
          CONTACT
        </span>
        <span className="h-[1px] w-8 bg-zinc-800" />
      </div>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white text-center">
        Contact Relays
      </h2>
      <p className="mt-4 text-center text-zinc-400 max-w-md mx-auto text-sm">
        Initiate a connection session through direct email copy or social redirects.
      </p>

      {/* Contact Grid */}
      <div
        ref={ref}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto"
      >
        {contacts.map((contact, idx) => {
          const Icon = contact.icon;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={contact.action}
              className="flex flex-col justify-between rounded-2xl border border-zinc-900 bg-zinc-950/20 p-5 hover:border-zinc-800 transition-colors duration-300 min-h-[160px] cursor-pointer group"
            >
              <div className="flex justify-between items-start">
                <div className={`h-8 w-8 rounded-lg border flex items-center justify-center ${contact.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                {contact.isCopy ? (
                  <button className="text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                ) : (
                  <ExternalLink className="h-4 w-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                )}
              </div>

              <div className="mt-6 text-left">
                <span className="block text-[8px] font-mono text-zinc-500 tracking-wider">
                  {contact.name.toUpperCase()}
                </span>
                <span className="block mt-1 text-sm font-bold text-white font-mono truncate">
                  {contact.value}
                </span>
                <span className="block mt-2 text-[9px] font-mono text-zinc-600 group-hover:text-emerald-500 transition-colors">
                  {contact.actionLabel.toUpperCase()} &rarr;
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl border border-emerald-500/20 bg-zinc-950/90 text-zinc-200 text-xs font-mono flex items-center gap-2 shadow-2xl backdrop-blur-md"
          >
            <Check className="h-4 w-4 text-emerald-400" />
            <span>Email copied to clipboard relay!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
