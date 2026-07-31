import Link from "next/link";
import Image from "next/image";
import MotionReveal from "@/components/MotionReveal";
import SrfpGallery from "@/components/honours/SrfpGallery";
import type { ResearchLogEntry } from "@/lib/content";
import { honours, journey, researchProjects } from "@/data/profile";

const featuredLogSlugs = [
  "2026-05-origin-of-the-idea",
  "2026-05-25-five-seed-kovasznay-evidence-and-benchmark-expansion",
  "2026-05-26-reference-free-cavity-control-and-the-first-major-revert",
  "2026-06-17-main-held-out-benchmark-and-the-central-empirical-result",
  "2026-06-19-invalid-communication-noise-sweep-discovered-and-excluded"
] as const;

export function SelectedResearch() {
  return (
    <section className="minimal-section home-research">
      <div className="content-shell">
        <MotionReveal className="minimal-section__heading">
          <p className="eyebrow">Selected research</p>
          <h2>Two systems.<br />One standard of evidence.</h2>
        </MotionReveal>
        <div className="home-research__list">
          {researchProjects.map((project, index) => (
            <MotionReveal key={project.slug} className="home-research__item" delay={index * 0.06}>
              <span>0{index + 1}</span>
              <div>
                <p>{project.acronym} · {project.status}</p>
                <h3>{project.title}</h3>
              </div>
              <div>
                <p>{project.thesis}</p>
                <nav aria-label={`${project.acronym} links`}>
                  <a href={project.repository} target="_blank" rel="noopener noreferrer">Repository ↗</a>
                  <Link href="/log">Related logs →</Link>
                </nav>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SelectedResearchLog({ logs }: { logs: ResearchLogEntry[] }) {
  const bySlug = new Map(logs.map((log) => [log.slug, log]));
  const selected = featuredLogSlugs.flatMap((slug) => {
    const log = bySlug.get(slug);
    return log ? [log] : [];
  });

  return (
    <section className="minimal-section home-log">
      <div className="content-shell">
        <MotionReveal className="minimal-section__heading minimal-section__heading--split">
          <div><p className="eyebrow">Research log</p><h2>Research, while it was changing.</h2></div>
          <p>Experiments, reversals, and decisions—kept with their dates and provenance intact.</p>
        </MotionReveal>
        <div className="home-log__list">
          {selected.map((log) => (
            <Link key={log.slug} href={`/log/${log.slug}`} className="home-log__item focus-ring">
              <time dateTime={log.date}>{log.dateDisplay}</time>
              <div><span>{log.project === "vara-pinn" ? "VARA-PINN" : "SafeGraph-CAV"}</span><h3>{log.title}</h3><p>{log.summary}</p></div>
              <small>{log.entryTypes[0].replaceAll("-", " ")} ↗</small>
            </Link>
          ))}
        </div>
        <Link className="minimal-link" href="/log">View complete research log →</Link>
      </div>
    </section>
  );
}

export function HomeHonour() {
  const honour = honours[0];
  return (
    <section className="minimal-section home-honour">
      <MotionReveal className="content-shell home-honour__inner">
        <p className="eyebrow">Honour · 2026</p>
        <h2>{honour.title}</h2>
        <div className="home-honour__meta">
          <p className="home-honour__issuer">Indian Academy of Sciences<br />Indian National Science Academy<br />National Academy of Sciences, India</p>
          <p>{honour.selection}</p>
          <Link className="minimal-link" href="/honours">View complete record →</Link>
        </div>
      </MotionReveal>
      <SrfpGallery compact />
    </section>
  );
}

export function HomePortalLinks() {
  return (
    <section className="home-portals" aria-label="Explore the research">
      <Image src="/images/home-mist.png" alt="Mist moving over a dense evergreen forest." fill sizes="100vw" />
      <div className="home-portals__veil" aria-hidden="true" />
      <div className="page-shell home-portals__inner">
        <p className="eyebrow">Explore the evidence</p>
        <nav aria-label="Research destinations">
          <Link href="/research"><span>01</span><strong>Research work</strong><i>↗</i></Link>
          <Link href="/log"><span>02</span><strong>Research log</strong><i>↗</i></Link>
        </nav>
      </div>
    </section>
  );
}

export function ShortJourney() {
  const selected = [journey[0], journey[1], journey[3], journey[5]];
  return (
    <section className="minimal-section home-journey">
      <div className="content-shell">
        <MotionReveal className="minimal-section__heading"><p className="eyebrow">Journey</p><h2>Four turning points.</h2></MotionReveal>
        <ol>{selected.map((item, index) => <li key={`${item.year}-${item.title}`}><span>0{index + 1}</span><time>{item.year}</time><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
        <Link className="minimal-link" href="/journey">Complete journey →</Link>
      </div>
    </section>
  );
}
