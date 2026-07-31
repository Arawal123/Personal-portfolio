"use client";

import { ViewTransition } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { workProjects } from "@/data/profile";

const filters = ["All", ...new Set(workProjects.map((project) => project.category))] as const;

export default function WorkArchive() {
  const [active, setActive] = useState<string>("All");
  const visible = active === "All" ? workProjects : workProjects.filter((project) => project.category === active);

  return (
    <LayoutGroup id="work-filter">
      <div className="work-filters" role="group" aria-label="Filter selected work">
        {filters.map((filter) => (
          <button key={filter} type="button" aria-pressed={active === filter} onClick={() => setActive(filter)}>
            <span>{filter}</span>
            {active === filter ? <motion.i layoutId="work-filter-indicator" transition={{ type: "spring", stiffness: 190, damping: 28, mass: 0.7 }} /> : null}
          </button>
        ))}
      </div>
      <motion.section layout className="route-section page-shell work-index">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <motion.article
              layout="position"
              key={project.slug}
              initial={{ clipPath: "inset(0 0 100% 0)", filter: "blur(4px)" }}
              animate={{ clipPath: "inset(0 0 0% 0)", filter: "blur(0px)" }}
              exit={{ clipPath: "inset(100% 0 0 0)", filter: "blur(3px)" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <ViewTransition name={`work-image-${project.slug}`} share="work-morph">
                <div className="work-index__image"><Image src={project.image} alt={`Interface from ${project.title}`} fill sizes="(max-width: 900px) 100vw, 48vw" /></div>
              </ViewTransition>
              <div><span>0{index + 1} · {project.category}</span><h2>{project.title}</h2><p>{project.problem}</p><strong>{project.built}</strong><div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="link-row"><Link href={`/work/${project.slug}`} transitionTypes={["nav-forward"]}>Case study ↗</Link><a href={project.repository} target="_blank" rel="noopener noreferrer">Repository ↗</a>{"live" in project && project.live ? <a href={project.live} target="_blank" rel="noopener noreferrer">Live ↗</a> : null}</div></div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.section>
    </LayoutGroup>
  );
}
