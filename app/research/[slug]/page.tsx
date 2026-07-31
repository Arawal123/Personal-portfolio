import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchitectureFlow from "@/components/research/ArchitectureFlow";
import ReadingProgress from "@/components/content/ReadingProgress";
import StatusBadge from "@/components/content/StatusBadge";
import { getResearchProject, researchProjects, siteUrl } from "@/data/profile";
import { getLogsForProject } from "@/lib/content";

export function generateStaticParams() { return researchProjects.map((project) => ({ slug: project.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getResearchProject(slug);
  if (!project) return { title: "Research project" };
  return { title: project.acronym, description: project.thesis, alternates: { canonical: `/research/${project.slug}` }, openGraph: { title: project.title, description: project.thesis, url: `${siteUrl}/research/${project.slug}`, type: "article" } };
}

const toc = [["overview", "Overview"], ["question", "Question"], ["contribution", "Contribution"], ["architecture", "Architecture"], ["methodology", "Methodology"], ["results", "Results"], ["ablations", "Ablations"], ["failures", "Failures"], ["limitations", "Limitations"], ["reproducibility", "Reproducibility"], ["logs", "Related logs"]] as const;

export default async function ResearchDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getResearchProject(slug);
  if (!project) notFound();
  const logs = await getLogsForProject(project.slug);
  const jsonLd = { "@context": "https://schema.org", "@type": "ScholarlyArticle", headline: project.title, author: { "@type": "Person", name: "Arawal Shukla" }, dateModified: "2026-07-31", url: `${siteUrl}/research/${project.slug}`, codeRepository: project.repository };
  return (
    <main id="main-content" className="research-detail">
      <ReadingProgress />
      <header className={`research-hero ${project.slug === "safegraph-cav" ? "research-hero--dark" : ""}`}>
        <div className="page-shell"><Link href="/research" className="back-link">← Research index</Link><div className="research-hero__meta"><span>{project.year}</span><StatusBadge>{project.status}</StatusBadge><span>{project.role}</span></div><p className="eyebrow">{project.acronym}</p><h1>{project.title}</h1><p className="research-hero__thesis">{project.thesis}</p><div className="research-hero__people">{project.people.map((person) => <span key={person}>{person}</span>)}</div><div className="link-row"><a href={project.repository} target="_blank" rel="noopener noreferrer">Repository ↗</a><Link href="/publications">Manuscript record ↗</Link></div></div>
      </header>
      <div className="page-shell research-reading-layout">
        <aside className="research-toc"><span>On this page</span><nav>{toc.map(([href, label]) => <a key={href} href={`#${href}`}>{label}</a>)}</nav><small>Last updated<br />{project.lastUpdated}</small></aside>
        <article className="research-article">
          <section id="overview" className="research-overview"><p className="eyebrow">Thirty-second overview</p><dl><div><dt>Problem</dt><dd>{project.why}</dd></div><div><dt>Contribution</dt><dd>{project.contribution}</dd></div><div><dt>Evidence</dt><dd>{project.metrics[0].context}</dd></div><div><dt>Status</dt><dd>{project.status} to {project.venue}. Not represented as accepted or published.</dd></div></dl></section>
          <section id="question"><p className="eyebrow">Research question</p><h2>{project.question}</h2><p>{project.why}</p></section>
          <section id="contribution"><p className="eyebrow">Contribution</p><h2>What was built—and what I did.</h2><p>{project.contribution}</p><blockquote>{project.personalContribution}</blockquote></section>
          <section id="architecture"><p className="eyebrow">System architecture</p><h2>A sequence of bounded decisions.</h2><ArchitectureFlow steps={project.architecture} /></section>
          <section id="methodology"><p className="eyebrow">Methodology</p><h2>Protocol before headline.</h2><dl className="method-grid">{project.methodology.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></section>
          <section id="results"><p className="eyebrow">Validated results</p><h2>Metrics with their benchmark attached.</h2><div className="metrics-grid">{project.metrics.map((metric) => <article key={metric.value + metric.label}><strong>{metric.value}</strong><span>{metric.label}</span><p>{metric.context}</p></article>)}</div><ul className="evidence-list">{project.evidence.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section id="ablations"><p className="eyebrow">Ablations & mechanism evidence</p><h2>Which layer actually mattered?</h2><ul className="evidence-list">{project.ablations.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section id="failures" className="research-warning"><p className="eyebrow">What failed or remained difficult</p><h2>Negative results belong in the method.</h2><ul>{project.failures.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section id="limitations"><p className="eyebrow">Limitations & threats to validity</p><h2>The boundary of the claim.</h2><ol className="numbered-evidence">{project.limitations.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol></section>
          <section id="reproducibility"><p className="eyebrow">Reproducibility</p><h2>Artefacts intended to survive the notebook.</h2><ul className="evidence-list">{project.reproducibility.map((item) => <li key={item}>{item}</li>)}</ul><a className="editorial-link" href={project.repository} target="_blank" rel="noopener noreferrer">Inspect repository →</a></section>
          <section id="logs"><p className="eyebrow">Related research journal</p><h2>{logs.length} milestones preserve the development trail.</h2><div className="related-log-list">{logs.slice(0, 8).map((log) => <Link key={log.slug} href={`/log/${log.slug}`}><time dateTime={log.date}>{log.dateDisplay}</time><span>{log.title}</span><i>{log.dateConfidence}</i></Link>)}</div><Link className="editorial-link" href={`/log?project=${project.slug}`}>Open the full project timeline →</Link></section>
        </article>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </main>
  );
}
