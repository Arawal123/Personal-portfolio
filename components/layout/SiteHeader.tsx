"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import CommandPalette, { type SearchItem } from "@/components/search/CommandPalette";

const nav = [
  ["Research", "/research"], ["Work", "/work"], ["Log", "/log"],
  ["Journey", "/journey"], ["About", "/about"], ["CV", "/cv"]
] as const;

export default function SiteHeader({ searchItems }: { searchItems: SearchItem[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="page-shell site-nav" aria-label="Primary navigation">
        <Link href="/" className="wordmark focus-ring" onClick={() => setMenuOpen(false)}>Arawal Shukla</Link>
        <div className="site-nav__links">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}>{label}</Link>
          ))}
        </div>
        <div className="site-nav__actions">
          <CommandPalette items={searchItems} />
          <button type="button" className="menu-trigger" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      {menuOpen ? (
        <div id="mobile-menu" className="mobile-menu">
          <nav className="page-shell" aria-label="Mobile navigation">
            {nav.map(([label, href], index) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}><span>{String(index + 1).padStart(2, "0")}</span>{label}</Link>)}
            <div><Link href="/honours" onClick={() => setMenuOpen(false)}>Honours</Link><Link href="/publications" onClick={() => setMenuOpen(false)}>Publications</Link><Link href="/profile" onClick={() => setMenuOpen(false)}>Profile</Link><Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
