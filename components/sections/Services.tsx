"use client";

import { useState } from "react";
import { type Service } from "@/lib/constants/initial-data";
import { setActiveService } from "@/lib/hooks/useScrollProgress";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServicesProps {
  services: Service[];
}

export function Services({ services }: ServicesProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);

  const handleMouseEnter = (idx: number) => {
    setHoveredIdx(idx);
    setActiveService(idx);
  };

  return (
    <section
      id="services"
      className="relative w-full min-h-screen px-6 md:px-16 lg:px-24 py-32 z-10 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#00F5D4]" />
              <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#00F5D4]">
                02 / CAPABILITIES
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F5F5F5]">
              Services
            </h2>
          </div>
          <p className="text-sm font-mono uppercase tracking-[0.2em] text-[#8A8A8A] mt-4 md:mt-0">
            What We Do // Architecture • Design • Code
          </p>
        </div>

        {/* 4 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, idx) => {
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={service.id}
                onMouseEnter={() => handleMouseEnter(idx)}
                className={cn(
                  "interactive-card group relative p-8 md:p-10 transition-all duration-500 cursor-pointer border rounded-[2px]",
                  isHovered
                    ? "bg-[#0D0D0D]/90 border-[#00F5D4]/40 shadow-[0_0_30px_rgba(0,245,212,0.06)]"
                    : "bg-[#080808]/60 border-white/[0.08] hover:border-white/[0.2]"
                )}
                data-cursor="SERVICE"
              >
                {/* Top Row: Index & Arrow */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-sm tracking-widest text-[#00F5D4]">
                    /{service.index}
                  </span>
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300",
                      isHovered
                        ? "border-[#00F5D4] text-[#00F5D4] rotate-45"
                        : "border-white/[0.1] text-[#8A8A8A]"
                    )}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Service Title */}
                <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-wide text-[#F5F5F5] mb-4 group-hover:text-[#00F5D4] transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-[#8A8A8A] font-body leading-relaxed mb-8">
                  {service.short_description}
                </p>

                {/* Deliverables Tag List */}
                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/[0.06]">
                  {service.deliverables.map((del) => (
                    <span
                      key={del}
                      className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 bg-white/[0.03] border border-white/[0.06] text-[#8A8A8A] group-hover:border-white/[0.12] transition-colors"
                    >
                      {del}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
