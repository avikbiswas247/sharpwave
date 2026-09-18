"use client";

import { useEffect, useRef } from "react";
import { type Metric } from "@/lib/constants/initial-data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface MetricsProps {
  metrics: Metric[];
}

export function Metrics({ metrics }: MetricsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Counter animations
      counterRefs.current.forEach((el, index) => {
        if (!el) return;
        const targetValue = metrics[index]?.value || 0;
        const obj = { val: 0 };

        gsap.to(obj, {
          val: targetValue,
          duration: 2.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            el.innerText = Math.floor(obj.val).toString();
          },
        });
      });

      // Cards staggered entrance
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40, rotateX: 15 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "back.out(1.5)",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [metrics]);

  return (
    <section
      id="metrics"
      ref={sectionRef}
      className="relative w-full min-h-[60vh] flex items-center px-6 md:px-16 lg:px-24 py-28 z-10 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center gap-3 mb-16">
          <span className="w-8 h-[1px] bg-[#00F5D4] cyan-glow" />
          <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#00F5D4] cyan-text-glow">
            05 / NUMBERS THAT MATTER
          </span>
        </div>

        {/* 4 Metric Columns */}
        <div ref={cardsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 perspective-[1000px]">
          {metrics.map((item, idx) => (
            <div
              key={item.id}
              className="group p-6 md:p-8 bg-[#050505]/60 hover:bg-[#0A0A0A]/90 border border-white/[0.06] hover:border-[#00F5D4]/40 rounded-[2px] flex flex-col justify-between transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,245,212,0.1)] backdrop-blur-md"
            >
              <div className="flex items-baseline font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#00F5D4] mb-3 group-hover:cyan-text-glow transition-all duration-500">
                <span
                  ref={(el) => {
                    counterRefs.current[idx] = el;
                  }}
                >
                  0
                </span>
                <span>{item.suffix}</span>
              </div>

              <h4 className="font-display text-sm md:text-base font-bold uppercase tracking-wider text-[#F5F5F5] mb-1 group-hover:text-white transition-colors">
                {item.label}
              </h4>

              {item.description && (
                <p className="text-xs text-[#5F5F5F] font-mono group-hover:text-[#8A8A8A] transition-colors">
                  {item.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
