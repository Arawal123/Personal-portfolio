"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ResearchLogEntry } from "@/lib/content";

type LogPreview = Omit<ResearchLogEntry, "body">;

const projectLabels = { "vara-pinn": "VARA-PINN", "safegraph-cav": "SafeGraph-CAV" } as const;
const monthFormatter = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export default function LogArchive({ logs, initialQuery }: { logs: LogPreview[]; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    window.history.replaceState(null, "", params.size ? `${window.location.pathname}?${params}` : window.location.pathname);
  }, [query]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? logs.filter((log) => log.title.toLowerCase().includes(needle)) : logs;
  }, [query, logs]);

  const groups = useMemo(() => {
    const grouped = new Map<string, LogPreview[]>();
    filtered.forEach((log) => {
      const month = log.date.slice(0, 7);
      grouped.set(month, [...(grouped.get(month) ?? []), log]);
    });
    return [...grouped.entries()];
  }, [filtered]);

  return (
    <div className="log-archive">
      <div className="log-name-search">
        <label htmlFor="log-entry-name">Search by entry name</label>
        <div>
          <i aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.2 4.2" />
            </svg>
          </i>
          <input id="log-entry-name" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Begin typing a title…" autoComplete="off" />
          {query ? <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button> : null}
        </div>
      </div>
      <div className="log-archive__count" aria-live="polite">
        <AnimatePresence mode="popLayout">
          <motion.span key={filtered.length} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>{filtered.length}</motion.span>
        </AnimatePresence>{" "}of {logs.length} public entries
      </div>
      <div className="log-months">
        {groups.map(([month, entries]) => (
          <section key={month} className="log-month">
            <header><h2>{monthFormatter.format(new Date(`${month}-01T00:00:00Z`))}</h2><span>{entries.length} {entries.length === 1 ? "entry" : "entries"}</span></header>
            <div className="log-list">
              {entries.map((log) => (
                <article key={log.slug}>
                  <div className="log-list__rail"><time dateTime={log.date}>{log.dateDisplay}</time></div>
                  <Link href={`/log/${log.slug}`} className="log-list__content focus-ring">
                    <div><span>{projectLabels[log.project]}</span><span>{log.dateConfidence}</span>{log.negativeResult ? <span>negative result</span> : null}{log.featured ? <span>featured</span> : null}</div>
                    <h3>{log.title}</h3><p>{log.summary}</p>
                    <small>{log.entryTypes.map((entryType) => entryType.replaceAll("-", " ")).join(" · ")} · {log.readingMinutes} min</small>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}
        {!groups.length ? <p className="log-empty">No public entry title matches “{query}”.</p> : null}
      </div>
    </div>
  );
}
