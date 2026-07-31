import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageIntro from "@/components/layout/PageIntro";

export const metadata: Metadata = { title: "Contact", description: "Contact Arawal Shukla for thoughtful research collaborations and technical opportunities.", alternates: { canonical: "/contact" } };
export default function ContactPage() { return <main id="main-content" className="route-page"><PageIntro eyebrow="Contact" title="A useful conversation can begin with one precise question." lead="Research collaborations, engineering opportunities, and conversations around Scientific ML, adaptive intelligent systems, or cyber-physical reliability are welcome." /><Contact /></main>; }
