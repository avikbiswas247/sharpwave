"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleContainerRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const labRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.2 });

      const titleChars = titleContainerRef.current?.querySelectorAll('.char');

      if (titleChars) {
        tl.fromTo(
          titleChars,
          { opacity: 0, y: 100, rotateX: -90, z: -200 },
          { opacity: 1, y: 0, rotateX: 0, z: 0, duration: 1.4, stagger: 0.05, ease: "power4.out" }
        );
      }

      tl.fromTo(
        labRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 1.0, ease: "power3.out" },
        "-=1.0"
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20, filter: "blur(10px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power3.out" },
          "-=0.9"
        )
        .fromTo(
          [tagRef.current, scrollRef.current],
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 1.0, stagger: 0.2, ease: "power2.out" },
          "-=0.5"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const title = "SharpWave";

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col justify-between px-6 md:px-16 lg:px-24 pt-28 pb-12 z-10 pointer-events-none select-none"
    >
      {/* Left Vertical Label (-90 deg) */}
      <div
        ref={tagRef}
        className="hidden md:flex absolute -left-14 top-1/2 -translate-y-1/2 items-center gap-3 origin-center -rotate-90 pointer-events-auto bg-black/60 px-0 py-1.5 border border-white/[0.12] rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(0,245,212,0.1)]"
      >
        <span className="w-2 h-2 rounded-full bg-[#00F5D4] cyan-glow" />
        <span className="w-6 h-[1px] bg-[#00F5D4]/60" />
        <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#F5F5F5] font-semibold whitespace-nowrap">
          CREATIVE TECHNOLOGY AGENCY
        </span>
      </div>

      {/* Main Hero Content (Left / Center-Left) */}
      <div className="max-w-5xl my-auto mt-24 md:mt-auto pl-0 md:pl-8 pointer-events-auto">
        <div
          ref={labRef}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#00F5D4]/[0.06] border border-[#00F5D4]/30 rounded-full mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(0,245,212,0.15)] transition-all duration-300"
        >
          <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse cyan-glow" />
          <span className="text-xs md:text-sm font-mono tracking-[0.25em] uppercase text-white font-semibold cyan-text-glow">
            CREATIVE TECHNOLOGY AGENCY
          </span>
          <span className="text-[#00F5D4]/40 font-mono text-xs hidden sm:inline">•</span>
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#A1A1AA] hidden sm:inline">
            DIGITAL LABORATORY
          </span>
        </div>

        <h1
          ref={titleContainerRef}
          className="font-display font-bold uppercase tracking-[-0.03em] text-[clamp(4.2rem,11.5vw,11.5rem)] leading-[0.85] mb-6 flex overflow-visible perspective-[1000px]"
        >
          {title.split('').map((char, index) => (
            <span
              key={index}
              className="char inline-block text-transparent bg-clip-text bg-gradient-to-b from-white via-[#EFEFEF] to-[#5F5F5F]"
              style={{ transformOrigin: 'bottom center' }}
            >
              {char}
            </span>
          ))}
        </h1>

        <p
          ref={subtitleRef}
          className="font-body text-xl md:text-2xl lg:text-3xl text-[#A1A1AA] font-light max-w-2xl leading-snug tracking-tight"
        >
          A premier <span className="text-white font-medium">Creative Agency</span> where precision <span className="text-[#00F5D4] font-normal cyan-text-glow">meets motion</span>.
        </p>
      </div>

      {/* Bottom Row: Metadata & Scroll Indicator */}
      <div className="flex items-end justify-between w-full pt-8 border-t border-white/[0.06] pl-0 md:pl-8 pointer-events-auto">
        <div className="hidden sm:block">
          <p className="text-[11px] font-mono text-[#7F7F7F] tracking-widest uppercase mb-1">
            ARCHITECTURAL GEOMETRY & COMPUTATIONAL DYNAMICS
          </p>
          <p className="text-[10px] font-mono text-[#4F4F4F] tracking-wider mt-0.5">
            LONDON • SF • TOKYO
          </p>
        </div>

        {/* Scroll Indicator */}
        <div
          ref={scrollRef}
          className="flex flex-col items-center gap-4 cursor-pointer group"
          onClick={() => {
            document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
          }}
          data-cursor="SCROLL"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#8A8A8A] group-hover:text-[#00F5D4] transition-colors duration-500 group-hover:cyan-text-glow">
            SCROLL
          </span>
          <div className="w-[1px] h-12 bg-white/[0.15] relative overflow-hidden group-hover:bg-white/[0.25] transition-colors duration-500">
            <div className="w-full h-1/2 bg-[#00F5D4] animate-line-scroll cyan-glow" />
          </div>
        </div>
      </div>
    </section>
  );
}
