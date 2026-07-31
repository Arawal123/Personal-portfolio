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
  const drift = motionDirection === "right" ? ["-7%", "7%"] : ["7%", "-7%"];
  const rawY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const rawX = useTransform(scrollYProgress, [0, 1], drift);
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.16, 1.045, 1.13]);
  const imageY = useSpring(rawY, { stiffness: 72, damping: 22, mass: 0.55 });
  const imageX = useSpring(rawX, { stiffness: 48, damping: 25, mass: 0.9 });
  const imageScale = useSpring(rawScale, { stiffness: 65, damping: 21, mass: 0.6 });
  const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-0.35, 0, 0.28]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0.72, 1, 1, 0.82]);
  const shadeOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.72, 1, 0.78]);
  const copyY = useTransform(scrollYProgress, [0, 1], [44, -44]);

  return (
    <section ref={sectionRef} id={id} className={`full-bleed-chapter full-bleed-chapter--${align} full-bleed-chapter--${variant}`}>
      <motion.div
        className="full-bleed-chapter__media"
        style={reducedMotion ? undefined : { x: imageX, y: imageY, scale: imageScale, rotate: imageRotate, opacity: imageOpacity }}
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
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={reducedMotion ? undefined : { opacity: 1 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p>{eyebrow}</p>
        <h2>{title}</h2>
        {body ? <span>{body}</span> : null}
      </motion.div>
    </section>
  );
}
