"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { setIntroComplete } from "@/lib/hooks/useScrollProgress";

export function LoadingScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !logoRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIntroComplete(true);
          setHidden(true);
        },
      });

      // 0.0s - 0.4s: Initial fade in with wide letter spacing
      tl.fromTo(
        logoRef.current,
        { opacity: 0, letterSpacing: "0.8em" },
        { opacity: 1, letterSpacing: "0.4em", duration: 0.8, ease: "power2.out" }
      )
        // 0.8s - 1.3s: Letters compress slightly and cyan laser scanline sweeps
        .to(logoRef.current, {
          letterSpacing: "0.25em",
          color: "#F5F5F5",
          duration: 0.6,
          ease: "power3.inOut",
        })
        .fromTo(
          lineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.6, ease: "expo.out" },
          "-=0.4"
        )
        // 1.4s - 2.0s: Reveal screen wiping upwards
        .to(lineRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        })
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "expo.inOut",
        });
    });

    return () => ctx.revert();
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center pointer-events-none select-none"
    >
      <div className="relative flex flex-col items-center">
        {/* Monogram / Top mark */}
        <div className="mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] animate-pulse" />
          <span className="text-[10px] tracking-[0.3em] font-mono uppercase text-[#5F5F5F]">
            INITIALIZING
          </span>
        </div>

        {/* Animated Brand Typography */}
        <div
          ref={logoRef}
          className="font-display text-2xl md:text-4xl font-bold uppercase tracking-[0.6em] text-[#E0E0E0]"
        >
          SHARPWAVE
        </div>

        {/* Cyan Scanline */}
        <div
          ref={lineRef}
          className="w-48 h-[1px] bg-gradient-to-r from-transparent via-[#00F5D4] to-transparent mt-4 transform origin-center shadow-[0_0_12px_#00F5D4]"
        />

        {/* Tagline */}
        <p className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#8A8A8A] mt-6 opacity-60">
          Precision Meets Motion
        </p>
      </div>
    </div>
  );
}
