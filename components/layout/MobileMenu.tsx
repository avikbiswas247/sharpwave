"use client";

import { useEffect, useRef } from "react";
import { NAV_ITEMS, SOCIAL_LINKS } from "@/lib/constants/navigation";
import gsap from "gsap";
import { X } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
      const ctx = gsap.context(() => {
        gsap.fromTo(
          containerRef.current,
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
        );

        const links = linksRef.current?.querySelectorAll(".mobile-nav-link");
        if (links) {
          gsap.fromTo(
            links,
            { opacity: 0, x: -30 },
            {
              opacity: 1,
              x: 0,
              duration: 0.5,
              stagger: 0.08,
              delay: 0.15,
              ease: "power3.out",
            }
          );
        }
      });

      return () => ctx.revert();
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    onClose();
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-2xl flex flex-col justify-between p-8 md:hidden border-b border-white/[0.1]"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <span className="font-display text-sm tracking-[0.35em] uppercase text-[#F5F5F5] font-semibold">
          S H A R P W A V E
        </span>
        <button
          onClick={onClose}
          className="p-2 border border-white/[0.12] text-[#8A8A8A] hover:text-[#00F5D4] transition-colors"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Links */}
      <div ref={linksRef} className="flex flex-col gap-6 my-auto py-8">
        {NAV_ITEMS.map((item, idx) => (
          <div key={item.label} className="mobile-nav-link flex items-baseline gap-4">
            <span className="font-mono text-xs text-[#00F5D4] opacity-70">
              0{idx + 1}
            </span>
            <a
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="font-display text-3xl font-bold tracking-[0.1em] text-[#F5F5F5] hover:text-[#00F5D4] transition-colors uppercase"
            >
              {item.label}
            </a>
          </div>
        ))}
      </div>

      {/* Bottom info & socials */}
      <div className="border-t border-white/[0.08] pt-6 flex flex-col gap-4">
        <div className="flex items-center gap-6">
          {SOCIAL_LINKS.map((soc) => (
            <a
              key={soc.label}
              href={soc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono tracking-widest text-[#8A8A8A] hover:text-[#00F5D4] transition-colors"
            >
              {soc.label}
            </a>
          ))}
        </div>
        <p className="text-[10px] text-[#5F5F5F] font-mono">
          PRECISION MEETS MOTION • © 2026
        </p>
      </div>
    </div>
  );
}
