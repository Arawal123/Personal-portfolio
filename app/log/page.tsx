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
  const initialQuery = scalar(params.q) ?? "";
  const previews = logs.map(({ body, ...entry }) => {
    void body;
    return entry;
  });
  return (
    <main id="main-content" className="route-page log-page">
      <PageIntro eyebrow={`Research log · ${logs.length} public entries`} title="The work, including the reversals." lead="A chronological record reconstructed from repository history, manuscripts, project records, and remembered decisions. Negative experiments remain visible; administrative and sensitive records do not." aside={<p className="provenance-note">Dates may be exact, approximate, reconstructed, or mixed. Every entry carries its source range and review date.</p>} />
      <section className="route-section page-shell"><LogArchive logs={previews} initialQuery={initialQuery} /></section>
    </main>
  );
}
