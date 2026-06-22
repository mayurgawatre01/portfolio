"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface IntroScrollProps {
  onComplete: () => void;
}

export default function IntroScroll({ onComplete }: IntroScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Automatic auto-scroll sequences
    const t1 = setTimeout(() => {
      const height = window.innerHeight;
      container.scrollTo({ top: height, behavior: "smooth" });
    }, 2000); // 1.5s display + fade buffer

    const t2 = setTimeout(() => {
      const height = window.innerHeight;
      container.scrollTo({ top: height * 2, behavior: "smooth" });
    }, 4000); // 1.5s display + buffer

    const t3 = setTimeout(() => {
      const height = window.innerHeight;
      container.scrollTo({ top: height * 3, behavior: "smooth" });
    }, 6600); // 2.0s display + buffer

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const height = window.innerHeight;
      const current = Math.round(scrollTop / height);
      setActiveSection(current);

      // Scrolled past Section 3 -> transition
      if (scrollTop >= height * 2.5) {
        onComplete();
      }
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      container.removeEventListener("scroll", handleScroll);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 h-screen w-screen bg-black overflow-y-scroll snap-y snap-mandatory scroll-smooth select-none scrollbar-none"
    >
      {/* Slide 1: Build */}
      <div className="h-screen w-full flex items-center justify-center snap-start snap-always bg-black">
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={activeSection === 0 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-7xl font-bold tracking-tight text-white font-mono"
        >
          Build.
        </motion.h1>
      </div>

      {/* Slide 2: Improve */}
      <div className="h-screen w-full flex items-center justify-center snap-start snap-always bg-black">
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={activeSection === 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-7xl font-bold tracking-tight text-white font-mono"
        >
          Improve.
        </motion.h1>
      </div>

      {/* Slide 3: Deploy */}
      <div className="h-screen w-full flex items-center justify-center snap-start snap-always bg-black">
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={activeSection === 2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-7xl font-bold tracking-tight text-emerald-500 font-mono"
        >
          Deploy.
        </motion.h1>
      </div>

      {/* Slide 4: Transition container */}
      <div className="h-screen w-full bg-black snap-start snap-always" />
    </div>
  );
}
