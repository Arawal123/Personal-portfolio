"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export default function HomePortalLinks() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rawY = useTransform(scrollYProgress, [0, 1], ["-2.5%", "2.5%"]);
  const rawX = useTransform(scrollYProgress, [0, 1], ["2.8%", "-2.8%"]);
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.025, 1.07]);
  const imageY = useSpring(rawY, { stiffness: 56, damping: 27, mass: 0.78 });
  const imageX = useSpring(rawX, { stiffness: 42, damping: 27, mass: 1.02 });
  const imageScale = useSpring(rawScale, { stiffness: 48, damping: 25, mass: 0.88 });
  const innerY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const veilOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.76, 0.5, 0.68]);

  return (
    <section ref={ref} className="home-portals" aria-label="Explore the research">
      <motion.div className="home-portals__media" style={reducedMotion ? undefined : { x: imageX, y: imageY, scale: imageScale }}>
        <Image src="/images/home-mist.png" alt="Mist moving over a dense evergreen forest." fill sizes="100vw" />
      </motion.div>
      <motion.div className="home-portals__veil" aria-hidden="true" style={reducedMotion ? undefined : { opacity: veilOpacity }} />
      <motion.div className="page-shell home-portals__inner" style={reducedMotion ? undefined : { y: innerY }}>
        <p className="eyebrow">Explore the evidence</p>
        <nav aria-label="Research destinations">
          <Link href="/research"><span>01</span><strong>Research work</strong><i>→</i></Link>
          <Link href="/log"><span>02</span><strong>Research log</strong><i>→</i></Link>
        </nav>
      </motion.div>
    </section>
  );
}
