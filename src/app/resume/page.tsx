"use client";

import { useEffect } from "react";
import { ArrowLeft, Printer, Mail, Phone, Globe } from "lucide-react";
import Link from "next/link";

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

export default function ResumePage() {
  useEffect(() => {
    // Check if auto-print query parameter is present
    const params = new URLSearchParams(window.location.search);
    if (params.get("print") === "true") {
      const timer = setTimeout(() => {
        window.print();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#070a13] text-zinc-100 font-sans antialiased py-8 px-4 sm:px-6 md:py-16">
      {/* Print styles override */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          .no-print {
            display: none !important;
          }
          .print-container {
            background: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
            max-width: 100% !important;
            box-shadow: none !important;
            border: none !important;
          }
          .print-text-dark {
            color: #111827 !important;
          }
          .print-text-muted {
            color: #4b5563 !important;
          }
          .print-border {
            border-color: #e5e7eb !important;
          }
          .resume-section {
            page-break-inside: avoid;
          }
        }
      `}</style>

      {/* Floating Navigation Controls - Hidden on print */}
      <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center no-print">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>BACK TO PORTFOLIO</span>
        </Link>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-xs transition-colors cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          <span>PRINT / SAVE PDF</span>
        </button>
      </div>

      {/* Main Resume Container */}
      <main className="max-w-4xl mx-auto bg-zinc-950/40 border border-zinc-900 shadow-2xl rounded-3xl p-8 md:p-12 print-container print-text-dark">
        {/* Header Block */}
        <header className="border-b border-zinc-900/60 pb-8 print-border">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white print-text-dark">
                Mayur Gawatre
              </h1>
              <p className="text-emerald-400 font-mono text-sm md:text-md mt-2 font-semibold">
                AI/ML Engineer & Full Stack Developer
              </p>
            </div>
            
            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs font-mono text-zinc-400 print-text-muted">
              <a href="mailto:mayur61771@gmail.com" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                <Mail className="h-3.5 w-3.5 text-zinc-500 no-print" />
                <span>mayur61771@gmail.com</span>
              </a>
              <a href="tel:+919657849610" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                <Phone className="h-3.5 w-3.5 text-zinc-500 no-print" />
                <span>+91 9657849610</span>
              </a>
              <a href="https://github.com/mayurgawatre01" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                <GithubIcon className="h-3.5 w-3.5 text-zinc-500 no-print" />
                <span>github.com/mayurgawatre01</span>
              </a>
              <a href="https://linkedin.com/in/mayur-gawatre" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                <LinkedinIcon className="h-3.5 w-3.5 text-zinc-500 no-print" />
                <span>linkedin.com/in/mayur-gawatre</span>
              </a>
              <span className="flex items-center gap-2 sm:col-span-2 text-[10px] text-zinc-500 print-text-muted">
                <Globe className="h-3.5 w-3.5 text-zinc-500 no-print" />
                <span>Pune, Maharashtra, India</span>
              </span>
            </div>
          </div>
        </header>

        {/* Summary Section */}
        <section className="resume-section py-8 border-b border-zinc-900/60 print-border">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print-text-muted mb-4 font-bold">
            Summary
          </h2>
          <p className="text-zinc-300 text-sm leading-relaxed print-text-dark">
            AI/ML engineering student building deployed full-stack applications using Python, Flask and AI APIs. 
            Interested in software engineering, product development, and applied AI.
          </p>
        </section>

        {/* Education Section */}
        <section className="resume-section py-8 border-b border-zinc-900/60 print-border">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print-text-muted mb-4 font-bold">
            Education
          </h2>
          <div className="flex justify-between items-start flex-wrap gap-2 text-sm">
            <div>
              <h3 className="font-bold text-white print-text-dark text-base">
                PES Modern College of Engineering, Pune
              </h3>
              <p className="text-zinc-400 print-text-muted mt-1">
                Bachelor of Engineering — Artificial Intelligence and Machine Learning
              </p>
              <p className="text-xs font-mono text-zinc-500 print-text-muted mt-1">
                CGPA: 8.01 / 10
              </p>
            </div>
            <div className="text-right text-xs font-mono text-zinc-500 print-text-muted">
              2023 – 2027
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="resume-section py-8 border-b border-zinc-900/60 print-border">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print-text-muted mb-4 font-bold">
            Experience
          </h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-start flex-wrap gap-2 text-sm mb-2">
                <div>
                  <h3 className="font-bold text-white print-text-dark text-base">
                    Data Analyst Intern
                  </h3>
                  <p className="text-emerald-400 font-mono text-xs mt-1">
                    ThynkTech India
                  </p>
                </div>
                <div className="text-right text-xs font-mono text-zinc-500 print-text-muted">
                  Jan 2026 – Apr 2026
                </div>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-zinc-300 text-sm print-text-dark">
                <li>Worked on data preprocessing and exploratory data analysis (EDA) workflows.</li>
                <li>Built reports and extracted actionable insights from structured datasets.</li>
                <li>Leveraged Python tools and dashboard concepts to visualize key metrics.</li>
                <li>Participated in remote collaboration and agile project execution.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="resume-section py-8 border-b border-zinc-900/60 print-border">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print-text-muted mb-4 font-bold">
            Projects
          </h2>
          <div className="space-y-8">
            {/* VitaCure */}
            <div>
              <div className="flex justify-between items-start flex-wrap gap-2 text-sm mb-2">
                <div>
                  <h3 className="font-bold text-white print-text-dark text-base">
                    VitaCure — AI-Powered Healthcare Platform
                  </h3>
                  <p className="text-zinc-400 print-text-muted text-xs font-mono mt-1">
                    Python • Flask • SQLite • OpenRouter • REST API
                  </p>
                </div>
                <div className="text-right text-xs font-mono text-emerald-400 font-semibold">
                  <a href="https://github.com/mayurgawatre01/AarogyaAI" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GitHub: AarogyaAI
                  </a>
                </div>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-zinc-300 text-sm print-text-dark">
                <li>Built a full-stack healthcare application supporting patient and doctor communication workflows.</li>
                <li>Integrated AI symptom analysis and structured medical recommendations via OpenRouter.</li>
                <li>Implemented automated patient PDF report generation and dashboard patient diagnostics management.</li>
                <li>Developed appointment scheduling and consultation support features.</li>
              </ul>
            </div>

            {/* CropSense */}
            <div>
              <div className="flex justify-between items-start flex-wrap gap-2 text-sm mb-2">
                <div>
                  <h3 className="font-bold text-white print-text-dark text-base">
                    CropSense — Smart Agriculture Analytics Platform
                  </h3>
                  <p className="text-zinc-400 print-text-muted text-xs font-mono mt-1">
                    Python • Flask • Machine Learning • SQLite
                  </p>
                </div>
                <div className="text-right text-xs font-mono text-emerald-400 font-semibold">
                  <a href="https://github.com/mayurgawatre01/CropSense" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GitHub: CropSense
                  </a>
                </div>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-zinc-300 text-sm print-text-dark">
                <li>Built an agriculture analytics platform for crop recommendation and yield estimation.</li>
                <li>Implemented structured dashboard analytics and logging/reporting workflows for farmers.</li>
                <li>Added smart fertilizer recommendation models and utility tools.</li>
                <li>Integrated local AI-assisted agriculture prediction features with server deployment flow.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="resume-section py-8 border-b border-zinc-900/60 print-border">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print-text-muted mb-4 font-bold">
            Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
            <div>
              <p className="text-zinc-400 print-text-muted font-semibold"><span className="text-white print-text-dark font-bold font-mono text-xs">LANGUAGES:</span> Python, JavaScript, SQL</p>
            </div>
            <div>
              <p className="text-zinc-400 print-text-muted font-semibold"><span className="text-white print-text-dark font-bold font-mono text-xs">FRONTEND:</span> HTML, CSS, Tailwind CSS, React.js</p>
            </div>
            <div>
              <p className="text-zinc-400 print-text-muted font-semibold"><span className="text-white print-text-dark font-bold font-mono text-xs">BACKEND & API:</span> Flask, REST APIs, OpenRouter, Gemini API</p>
            </div>
            <div>
              <p className="text-zinc-400 print-text-muted font-semibold"><span className="text-white print-text-dark font-bold font-mono text-xs">DATABASE:</span> SQLite, MySQL, SQL</p>
            </div>
            <div>
              <p className="text-zinc-400 print-text-muted font-semibold"><span className="text-white print-text-dark font-bold font-mono text-xs">TOOLS:</span> Git, GitHub, VS Code, Power BI, Render, Vercel</p>
            </div>
            <div>
              <p className="text-zinc-400 print-text-muted font-semibold"><span className="text-white print-text-dark font-bold font-mono text-xs">CORE CS:</span> OOP, DBMS, Computer Networks, Operating Systems</p>
            </div>
          </div>
        </section>

        {/* Open Source Section */}
        <section className="resume-section pt-8">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-400 print-text-muted mb-4 font-bold">
            Open Source
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-zinc-300 text-sm print-text-dark">
            <li>Actively building contribution history through open-source software on GitHub.</li>
            <li>Working on documentation patches, pull requests, and deployment pipeline improvements.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
