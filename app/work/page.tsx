import type { Metadata } from "next";
import PageIntro from "@/components/layout/PageIntro";
import WorkArchive from "@/components/work/WorkArchive";

export const metadata: Metadata = { title: "Engineering Work", description: "Selected engineering systems across algorithms, database workflows, and geospatial analysis.", alternates: { canonical: "/work" } };
export default function WorkPage() { return <main id="main-content" className="route-page"><PageIntro eyebrow="Selected engineering" title="Proof of work, not a logo wall." lead="Projects are presented through the problem, system, role, and artefact—not a percentage bar or decorative technology grid." /><WorkArchive /></main>; }
