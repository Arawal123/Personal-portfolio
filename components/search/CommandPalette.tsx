"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export type SearchItem = {
  type: string;
  title: string;
  summary: string;
  href: string;
  meta?: string;
  tags?: string[];
};

function score(item: SearchItem, query: string) {
  const haystack = `${item.title} ${item.summary} ${item.meta ?? ""} ${(item.tags ?? []).join(" ")}`.toLowerCase();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.every((word) => haystack.includes(word))) return -1;
  let total = 0;
  for (const word of words) {
    if (item.title.toLowerCase().startsWith(word)) total += 6;
    else if (item.title.toLowerCase().includes(word)) total += 4;
    else total += 1;
  }
  return total;
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [items, setItems] = useState<SearchItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const normalized = query.trim();
    if (!normalized) return items.slice(0, 8);
    return items
      .map((item) => ({ item, score: score(item, normalized) }))
      .filter((result) => result.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((result) => result.item);
  }, [items, query]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (open) {
      const frame = requestAnimationFrame(() => inputRef.current?.focus());
      document.documentElement.classList.add("overlay-open");
      return () => cancelAnimationFrame(frame);
    }
    document.documentElement.classList.remove("overlay-open");
  }, [open]);

  useEffect(() => {
    if (!open || loaded) return;
    const controller = new AbortController();
    fetch("/search-index.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<SearchItem[]>;
      })
      .then((searchItems) => {
        setItems(searchItems);
        setLoaded(true);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLoadError(true);
      });
    return () => controller.abort();
  }, [loaded, open]);

  function onDialogKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => Math.min(value + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(value - 1, 0));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      setOpen(false);
      router.push(results[active].href);
    } else if (event.key === "Tab" && dialogRef.current) {
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>('button, input, a[href]')];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  }

  return (
    <>
      <button className="nav-search focus-ring" type="button" onClick={() => setOpen(true)} aria-label="Open site search">
        <span>Search</span><kbd>⌘K</kbd>
      </button>
      {open ? (
        <div className="command-overlay" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) setOpen(false); }}>
          <div ref={dialogRef} className="command-palette" role="dialog" aria-modal="true" aria-label="Search this site" onKeyDown={onDialogKeyDown}>
            <div className="command-palette__top">
              <label htmlFor="site-search">Search research, work, honours, and the journal</label>
              <button type="button" onClick={() => setOpen(false)}>Close</button>
            </div>
            <input
              ref={inputRef}
              id="site-search"
              value={query}
              onChange={(event) => { setQuery(event.target.value); setActive(0); }}
              placeholder="Try ‘rollback’, ‘SRFP’, or ‘runtime shield’"
              autoComplete="off"
            />
            <div className="command-results" aria-live="polite">
              {!loaded && !loadError ? <p className="command-empty">Loading the public archive…</p> : results.length ? results.map((item, index) => (
                <Link key={`${item.type}-${item.href}`} href={item.href} className={index === active ? "is-active" : ""} onMouseEnter={() => setActive(index)} onClick={() => setOpen(false)}>
                  <span>{item.type}{item.meta ? ` · ${item.meta}` : ""}</span>
                  <strong>{item.title}</strong>
                  <p>{item.summary}</p>
                </Link>
              )) : <p className="command-empty">{loadError ? "Search is temporarily unavailable." : "No exact thread found. Try a method, project, or year."}</p>}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
