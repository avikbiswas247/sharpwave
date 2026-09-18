"use client";

import { useState } from "react";
import { type Project } from "@/lib/constants/initial-data";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PortfolioProps {
  projects: Project[];
}

export function Portfolio({ projects }: PortfolioProps) {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  return (
    <section
      id="portfolio"
      className="relative w-full min-h-screen px-6 md:px-16 lg:px-24 py-32 z-10 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#00F5D4]" />
              <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#00F5D4]">
                03 / SELECTED WORK
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F5F5F5]">
              Projects
            </h2>
          </div>
          <p className="text-sm font-mono uppercase tracking-[0.2em] text-[#8A8A8A] mt-4 md:mt-0">
            A Glimpse of Our Work // 2025–2026
          </p>
        </div>

        {/* Editorial Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((proj, idx) => {
            const isHovered = activeProject === proj.id;

            return (
              <div
                key={proj.id}
                onMouseEnter={() => setActiveProject(proj.id)}
                onMouseLeave={() => setActiveProject(null)}
                className={cn(
                  "group relative flex flex-col justify-between p-8 md:p-10 border transition-all duration-500 rounded-[2px]",
                  idx % 2 === 1 ? "md:translate-y-12" : "",
                  isHovered
                    ? "bg-[#0D0D0D] border-[#00F5D4]/40 shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
                    : "bg-[#080808]/70 border-white/[0.08] hover:border-white/[0.2]"
                )}
                data-cursor="VIEW"
              >
                {/* Visual Preview Graphic (Procedural Architectural Wireframe Art) */}
                <div className="w-full h-56 md:h-64 mb-8 bg-[#050505] border border-white/[0.06] relative overflow-hidden flex items-center justify-center group-hover:border-[#00F5D4]/30 transition-colors">
                  {/* Subtle dynamic grid pattern */}
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00F5D4_1px,transparent_1px)] [background-size:16px_16px]" />

                  {/* Geometric Abstract Graphic per Project */}
                  <div className="relative z-10 text-center transform transition-transform duration-700 group-hover:scale-110">
                    <div className="w-20 h-20 mx-auto border border-[#00F5D4]/40 flex items-center justify-center transform rotate-45 group-hover:rotate-90 transition-transform duration-700">
                      <div className="w-10 h-10 border border-white/40 transform -rotate-45" />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#5F5F5F] mt-4 block">
                      ARCHIVE #{proj.year}-{proj.id.toUpperCase()}
                    </span>
                  </div>

                  {/* Corner Accent Dots */}
                  <div className="absolute top-2 left-2 w-1 h-1 bg-white/20" />
                  <div className="absolute top-2 right-2 w-1 h-1 bg-white/20" />
                  <div className="absolute bottom-2 left-2 w-1 h-1 bg-white/20" />
                  <div className="absolute bottom-2 right-2 w-1 h-1 bg-[#00F5D4]" />
                </div>

                {/* Project Details */}
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-xs font-mono text-[#00F5D4] tracking-widest uppercase">
                      {proj.category}
                    </span>
                    <span className="text-xs font-mono text-[#5F5F5F]">
                      {proj.year}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tight text-[#F5F5F5] mb-4 group-hover:text-[#00F5D4] transition-colors flex items-center justify-between">
                    <span>{proj.title}</span>
                    <ArrowUpRight className="w-6 h-6 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#00F5D4]" />
                  </h3>

                  <p className="text-xs md:text-sm text-[#8A8A8A] font-body leading-relaxed mb-6">
                    {proj.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono tracking-wider text-[#5F5F5F] px-2 py-0.5 bg-white/[0.02] border border-white/[0.04]"
                      >
                        {tag}
                      </span>
                    ))}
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
