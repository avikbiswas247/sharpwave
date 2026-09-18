"use client";

import { SOCIAL_LINKS, LEGAL_LINKS } from "@/lib/constants/navigation";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-20 bg-[#050505]/80 backdrop-blur-md border-t border-white/[0.08] pt-16 pb-12 px-6 md:px-12 lg:px-20 text-[#8A8A8A]">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Top Row: Monogram, Tagline & Back-to-Top */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-white/[0.06]">
          <div className="flex items-center gap-6">
            {/* Geometric S+W Monogram */}
            <div className="w-10 h-10 border border-white/[0.15] bg-[#0D0D0D] flex items-center justify-center p-2 group hover:border-[#00F5D4] transition-colors">
              <svg
                viewBox="0 0 40 40"
                className="w-full h-full text-[#F5F5F5] group-hover:text-[#00F5D4] transition-colors"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="square"
              >
                {/* S + W geometric polygonal path */}
                <path d="M28 8 H12 V20 H28 V32 H12" />
                <path d="M12 20 L20 32 L28 20 L36 32" strokeOpacity="0.5" />
              </svg>
            </div>
            <div>
              <span className="font-display text-sm tracking-[0.3em] font-semibold text-[#F5F5F5] uppercase block">
                SHARPWAVE
              </span>
              <span className="text-[11px] font-mono tracking-widest text-[#5F5F5F] uppercase">
                Digital Laboratory & Agency
              </span>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="self-start md:self-auto group flex items-center gap-3 text-xs font-mono tracking-widest text-[#8A8A8A] hover:text-[#00F5D4] transition-colors py-2 px-4 border border-white/[0.1] hover:border-[#00F5D4]/40"
            data-cursor="TOP"
          >
            <span>BACK TO TOP</span>
            <span className="transform transition-transform group-hover:-translate-y-1">↑</span>
          </button>
        </div>

        {/* Middle Row: Links and Description */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-4">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5F5F5] mb-4">
              PHILOSOPHY
            </h4>
            <p className="text-xs text-[#8A8A8A] leading-relaxed max-w-sm font-body">
              Where precision meets motion. We engineer bespoke digital systems, architectural web platforms, and kinetic brand experiences.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5F5F5] mb-4">
              CONNECT
            </h4>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono tracking-wider text-[#8A8A8A] hover:text-[#00F5D4] transition-colors"
                  data-cursor="LINK"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5F5F5] mb-4">
              LOCATION
            </h4>
            <p className="text-xs font-mono text-[#8A8A8A] leading-relaxed">
              LONDON / SAN FRANCISCO / TOKYO<br />
              hello@sharpwave.studio
            </p>
          </div>
        </div>

        {/* Bottom Row: Legal & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06] text-[11px] font-mono text-[#5F5F5F]">
          <div>
            © 2026 SHARPWAVE. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#8A8A8A] transition-colors tracking-wider"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
