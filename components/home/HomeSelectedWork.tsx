import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/MotionReveal";
import { workProjects } from "@/data/profile";

export default function HomeSelectedWork() {
  return (
    <section className="home-selected-work minimal-section" aria-labelledby="selected-work-title">
      <div className="page-shell">
        <MotionReveal className="home-selected-work__heading">
          <p className="eyebrow">Selected work</p>
          <h2 id="selected-work-title">Systems built<br />to be understood.</h2>
        </MotionReveal>
        <div className="home-selected-work__rail">
          {workProjects.map((project, index) => (
            <article key={project.slug}>
              <Link href={`/work/${project.slug}`} transitionTypes={["nav-forward"]} aria-label={`Read the ${project.title} case study`}>
                <ViewTransition name={`work-image-${project.slug}`} share="work-morph">
                  <div className="home-selected-work__image">
                    <Image src={project.image} alt={`Interface from ${project.title}`} fill sizes="(max-width: 760px) 88vw, 42vw" />
                  </div>
                </ViewTransition>
                <div className="home-selected-work__meta">
                  <span>0{index + 1} · {project.category}</span>
                  <h3>{project.title}</h3>
                  <i aria-hidden="true">↗</i>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <Link className="minimal-link" href="/work" transitionTypes={["nav-forward"]}>All selected work →</Link>
      </div>
    </section>
  );
}
