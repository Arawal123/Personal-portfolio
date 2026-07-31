import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import { workProjects } from "@/data/profile";

export const metadata: Metadata = { title: "Engineering Work", description: "Selected engineering systems across algorithms, database workflows, and geospatial analysis.", alternates: { canonical: "/work" } };
export default function WorkPage() { return <main id="main-content" className="route-page"><PageIntro eyebrow="Selected engineering" title="Proof of work, not a logo wall." lead="Projects are presented through the problem, system, role, and artefact—not a percentage bar or decorative technology grid." /><section className="route-section page-shell work-index">{workProjects.map((project, index) => <article key={project.slug}><div className="work-index__image"><Image src={project.image} alt={`Interface from ${project.title}`} fill sizes="(max-width: 900px) 100vw, 48vw" /></div><div><span>0{index + 1} · {project.category}</span><h2>{project.title}</h2><p>{project.problem}</p><strong>{project.built}</strong><div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="link-row"><Link href={`/work/${project.slug}`}>Case study ↗</Link><a href={project.repository} target="_blank" rel="noopener noreferrer">Repository ↗</a>{"live" in project && project.live ? <a href={project.live} target="_blank" rel="noopener noreferrer">Live ↗</a> : null}</div></div></article>)}</section></main>; }
