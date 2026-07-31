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
  const initialFilters = {
    query: scalar(params.q) ?? "",
    project: project === "vara-pinn" || project === "safegraph-cav" ? project : "all",
    type: ["experiment-note", "technical-essay", "reading-note", "progress-update"].includes(type ?? "") ? type! : "all",
    confidence: ["exact", "approximate", "reconstructed", "mixed"].includes(confidence ?? "") ? confidence! : "all"
  };
  const previews = logs.map(({ body, ...entry }) => {
    void body;
    return entry;
  });
  return (
    <main id="main-content" className="route-page">
      <PageIntro eyebrow="Research journal · 46 milestones" title="The work, including the reversals." lead="These entries are retrospective reconstructions from repository history, manuscripts, project records, and remembered decisions. Some dates are exact; others are approximate. Negative experiments are intentionally retained." aside={<p className="provenance-note">This archive is not represented as a verbatim contemporaneous laboratory notebook. Each entry carries its source file, source line range, and date-confidence label.</p>} />
      <section className="route-section page-shell"><LogArchive logs={previews} initialFilters={initialFilters} /></section>
    </main>
  );
}
