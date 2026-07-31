"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";

export default function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.88, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
