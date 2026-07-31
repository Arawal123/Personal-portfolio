import { honours, identity, journey, publications, researchProjects, workProjects } from "@/data/profile";
import { getAllLogs } from "@/lib/content";

export const dynamic = "force-static";

export async function GET() {
  const logs = await getAllLogs();
  const items = [
    ...researchProjects.map((item) => ({ type: "Research", title: item.acronym, summary: item.thesis, href: `/research/${item.slug}`, meta: item.status, tags: item.tags })),
    ...logs.map((item) => ({ type: "Log", title: item.title, summary: item.summary, href: `/log/${item.slug}`, meta: item.dateDisplay, tags: item.tags })),
    ...workProjects.map((item) => ({ type: "Work", title: item.title, summary: item.built, href: `/work/${item.slug}`, meta: item.category, tags: [...item.stack] })),
    ...publications.map((item) => ({ type: "Publication", title: item.title, summary: item.abstract, href: "/publications", meta: item.status })),
    ...honours.map((item) => ({ type: "Honour", title: item.title, summary: item.selection, href: "/honours", meta: item.date })),
    ...journey.map((item) => ({ type: "Journey", title: item.title, summary: item.text, href: "/journey", meta: item.year })),
    { type: "Profile", title: identity.education, summary: identity.statement, href: "/profile", meta: "Academic profile" }
  ];

  return Response.json(items, {
    headers: { "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800" }
  });
}
