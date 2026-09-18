"use client";

import { useState } from "react";
import { ArrowRight, Check, Send } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen px-6 md:px-16 lg:px-24 py-32 z-10 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-[1px] bg-[#00F5D4]" />
          <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#00F5D4]">
            07 / INITIATE
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Big Headline & Info */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-[#F5F5F5] leading-[0.95] mb-8">
                Start your <br />
                <span className="text-[#00F5D4]">next project</span>.
              </h2>
              <p className="text-base md:text-lg text-[#8A8A8A] font-body leading-relaxed max-w-md mb-12">
                Have an ambitious vision or complex technical challenge? Let’s architect something extraordinary together.
              </p>
            </div>

            <div className="space-y-6 pt-8 border-t border-white/[0.08]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#5F5F5F] block mb-1">
                  DIRECT INQUIRY
                </span>
                <a
                  href="mailto:hello@sharpwave.studio"
                  className="font-display text-xl text-[#F5F5F5] hover:text-[#00F5D4] transition-colors"
                  data-cursor="EMAIL"
                >
                  hello@sharpwave.studio
                </a>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#5F5F5F] block mb-1">
                  STUDIO HEADQUARTERS
                </span>
                <p className="font-mono text-xs text-[#8A8A8A]">
                  42 CHANCERY LANE • LONDON, WC2A 1JE
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Minimalist Contact Form */}
          <div className="lg:col-span-6">
            <div className="p-8 md:p-10 bg-[#080808]/80 border border-white/[0.08] rounded-[2px]">
              {submitted ? (
                <div className="py-16 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border border-[#00F5D4] text-[#00F5D4] flex items-center justify-center mb-4 animate-bounce">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wider text-[#F5F5F5] mb-2">
                    TRANSMISSION RECEIVED
                  </h3>
                  <p className="text-xs font-mono text-[#8A8A8A]">
                    Our directors will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#8A8A8A] mb-2">
                      NAME // ORGANISATION *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Rivera, Synthetix Corp"
                      className="w-full bg-[#050505] border border-white/[0.1] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#404040] focus:outline-none focus:border-[#00F5D4] transition-colors rounded-[1px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#8A8A8A] mb-2">
                      ELECTRONIC MAIL *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@synthetix.io"
                      className="w-full bg-[#050505] border border-white/[0.1] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#404040] focus:outline-none focus:border-[#00F5D4] transition-colors rounded-[1px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#8A8A8A] mb-2">
                      PROJECT SCOPE & TIMELINE
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your objectives, timeline, and deliverables..."
                      className="w-full bg-[#050505] border border-white/[0.1] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#404040] focus:outline-none focus:border-[#00F5D4] transition-colors resize-none rounded-[1px]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full group flex items-center justify-between py-4 px-6 bg-[#0D0D0D] hover:bg-[#00F5D4] text-[#F5F5F5] hover:text-[#050505] border border-white/[0.15] hover:border-[#00F5D4] transition-all duration-300 font-display text-sm font-bold uppercase tracking-[0.2em]"
                    data-cursor="SEND"
                  >
                    <span>GET IN TOUCH</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
