import { getAllLogs } from "@/lib/content";
import { siteUrl } from "@/data/profile";

function escapeXml(value: string) { return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;"); }

export async function GET() {
  const logs = await getAllLogs();
  const items = logs.slice(0, 30).map((log) => `<item><title>${escapeXml(log.title)}</title><link>${siteUrl}/log/${log.slug}</link><guid>${siteUrl}/log/${log.slug}</guid><description>${escapeXml(log.summary)}</description><pubDate>${new Date(`${log.date.length === 7 ? `${log.date}-01` : log.date}T00:00:00Z`).toUTCString()}</pubDate></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Arawal Shukla · Research Journal</title><link>${siteUrl}/log</link><description>Research notes, experiments, failures, and progress updates.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
