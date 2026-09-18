"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function About() {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Reveal Heading
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50, rotateX: -45, z: -100 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          z: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );

      // Reveal paragraphs with stagger
      const paragraphs = textRef.current?.querySelectorAll("p");
      if (paragraphs) {
        gsap.fromTo(
          paragraphs,
          { opacity: 0, x: -30, filter: "blur(5px)" },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 1,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 65%",
            },
          }
        );
      }

      // Reveal Pillars
      const pillars = containerRef.current?.querySelectorAll(".pillar-item");
      if (pillars) {
        gsap.fromTo(
          pillars,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 55%",
            },
          }
        );
      }

      // floating badge
      gsap.fromTo(
        badgeRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: "elastic.out(1, 0.7)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 50%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center px-6 md:px-16 lg:px-24 py-32 z-10 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Editorial Philosophy */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-[#00F5D4] cyan-glow" />
            <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#00F5D4] cyan-text-glow">
              01 / WE ARE SHARPWAVE
            </span>
          </div>

          <h2
            ref={headingRef}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F5F5F5] leading-[1.05] mb-8 perspective-[800px]"
          >
            Creativity <br />
            through <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8A8A8A] to-[#00F5D4] font-light italic">structure</span>.
          </h2>

          <div ref={textRef} className="space-y-6 text-[#8A8A8A] font-body text-base md:text-lg leading-relaxed max-w-xl">
            <p>
              We craft digital experiences that are sharp in thought and fluid in execution. Our work blends strategy, design, technology, and motion into unified digital products.
            </p>
            <p className="text-sm md:text-base text-[#5F5F5F]">
              By anchoring dynamic 3D visuals to robust software architectures, we create memorable digital spaces that elevate ambitious brands beyond the ordinary.
            </p>
          </div>

          {/* Core Pillars */}
          <div className="grid grid-cols-2 gap-6 mt-12 pt-8 border-t border-white/[0.08]">
            <div className="pillar-item p-4 glass-panel border border-[#00F5D4]/10 hover:border-[#00F5D4]/40 transition-colors duration-300">
              <span className="font-mono text-xs text-[#00F5D4] block mb-1">
                // 01 PRECISION
              </span>
              <p className="text-xs text-[#8A8A8A]">
                Architectural code, sub-millisecond execution, flawless responsive geometry.
              </p>
            </div>
            <div className="pillar-item p-4 glass-panel border border-[#00F5D4]/10 hover:border-[#00F5D4]/40 transition-colors duration-300">
              <span className="font-mono text-xs text-[#00F5D4] block mb-1">
                // 02 FLUIDITY
              </span>
              <p className="text-xs text-[#8A8A8A]">
                Cinematic transitions, procedural physics, interactive narrative flow.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Transparent viewport area reserved for 3D CubeField */}
        <div className="lg:col-span-6 h-[400px] lg:h-[550px] relative pointer-events-none flex items-center justify-center">
          {/* Subtle architectural coordinates badge */}
          <div
            ref={badgeRef}
            className="absolute bottom-4 right-4 p-4 glass-panel border border-[#00F5D4]/20 text-right backdrop-blur-xl cyan-glow"
          >
            <span className="text-[10px] font-mono text-[#00F5D4] block animate-pulse-slow">
              GEOMETRY FIELD // ACTIVE
            </span>
            <span className="text-[9px] font-mono text-[#8A8A8A]">
              GRID: 16x16 PROCEDURAL MESH
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
