import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import SkillsInteractive from "@/components/SkillsInteractive";
import Timeline from "@/components/Timeline";
import GitHubSection from "@/components/GitHubSection";
import EngineeringMetrics from "@/components/EngineeringMetrics";
import CommandCenter from "@/components/CommandCenter";
import ContactRelay from "@/components/ContactRelay";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0b1020] text-zinc-100 flex flex-col items-center">
      {/* Background Radial Grid */}
      <div className="absolute inset-0 radial-grid pointer-events-none -z-35" />
      
      <main className="w-full flex flex-col items-center">
        <Hero />
        <About />
        <Projects />
        <EngineeringMetrics />
        <Timeline />
        <SkillsInteractive />
        <GitHubSection />
        <CommandCenter />
        <ContactRelay />
      </main>
      
      {/* Footer */}
      <footer className="w-full py-12 text-center text-zinc-600 text-xs font-mono border-t border-zinc-900/50 max-w-7xl mx-auto mt-16 px-6 bg-[#0b1020]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>&copy; 2026 MAYUR GAWATRE. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-4 text-[10px] text-zinc-500 font-semibold">
            <span>BUILT WITH: NEXT.JS 15 • FRAMER MOTION • VERCEL</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
