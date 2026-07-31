import Link from "next/link";
import { identity } from "@/data/profile";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell site-footer__compact">
        <span>Arawal Shukla · 2026</span>
        <nav aria-label="Footer navigation">
          <Link href="/research">Research</Link>
          <Link href="/log">Research Log</Link>
          <a href={identity.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
