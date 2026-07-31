"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";

export default function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      root.dataset.motion = "reduced";
      return;
    }

    root.dataset.motion = "full";
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.082, smoothWheel: true, wheelMultiplier: 0.84, stopInertiaOnNavigate: true });
    let pointerFrame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let lastDirection = "";
    let lastNavHidden = "";

    const updatePointer = () => {
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;
      root.style.setProperty("--pointer-x", `${currentX.toFixed(2)}px`);
      root.style.setProperty("--pointer-y", `${currentY.toFixed(2)}px`);
      if (Math.abs(targetX - currentX) > 0.04 || Math.abs(targetY - currentY) > 0.04) {
        pointerFrame = window.requestAnimationFrame(updatePointer);
      } else {
        pointerFrame = 0;
      }
    };
    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 44;
      targetY = (event.clientY / window.innerHeight - 0.5) * 34;
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(updatePointer);
    };
    const canTrackPointer = window.matchMedia("(pointer: fine) and (min-width: 769px)").matches;
    if (canTrackPointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      pointerFrame = window.requestAnimationFrame(updatePointer);
    }

    lenis.on("scroll", ({ velocity, direction, progress }) => {
      root.style.setProperty("--scroll-velocity", String(Math.min(Math.abs(velocity), 18)));
      root.style.setProperty("--page-progress", String(progress));
      const nextDirection = direction === 1 ? "down" : "up";
      const nextNavHidden = direction === 1 && Math.abs(velocity) > 0.55 && window.scrollY > 160 ? "true" : "false";
      if (nextDirection !== lastDirection) {
        document.body.dataset.scrollDirection = nextDirection;
        lastDirection = nextDirection;
      }
      if (nextNavHidden !== lastNavHidden) {
        document.body.dataset.navHidden = nextNavHidden;
        lastNavHidden = nextNavHidden;
      }
    });

    return () => {
      lenis.destroy();
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(pointerFrame);
      delete root.dataset.motion;
      delete document.body.dataset.scrollDirection;
      delete document.body.dataset.navHidden;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 118, damping: 24, mass: 0.82 }}>
      <div className="ambient-field" aria-hidden="true"><span /><i /></div>
      <div className="site-progress" aria-hidden="true" />
      {children}
    </MotionConfig>
  );
}
