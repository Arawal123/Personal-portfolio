"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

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
  variant = "default"
}: FullBleedImageChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.035, 1.01, 1.035]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.22, 1], [0.94, 1, 1]);

  return (
    <section ref={sectionRef} id={id} className={`full-bleed-chapter full-bleed-chapter--${align} full-bleed-chapter--${variant}`}>
      <motion.div
        className="full-bleed-chapter__media"
        style={reducedMotion ? undefined : { y: imageY, scale: imageScale, opacity: imageOpacity }}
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
      <div className="full-bleed-chapter__shade" aria-hidden="true" />
      <motion.div
        className="full-bleed-chapter__copy"
        initial={reducedMotion ? false : { opacity: 0.92, y: 18 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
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
