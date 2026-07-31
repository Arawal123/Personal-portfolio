import type { MetadataRoute } from "next";
import { researchProjects, siteUrl, workProjects } from "@/data/profile";
import { getAllLogs } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const logs = await getAllLogs();
  const routes = ["", "/research", "/log", "/publications", "/work", "/honours", "/journey", "/profile", "/about", "/cv", "/contact"];
  return [
    ...routes.map((route) => ({ url: `${siteUrl}${route}`, lastModified: "2026-07-31", changeFrequency: route === "/log" ? "weekly" as const : "monthly" as const, priority: route === "" ? 1 : 0.8 })),
    ...researchProjects.map((project) => ({ url: `${siteUrl}/research/${project.slug}`, lastModified: "2026-07-31", changeFrequency: "monthly" as const, priority: 0.9 })),
    ...workProjects.map((project) => ({ url: `${siteUrl}/work/${project.slug}`, lastModified: "2026-07-31", changeFrequency: "monthly" as const, priority: 0.7 })),
    ...logs.map((log) => ({ url: `${siteUrl}/log/${log.slug}`, lastModified: log.lastReviewed, changeFrequency: "yearly" as const, priority: 0.6 }))
  ];
}
