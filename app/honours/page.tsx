import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import SrfpGallery from "@/components/honours/SrfpGallery";
import { honours } from "@/data/profile";

export const metadata: Metadata = { title: "Honours & Awards", description: "Honours and research recognition, including the Science Academies’ Summer Research Fellowship Programme 2026.", alternates: { canonical: "/honours" } };
export default function HonoursPage() { const honour = honours[0]; return <main id="main-content" className="route-page"><PageIntro eyebrow="Honours & Awards" title="Recognition as an opening, not a conclusion." lead="A precise record of fellowships and awards, with selection context kept intact." /><section className="route-section page-shell honour-record"><div className="honour-record__year">2026</div><article><span>{honour.category}</span><h2>{honour.title}</h2><p className="honour-record__issuer">{honour.issuer}</p><blockquote>{honour.selection}</blockquote><p>{honour.description}</p><Link href={honour.relatedHref}>See the research journey ↗</Link></article></section><SrfpGallery /></main>; }
