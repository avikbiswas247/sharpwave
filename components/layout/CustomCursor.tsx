"use client";

import { useEffect, useRef, useState } from "react";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Detect touch device
    if (
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.innerWidth < 1024
    ) {
      setIsTouch(true);
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Update normalized coordinates for 3D scene [-1, 1]
      globalScrollState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      globalScrollState.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;

      // Detect cursor targets
      const target = e.target as HTMLElement | null;
      if (target) {
        const cursorAttr = target.closest("[data-cursor]")?.getAttribute("data-cursor");
        const isInteractive = target.closest("a, button, input, textarea, [role='button'], .interactive-card");

        if (cursorAttr) {
          setLabel(cursorAttr);
          setIsHovered(true);
        } else if (isInteractive) {
          setLabel(null);
          setIsHovered(true);
        } else {
          setLabel(null);
          setIsHovered(false);
        }
      }
    };

    const render = () => {
      // Smooth lerp
      currentX += (mouseX - currentX) * 0.18;
      currentY += (mouseY - currentY) * 0.18;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      animId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (isTouch || prefersReducedMotion) return null;

  return (
    <>
      {/* Outer Follower Ring / Pill */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-50 transition-[width,height,background-color,border-color] duration-300 ease-out flex items-center justify-center rounded-full border border-white/25 mix-blend-difference"
        style={{
          width: label ? "72px" : isHovered ? "48px" : "28px",
          height: label ? "72px" : isHovered ? "48px" : "28px",
          backgroundColor: isHovered ? "rgba(0, 245, 212, 0.15)" : "transparent",
          borderColor: isHovered ? "#00F5D4" : "rgba(255, 255, 255, 0.3)",
        }}
      >
        {label && (
          <span className="text-[9px] font-mono tracking-widest text-[#00F5D4] uppercase font-bold text-center">
            {label}
          </span>
        )}
      </div>

      {/* Center Precise Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-50 w-1.5 h-1.5 rounded-full bg-[#00F5D4] -translate-x-1/2 -translate-y-1/2"
      />
    </>
  );
}
