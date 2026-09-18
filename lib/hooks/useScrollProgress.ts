"use client";

import { useEffect, useState, useCallback } from "react";

export type SectionKey =
  | "hero"
  | "about"
  | "services"
  | "portfolio"
  | "process"
  | "metrics"
  | "testimonials"
  | "contact";

// Global mutable scroll state for high-frequency 60 FPS Three.js consumption without React re-render overhead
export const globalScrollState = {
  progress: 0,
  targetProgress: 0,
  activeSection: "hero" as SectionKey,
  activeServiceIndex: 0,
  mouseX: 0,
  mouseY: 0,
  targetMouseX: 0,
  targetMouseY: 0,
  isIntroComplete: false,
};

type Listener = () => void;
const listeners = new Set<Listener>();

export function notifyScrollListeners() {
  listeners.forEach((l) => l());
}

export function subscribeScroll(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setActiveService(index: number) {
  globalScrollState.activeServiceIndex = index;
  notifyScrollListeners();
}

export function setIntroComplete(complete: boolean) {
  globalScrollState.isIntroComplete = complete;
  notifyScrollListeners();
}

export function useActiveSection() {
  const [activeSection, setActiveSectionState] = useState<SectionKey>("hero");
  const [activeService, setActiveServiceState] = useState<number>(0);

  useEffect(() => {
    const update = () => {
      setActiveSectionState(globalScrollState.activeSection);
      setActiveServiceState(globalScrollState.activeServiceIndex);
    };
    return subscribeScroll(update);
  }, []);

  return { activeSection, activeService };
}
