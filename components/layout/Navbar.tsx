"use client";

import { useState, useEffect } from "react";
import { NAV_ITEMS } from "@/lib/constants/navigation";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 w-full h-[72px] z-40 transition-all duration-500 flex items-center justify-between px-6 md:px-12",
          scrolled ? "glass-nav border-b border-white/[0.08]" : "bg-transparent border-b border-transparent"
        )}
      >
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="group flex items-center gap-3 cursor-pointer"
          data-cursor="SHARPWAVE"
        >
          <span className="font-display text-sm tracking-[0.35em] uppercase text-[#F5F5F5] font-semibold transition-colors duration-300 group-hover:text-[#00F5D4]">
            S H A R P W A V E
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="group relative font-body text-xs tracking-[0.2em] uppercase text-[#8A8A8A] hover:text-[#F5F5F5] transition-colors duration-300 py-1"
              data-cursor="LINK"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#00F5D4] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* Pulsing Cyan Status Indicator */}
          <div className="flex items-center gap-2 pl-4 border-l border-white/[0.12]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5D4] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F5D4]" />
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#5F5F5F] font-mono">
              ACTIVE
            </span>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden flex items-center gap-2 font-display text-xs tracking-[0.25em] uppercase text-[#F5F5F5] hover:text-[#00F5D4] transition-colors py-2 px-3 border border-white/[0.12]"
          aria-label="Open mobile menu"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00F5D4]" />
          <span>MENU</span>
        </button>
      </header>

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
