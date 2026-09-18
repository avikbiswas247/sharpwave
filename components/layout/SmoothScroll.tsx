"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { globalScrollState, notifyScrollListeners, type SectionKey } from "@/lib/hooks/useScrollProgress";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 2.0,
    });

    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", (e) => {
      ScrollTrigger.update();

      const scrollY = e.scroll;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const normalized = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

      globalScrollState.progress = normalized;

      // Determine active section based on scroll progress
      let currentSection: SectionKey = "hero";
      if (normalized < 0.18) currentSection = "hero";
      else if (normalized < 0.32) currentSection = "about";
      else if (normalized < 0.48) currentSection = "services";
      else if (normalized < 0.65) currentSection = "portfolio";
      else if (normalized < 0.80) currentSection = "process";
      else if (normalized < 0.90) currentSection = "metrics";
      else if (normalized < 0.96) currentSection = "testimonials";
      else currentSection = "contact";

      if (globalScrollState.activeSection !== currentSection) {
        globalScrollState.activeSection = currentSection;
        notifyScrollListeners();
      }
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}
