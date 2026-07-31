import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarkdownBody from "@/components/content/MarkdownBody";
import ReadingProgress from "@/components/content/ReadingProgress";
import { getAllLogs, getLogBySlug } from "@/lib/content";

export async function generateStaticParams() { return (await getAllLogs()).map((log) => ({ slug: log.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const log = await getLogBySlug(slug); return log ? { title: log.title, description: log.summary, alternates: { canonical: `/log/${log.slug}` } } : { title: "Research journal entry" }; }

export default async function LogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const log = await getLogBySlug(slug);
  if (!log) notFound();
  const logs = await getAllLogs();
  const currentIndex = logs.findIndex((entry) => entry.slug === log.slug);
  const newer = currentIndex > 0 ? logs[currentIndex - 1] : null;
  const older = currentIndex < logs.length - 1 ? logs[currentIndex + 1] : null;
  const related = logs.filter((entry) => entry.project === log.project && entry.slug !== log.slug).slice(0, 3);
  return (
    <main id="main-content" className="log-detail">
      <ReadingProgress />
      <header className="page-shell log-detail__hero"><Link className="back-link" href="/log">← Research log</Link><div className="log-detail__meta"><span>{log.project === "vara-pinn" ? "VARA-PINN" : "SafeGraph-CAV"}</span><span>{log.dateConfidence}</span>{log.negativeResult ? <span>negative result</span> : null}</div><time dateTime={log.date}>{log.dateDisplay}{log.dateEnd ? " · Range preserved" : ""}</time><h1>{log.title}</h1><p>{log.summary}</p></header>
      <div className="page-shell log-reading-layout">
        <aside><span>Entry type</span><p>{log.entryTypes.map((type) => type.replaceAll("-", " ")).join(" · ")}</p><span>Provenance</span><p>{log.sourceFile}<br />Lines {log.sourceLineStart}–{log.sourceLineEnd}</p><span>Last reviewed</span><p>{log.lastReviewed}</p><span>Reading time</span><p>{log.readingMinutes} min</p></aside>
        <article>
          <MarkdownBody body={log.body} />
          <section className="log-related"><p className="eyebrow">Related entries</p>{related.map((entry) => <Link key={entry.slug} href={`/log/${entry.slug}`}><time>{entry.dateDisplay}</time><span>{entry.title}</span></Link>)}</section>
          <footer><p>This reconstruction preserves the source range and editorial confidence label. An approximate date or empirical result is never strengthened during editing.</p><Link href={`/research/${log.project}`}>Related case study →</Link></footer>
        </article>
      </div>
      <nav className="page-shell log-pagination" aria-label="Adjacent research log entries">
        {older ? <Link href={`/log/${older.slug}`}><span>Older</span><strong>{older.title}</strong></Link> : <span />}
        {newer ? <Link href={`/log/${newer.slug}`}><span>Newer</span><strong>{newer.title}</strong></Link> : null}
      </nav>
    </main>
  );
}
