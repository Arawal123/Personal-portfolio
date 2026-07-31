import Link from "next/link";
import { identity } from "@/data/profile";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell site-footer__main">
        <p className="eyebrow">Arawal Shukla · 2026</p>
        <p className="site-footer__statement">Questions become systems.<br />Systems become evidence.</p>
        <div className="site-footer__links">
          <Link href="/research">Research</Link><Link href="/log">Journal</Link><Link href="/profile">Profile</Link>
          <a href={identity.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={identity.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="page-shell site-footer__bottom"><span>Built as a living research profile.</span><Link href="/contact">Start a conversation →</Link></div>
    </footer>
  );
}
