import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import MotionReveal from "@/components/MotionReveal";
import StatusBadge from "@/components/content/StatusBadge";
import { researchProjects } from "@/data/profile";
import { getAllLogs } from "@/lib/content";

export const metadata: Metadata = { title: "Research", description: "Flagship research in Scientific Machine Learning, adaptive training, and cyber-resilient intelligent systems.", alternates: { canonical: "/research" } };

const questions = [
  "How can an adaptive learner intervene locally without damaging non-target physical objectives?",
  "What should a learned control system do when its messages are stale, missing, or adversarial?",
  "Which claims survive when budgets, baselines, leakage boundaries, and failed runs remain visible?"
];

export default async function ResearchPage() {
  const logs = await getAllLogs();
  return (
    <main id="main-content" className="route-page">
      <PageIntro eyebrow="Research index · 2026" title="Systems that notice when they are wrong." lead="My current work sits between Scientific Machine Learning, adaptive controller architectures, computational modelling, and reliable cyber-physical intelligence." aside={<div className="page-intro__stats"><span>02 flagship systems</span><span>02 submitted manuscripts</span><span>{logs.length} reconstructed milestones</span></div>} />
      <section className="route-section page-shell research-index">
        {researchProjects.map((project, index) => (
          <MotionReveal key={project.slug} className={`research-index__project ${index === 1 ? "is-dark" : ""}`}>
            <div className="research-index__number">0{index + 1}</div>
            <div><div className="research-index__meta"><span>{project.year}</span><StatusBadge>{project.status}</StatusBadge><span>{project.venue}</span></div><p className="eyebrow">{project.acronym}</p><h2>{project.title}</h2><p>{project.thesis}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="link-row"><Link href={`/research/${project.slug}`}>Open case study ↗</Link><a href={project.repository} target="_blank" rel="noopener noreferrer">Code ↗</a></div></div>
            <div className="research-index__metric"><strong>{project.metrics[0].value}</strong><p>{project.metrics[0].context}</p></div>
          </MotionReveal>
        ))}
      </section>
      <section className="route-section content-shell research-questions"><div><p className="eyebrow">Current questions</p><h2>What the next experiment must answer.</h2></div><ol>{questions.map((question, index) => <li key={question}><span>0{index + 1}</span>{question}</li>)}</ol></section>
      <section className="route-section page-shell research-methods"><p className="eyebrow">Methods & systems</p><div>{["Variable–region diagnostics", "Matched counterfactual probes", "Pareto-style protected metrics", "Full-state rollback", "Directed graph trust", "Physics-guided features", "Runtime gap/TTC shielding", "Held-out paired evaluation"].map((method) => <span key={method}>{method}</span>)}</div></section>
      <section className="route-section content-shell collaboration-callout"><p className="eyebrow">Collaboration interests</p><h2>Scientific ML, reliable adaptive systems, and cyber-physical intelligence.</h2><p>I am especially interested in work where a learned system must respect a physical model, an operational boundary, or an honest uncertainty statement.</p><Link href="/contact">Start a conversation →</Link></section>
    </main>
  );
}
