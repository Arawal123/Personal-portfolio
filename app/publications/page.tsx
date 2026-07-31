import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import StatusBadge from "@/components/content/StatusBadge";
import { publications } from "@/data/profile";

export const metadata: Metadata = { title: "Publications & Manuscripts", description: "A truthful record of Arawal Shukla’s submitted research manuscripts and related artefacts.", alternates: { canonical: "/publications" } };
export default function PublicationsPage() { return <main id="main-content" className="route-page"><PageIntro eyebrow="Scholarly record" title="Status before spectacle." lead="There are currently two submitted manuscripts. Neither is represented here as accepted or published." /><section className="route-section content-shell publication-list"><p className="eyebrow">Submitted</p>{publications.map((item, index) => <article key={item.slug}><span>0{index + 1}</span><div><StatusBadge>{item.status}</StatusBadge><h2>{item.title}</h2><p className="publication-list__authors">{item.authors}</p><p>{item.venue} · {item.year}</p><p>{item.abstract}</p><div className="link-row"><Link href={item.projectHref}>Project evidence ↗</Link><a href={item.repository} target="_blank" rel="noopener noreferrer">Code ↗</a></div><small>Last updated {item.lastUpdated}</small></div></article>)}</section></main>; }
