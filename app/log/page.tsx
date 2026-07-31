import type { Metadata } from "next";
import PageIntro from "@/components/layout/PageIntro";
import LogArchive from "@/components/logs/LogArchive";
import { getAllLogs } from "@/lib/content";

export const metadata: Metadata = { title: "Research Journal", description: "A searchable archive of reconstructed experiment notes, technical essays, reading notes, progress updates, failures, and research decisions.", alternates: { canonical: "/log" } };

function scalar(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function LogPage({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const logs = await getAllLogs();
  const params = await searchParams;
  const project = scalar(params.project);
  const type = scalar(params.type);
  const confidence = scalar(params.confidence);
  const year = scalar(params.year);
  const tag = scalar(params.tag);
  const negative = scalar(params.negative);
  const featured = scalar(params.featured);
  const initialFilters = {
    query: scalar(params.q) ?? "",
    project: project === "vara-pinn" || project === "safegraph-cav" ? project : "all",
    type: ["experiment-note", "technical-essay", "reading-note", "progress-update"].includes(type ?? "") ? type! : "all",
    confidence: ["exact", "approximate", "reconstructed", "mixed"].includes(confidence ?? "") ? confidence! : "all",
    year: year && /^\d{4}$/.test(year) ? year : "all",
    tag: tag ?? "all",
    negative: negative === "yes" || negative === "no" ? negative : "all",
    featured: featured === "yes" || featured === "no" ? featured : "all"
  };
  const previews = logs.map(({ body, ...entry }) => {
    void body;
    return entry;
  });
  return (
    <main id="main-content" className="route-page">
      <PageIntro eyebrow={`Research log · ${logs.length} public entries`} title="The work, including the reversals." lead="A chronological record reconstructed from repository history, manuscripts, project records, and remembered decisions. Negative experiments remain visible; administrative and sensitive records do not." aside={<p className="provenance-note">Dates may be exact, approximate, reconstructed, or mixed. Every entry carries its source range and review date.</p>} />
      <section className="route-section page-shell"><LogArchive logs={previews} initialFilters={initialFilters} /></section>
    </main>
  );
}
