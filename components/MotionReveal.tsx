"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function MotionReveal({
  children,
  className = "",
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { clipPath: "inset(0 0 100% 0)", filter: "blur(5px)" }}
      whileInView={reduced ? undefined : { clipPath: "inset(0 0 0% 0)", filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 1.05, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
