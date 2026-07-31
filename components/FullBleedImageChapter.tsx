"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

type FullBleedImageChapterProps = {
  id?: string;
  src: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  body?: string;
  align?: "left" | "center" | "right";
  objectPosition?: string;
  variant?: "default" | "translucent";
  motionDirection?: "left" | "right";
};

export default function FullBleedImageChapter({
  id,
  src,
  alt,
  eyebrow,
  title,
  body,
  align = "left",
  objectPosition = "50% 50%",
  variant = "default",
  motionDirection = "right"
}: FullBleedImageChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const drift = motionDirection === "right" ? ["-3.2%", "3.2%"] : ["3.2%", "-3.2%"];
  const rawY = useTransform(scrollYProgress, [0, 1], ["-2.4%", "2.4%"]);
  const rawX = useTransform(scrollYProgress, [0, 1], drift);
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.085, 1.025, 1.07]);
  const imageY = useSpring(rawY, { stiffness: 58, damping: 26, mass: 0.75 });
  const imageX = useSpring(rawX, { stiffness: 42, damping: 27, mass: 1.02 });
  const imageScale = useSpring(rawScale, { stiffness: 48, damping: 25, mass: 0.88 });
  const imageOpacity = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0.86, 1, 1, 0.9]);
  const shadeOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.86, 1, 0.9]);
  const copyY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section ref={sectionRef} id={id} className={`full-bleed-chapter full-bleed-chapter--${align} full-bleed-chapter--${variant}`}>
      <motion.div
        className="full-bleed-chapter__media"
        style={reducedMotion ? undefined : { x: imageX, y: imageY, scale: imageScale, opacity: imageOpacity }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          quality={90}
          className="full-bleed-chapter__image"
          style={{ objectPosition }}
        />
      </motion.div>
      <motion.div className="full-bleed-chapter__shade" aria-hidden="true" style={reducedMotion ? undefined : { opacity: shadeOpacity }} />
      <motion.div
        className="full-bleed-chapter__copy"
        style={reducedMotion ? undefined : { y: copyY }}
        initial={reducedMotion ? false : { clipPath: "inset(0 0 100% 0)", filter: "blur(5px)" }}
        whileInView={reducedMotion ? undefined : { clipPath: "inset(0 0 0% 0)", filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <p>{eyebrow}</p>
        <h2>{title}</h2>
        {body ? <span>{body}</span> : null}
      </motion.div>
    </section>
  );
}
