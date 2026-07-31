import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import { identity } from "@/data/profile";

export const metadata: Metadata = { title: "Curriculum Vitae", description: "View Arawal Shukla’s current curriculum vitae and evidence-led profile.", alternates: { canonical: "/cv" } };
export default function CvPage() { return <main id="main-content" className="route-page"><PageIntro eyebrow="Curriculum vitae" title="The concise document. The deeper evidence." lead="The CV is maintained as a Drive-hosted document. The profile route provides a fast web review; the research and journal routes contain the full experimental context." /><section className="route-section content-shell cv-portal"><div><span>Primary document</span><h2>Arawal Shukla · Curriculum Vitae</h2><p>B.Tech CSE · Research · Software Engineering · Machine Learning Systems</p><a href={identity.cv} target="_blank" rel="noopener noreferrer">Open current CV ↗</a></div><div><p className="eyebrow">Continue on the site</p><Link href="/profile">90-second profile →</Link><Link href="/research">Research evidence →</Link><Link href="/publications">Manuscript status →</Link><Link href="/honours">Honours record →</Link></div></section></main>; }
