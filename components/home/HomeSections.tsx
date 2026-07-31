import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/MotionReveal";
import StatusBadge from "@/components/content/StatusBadge";
import type { ResearchLogEntry } from "@/lib/content";
import { honours, publications, researchProjects, workProjects } from "@/data/profile";

const intents = [
  { number: "01", title: "Hiring / Engineering", text: "A concise evidence-led profile, selected systems, methods, and CV.", href: "/profile" },
  { number: "02", title: "Research / Collaboration", text: "Flagship research, experimental detail, limitations, logs, and code.", href: "/research" },
  { number: "03", title: "Academic Profile", text: "Education, research trajectory, honours, and submitted manuscripts.", href: "/profile" },
  { number: "04", title: "Personal Journey", text: "The questions, photographs, failures, and turning points behind the work.", href: "/journey" }
];

const principles = [
  "Diagnose before adapting.",
  "Compare against a credible neutral path.",
  "Treat failed experiments as evidence.",
  "Keep training signals separate from evaluation references.",
  "Report limits without hiding them."
];

export function IntentPathways() {
  return (
    <section className="scene scene--intent">
      <div className="content-shell">
        <MotionReveal className="scene-heading"><p className="eyebrow">Explore by intent</p><h2>One body of work.<br /><em>Four ways in.</em></h2></MotionReveal>
        <div className="intent-grid">{intents.map((intent) => <Link key={intent.href + intent.number} href={intent.href} className="intent-link focus-ring"><span>{intent.number}</span><h3>{intent.title}</h3><p>{intent.text}</p><i>Enter ↗</i></Link>)}</div>
      </div>
    </section>
  );
}

export function FeaturedResearch() {
  return (
    <section className="scene scene--research">
      <div className="page-shell">
        <MotionReveal className="scene-heading scene-heading--wide"><p className="eyebrow">Selected research</p><h2>Research systems.</h2><p>Two projects, joined by one question: how should an intelligent system respond when its own evidence is incomplete or unsafe?</p></MotionReveal>
        <div className="research-features">{researchProjects.map((project, index) => (
          <MotionReveal key={project.slug} className={`research-feature ${index === 1 ? "research-feature--dark" : ""}`}>
            <div className="research-feature__meta"><span>0{index + 1} / {project.year}</span><StatusBadge>{project.status}</StatusBadge></div>
            <div className="research-feature__body"><p className="eyebrow">{project.acronym}</p><h3>{project.title}</h3><p>{project.thesis}</p><blockquote>{project.question}</blockquote></div>
            <div className="research-feature__evidence"><strong>{project.metrics[0].value}</strong><span>{project.metrics[0].label}</span><p>{project.metrics[0].context}</p></div>
            <div className="research-feature__tags">{project.tags.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="research-feature__links"><Link href={`/research/${project.slug}`}>Read case study ↗</Link><a href={project.repository} target="_blank" rel="noopener noreferrer">Repository ↗</a></div>
          </MotionReveal>
        ))}</div>
      </div>
    </section>
  );
}

export function ResearchApproach() {
  return (
    <section className="scene scene--principles"><div className="content-shell"><MotionReveal className="principles-lead"><p className="eyebrow">Research approach</p><h2>The method is part of the result.</h2></MotionReveal><ol className="principles-list">{principles.map((principle, index) => <MotionReveal key={principle} delay={index * 0.04}><li><span>{String(index + 1).padStart(2, "0")}</span>{principle}</li></MotionReveal>)}</ol></div></section>
  );
}

export function PublicationsHonours() {
  const honour = honours[0];
  return (
    <>
      <section className="scene scene--publications"><div className="content-shell"><MotionReveal className="scene-heading"><p className="eyebrow">Publications & manuscripts</p><h2>Evidence with<br /><em>status attached.</em></h2></MotionReveal><div className="publication-preview">{publications.map((item, index) => <article key={item.slug}><span>0{index + 1}</span><div><StatusBadge>{item.status}</StatusBadge><h3>{item.title}</h3><p>{item.venue}</p></div><Link href={item.projectHref}>Inspect ↗</Link></article>)}</div><Link className="editorial-link" href="/publications">View publication record →</Link></div></section>
      <section className="scene scene--honours"><div className="page-shell honours-spotlight"><MotionReveal><p className="eyebrow">Honours & Awards</p><h2>A fellowship became<br />a research programme.</h2></MotionReveal><MotionReveal className="honours-spotlight__detail" delay={0.1}><span>{honour.date} · {honour.category}</span><h3>{honour.title}</h3><p>{honour.issuer}</p><strong>{honour.selection}</strong><p>{honour.description}</p><Link href="/honours">Read the record ↗</Link></MotionReveal></div></section>
    </>
  );
}

export function SelectedWork() {
  return (
    <section className="scene scene--work"><div className="page-shell"><MotionReveal className="scene-heading scene-heading--wide"><p className="eyebrow">Selected engineering work</p><h2>Ideas, made operational.</h2><p>Applied systems across algorithms, databases, and spatial analysis—each with a real repository or deployment.</p></MotionReveal><div className="work-editorial">{workProjects.map((project, index) => <MotionReveal key={project.slug} className="work-editorial__item" delay={index * 0.05}><Link href={`/work/${project.slug}`} className="work-editorial__image"><Image src={project.image} alt={`Interface from ${project.title}`} fill sizes="(max-width: 900px) 100vw, 40vw" /></Link><div><span>0{index + 1} · {project.category}</span><h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3><p>{project.built}</p><Link href={`/work/${project.slug}`}>View case study ↗</Link></div></MotionReveal>)}</div><Link className="editorial-link" href="/work">All engineering work →</Link></div></section>
  );
}

export function LogPreview({ logs }: { logs: ResearchLogEntry[] }) {
  return (
    <section className="scene scene--log"><div className="content-shell"><MotionReveal className="scene-heading"><p className="eyebrow">Research journal</p><h2>The work, while<br /><em>it was changing.</em></h2><p>Retrospective reconstructions preserve reversals, invalid experiments, and the provenance of dates—not only finished claims.</p></MotionReveal><div className="home-log-list">{logs.slice(0, 5).map((log, index) => <Link key={log.slug} href={`/log/${log.slug}`}><span>{String(index + 1).padStart(2, "0")}</span><div><small>{log.project === "vara-pinn" ? "VARA-PINN" : "SafeGraph-CAV"} · {log.dateConfidence}</small><h3>{log.title}</h3><p>{log.summary}</p></div><time dateTime={log.date}>{log.dateDisplay}</time></Link>)}</div><Link className="editorial-link" href="/log">Search all {logs.length} milestones →</Link></div></section>
  );
}

export function PersonalNote() {
  return (
    <section className="scene scene--personal"><div className="page-shell personal-note"><MotionReveal className="personal-note__image"><Image src="/images/arawal-bw.jpg" alt="Arawal Shukla in a black-and-white portrait." fill sizes="(max-width: 900px) 100vw, 48vw" /></MotionReveal><MotionReveal className="personal-note__copy" delay={0.08}><p className="eyebrow">Beyond the artefact</p><h2>Still learning.<br />Still revising.</h2><p>I value collaborators who care about the question, the evidence, and the uncomfortable result that forces the system to change.</p><Link href="/about">More about Arawal ↗</Link></MotionReveal></div></section>
  );
}
