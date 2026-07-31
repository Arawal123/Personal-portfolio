"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import MotionReveal from "@/components/MotionReveal";
import { journey } from "@/data/profile";

const selected = [journey[0], journey[1], journey[3], journey[5]];

export default function JourneyProgress() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 72%", "end 38%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.82 });

  return (
    <section ref={ref} className="minimal-section home-journey">
      <div className="content-shell">
        <MotionReveal className="minimal-section__heading"><p className="eyebrow">Journey</p><h2>Four turning points.</h2></MotionReveal>
        <div className="home-journey__track" aria-hidden="true"><motion.span style={reduced ? { scaleY: 1 } : { scaleY: progress }} /></div>
        <ol>
          {selected.map((item, index) => (
            <motion.li
              key={`${item.year}-${item.title}`}
              initial={reduced ? false : { clipPath: "inset(0 0 100% 0)", filter: "blur(3px)" }}
              whileInView={reduced ? undefined : { clipPath: "inset(0 0 0% 0)", filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.9, delay: index * 0.045, ease: [0.16, 1, 0.3, 1] }}
            >
              <span>0{index + 1}</span><time>{item.year}</time><div><h3>{item.title}</h3><p>{item.text}</p></div>
            </motion.li>
          ))}
        </ol>
        <Link className="minimal-link" href="/journey" transitionTypes={["nav-forward"]}>Complete journey →</Link>
      </div>
    </section>
  );
}
