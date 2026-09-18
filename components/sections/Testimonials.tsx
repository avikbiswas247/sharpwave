"use client";

import { useState } from "react";
import { type Testimonial } from "@/lib/constants/initial-data";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prev = () => {
    setCurrentIdx((curr) => (curr === 0 ? testimonials.length - 1 : curr - 1));
  };

  const next = () => {
    setCurrentIdx((curr) => (curr === testimonials.length - 1 ? 0 : curr + 1));
  };

  if (!testimonials || testimonials.length === 0) return null;
  const active = testimonials[currentIdx];

  return (
    <section
      id="testimonials"
      className="relative w-full min-h-[70vh] flex items-center px-6 md:px-16 lg:px-24 py-32 z-10 border-t border-white/[0.08]"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-16 pb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#00F5D4]" />
            <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#00F5D4]">
              06 / TESTIMONIALS
            </span>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="p-3 border border-white/[0.1] text-[#8A8A8A] hover:text-[#00F5D4] hover:border-[#00F5D4]/40 transition-colors"
              aria-label="Previous testimonial"
              data-cursor="PREV"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="p-3 border border-white/[0.1] text-[#8A8A8A] hover:text-[#00F5D4] hover:border-[#00F5D4]/40 transition-colors"
              aria-label="Next testimonial"
              data-cursor="NEXT"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Testimonial Card */}
        <div className="p-8 md:p-14 glass-panel border border-white/[0.08] relative rounded-[2px]">
          <Quote className="w-12 h-12 text-[#00F5D4]/30 mb-8" />

          <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F5F5F5] font-light leading-snug tracking-tight mb-10">
            "{active.quote}"
          </blockquote>

          <div className="flex items-center justify-between pt-8 border-t border-white/[0.08]">
            <div>
              <div className="font-display text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
                {active.client_name}
              </div>
              <div className="text-xs font-mono text-[#8A8A8A] mt-0.5">
                {active.client_role} • <span className="text-[#00F5D4]">{active.company}</span>
              </div>
            </div>

            <span className="font-mono text-xs text-[#5F5F5F]">
              0{currentIdx + 1} / 0{testimonials.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
