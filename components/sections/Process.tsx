"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const STAGES = [
  {
    num: "01",
    title: "THINK",
    subtitle: "Discovery & Vector Definition",
    description:
      "We dissect requirements, research competitor landscapes, and define the core technical and narrative vectors. Concepts remain fluid like unconstrained particles.",
    state: "PARTICLE CLOUD",
  },
  {
    num: "02",
    title: "SHAPE",
    subtitle: "Architectural Synthesis",
    description:
      "Ideas coalesce into rigorous geometric wireframes, design systems, and mathematical motion systems. Structure begins to emerge from ambiguity.",
    state: "ICOSAHEDRAL LATTICE",
  },
  {
    num: "03",
    title: "BUILD",
    subtitle: "Precision Engineering",
    description:
      "Fullstack implementation with Next.js, WebGL shaders, PostgreSQL persistence, and sub-millisecond interaction design. Precision becomes monolithic.",
    state: "MONOLITHIC CUBE",
  },
  {
    num: "04",
    title: "LAUNCH",
    subtitle: "Global Deployment & Kinetic Impact",
    description:
      "Edge distribution, high-frequency performance audits, and market launch. The product explodes onto the digital stage with kinetic velocity.",
    state: "PARTICLE BURST",
  },
];

export function Process() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="process"
      className="relative w-full min-h-screen px-6 md:px-16 lg:px-24 py-32 z-10 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#00F5D4]" />
              <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#00F5D4]">
                04 / METHODOLOGY
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F5F5F5]">
              Process
            </h2>
          </div>
          <p className="text-sm font-mono uppercase tracking-[0.2em] text-[#8A8A8A] mt-4 md:mt-0">
            From Idea to Impact // 4 Stages
          </p>
        </div>

        {/* Process Stages List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAGES.map((stage, idx) => {
            const isActive = activeStage === idx;

            return (
              <div
                key={stage.num}
                onClick={() => setActiveStage(idx)}
                className={cn(
                  "relative p-8 border transition-all duration-500 cursor-pointer rounded-[2px] flex flex-col justify-between min-h-[340px]",
                  isActive
                    ? "bg-[#0D0D0D] border-[#00F5D4]/50 shadow-[0_0_24px_rgba(0,245,212,0.06)]"
                    : "bg-[#080808]/60 border-white/[0.08] hover:border-white/[0.2]"
                )}
                data-cursor="STAGE"
              >
                {/* Top: Number & State Badge */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-2xl font-bold text-[#00F5D4]">
                      {stage.num}
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#5F5F5F] px-2 py-0.5 border border-white/[0.06]">
                      {stage.state}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F5F5F5] mb-2">
                    {stage.title}
                  </h3>

                  <p className="text-xs font-mono text-[#00F5D4] uppercase tracking-wider mb-4 opacity-80">
                    {stage.subtitle}
                  </p>
                </div>

                {/* Bottom: Description & Progress Bar */}
                <div>
                  <p className="text-xs text-[#8A8A8A] leading-relaxed font-body mb-6">
                    {stage.description}
                  </p>
                  <div className="w-full h-[2px] bg-white/[0.08] relative overflow-hidden">
                    <div
                      className={cn(
                        "h-full bg-[#00F5D4] transition-all duration-500",
                        isActive ? "w-full" : "w-0"
                      )}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
