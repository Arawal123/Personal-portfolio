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
  return (
    <main id="main-content" className="log-detail">
      <ReadingProgress />
      <header className="page-shell log-detail__hero"><Link className="back-link" href="/log">← Research journal</Link><div className="log-detail__meta"><span>{log.project === "vara-pinn" ? "VARA-PINN" : "SafeGraph-CAV"}</span><span>{log.dateConfidence}</span><span>{log.readingMinutes} min read</span></div><time dateTime={log.date}>{log.dateDisplay}{log.dateEnd ? " · Range preserved" : ""}</time><h1>{log.title}</h1><p>{log.summary}</p><div className="tag-row">{log.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></header>
      <div className="page-shell log-reading-layout"><aside><span>Entry types</span>{log.entryTypes.map((type) => <p key={type}>{type.replaceAll("-", " ")}</p>)}<span>Provenance</span><p>{log.sourceFile}<br />Lines {log.sourceLineStart}–{log.sourceLineEnd}</p><span>Reviewed</span><p>{log.lastReviewed}</p></aside><article><MarkdownBody body={log.body} /><footer><p>This reconstruction preserves the original source prose and editorial confidence label. It may be refined for clarity without converting an approximate date or empirical result into a stronger claim.</p><Link href={`/research/${log.project}`}>Related case study →</Link></footer></article></div>
    </main>
  );
}
