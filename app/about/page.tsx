import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "About", description: "Arawal Shukla is a pre-final-year Computer Science student working across scientific machine learning, adaptive AI, and cyber-physical systems.", alternates: { canonical: "/about" } };

const highlights = [
  ["Research", "VARA-PINN and SafeGraph-CAV"],
  ["Recognition", "Science Academies’ Summer Research Fellow · 2026"],
  ["Writing", "Two submitted research manuscripts"],
  ["Engineering", "Interactive, database, and geospatial systems"]
] as const;

export default function AboutPage() {
  return (
    <main id="main-content" className="route-page about-minimal">
      <header className="page-shell about-minimal__intro">
        <div><p className="eyebrow">About</p><h1>About Arawal Shukla</h1></div>
        <p>Pre-final-year B.Tech Computer Science and Engineering student at VIT Chennai, working across scientific machine learning, adaptive intelligent systems, and cyber-physical reliability.</p>
      </header>
      <section className="page-shell about-minimal__profile">
        <figure><Image src="/images/arawal-red.jpg" alt="Portrait of Arawal Shukla." fill sizes="(max-width: 760px) 92vw, 34vw" /></figure>
        <article>
          <p className="eyebrow">Research background</p>
          <h2>Scientific ML, adaptive AI, and cyber-physical systems.</h2>
          <p>My research focuses on systems that identify local failure, adapt under constraints, and keep the consequences of intervention measurable. I work through reproducible experiments, matched comparisons, ablations, and explicit limitations.</p>
          <div className="about-minimal__highlights">{highlights.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
          <nav className="link-row" aria-label="About links"><Link href="/research">Research →</Link><Link href="/work">Selected work →</Link><Link href="/profile">Full profile →</Link></nav>
        </article>
      </section>
    </main>
  );
}
