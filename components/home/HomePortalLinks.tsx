"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export default function HomePortalLinks() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rawY = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  const rawX = useTransform(scrollYProgress, [0, 1], ["7%", "-7%"]);
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.05, 1.14]);
  const imageY = useSpring(rawY, { stiffness: 68, damping: 22, mass: 0.6 });
  const imageX = useSpring(rawX, { stiffness: 48, damping: 25, mass: 0.9 });
  const imageScale = useSpring(rawScale, { stiffness: 62, damping: 21, mass: 0.62 });
  const innerY = useTransform(scrollYProgress, [0, 1], [54, -54]);
  const veilOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 0.48, 0.72]);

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
