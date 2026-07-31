import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import MotionReveal from "@/components/MotionReveal";
import { researchProjects } from "@/data/profile";
import { getAllLogs } from "@/lib/content";

export const metadata: Metadata = { title: "Research", description: "Flagship research in Scientific Machine Learning, adaptive training, and cyber-resilient intelligent systems.", alternates: { canonical: "/research" } };

export default async function ResearchPage() {
  const logs = await getAllLogs();
  return (
    <main id="main-content" className="route-page">
      <PageIntro eyebrow="Research · 2026" title="Systems that notice when they are wrong." lead="Two research programmes across scientific machine learning and cyber-physical intelligence, documented with their evidence, limits, and reversals intact." aside={<div className="page-intro__stats"><span>02 research systems</span><span>{logs.length} public log entries</span></div>} />
      <section className="route-section page-shell research-index research-index--restrained">
        {researchProjects.map((project, index) => (
          <MotionReveal key={project.slug} className="research-index__project">
            <div className="research-index__number">0{index + 1}</div>
            <div><p className="eyebrow">{project.acronym} · {project.status}</p><h2>{project.title}</h2><p>{project.thesis}</p><div className="link-row"><Link href={`/research/${project.slug}`}>Read the research →</Link><a href={project.repository} target="_blank" rel="noopener noreferrer">Repository ↗</a><Link href={`/log?project=${project.slug}`}>Related logs →</Link></div></div>
          </MotionReveal>
        ))}
      </section>
    </main>
  );
}
