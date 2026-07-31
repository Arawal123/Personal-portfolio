"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ResearchLogEntry } from "@/lib/content";

type LogPreview = Omit<ResearchLogEntry, "body">;
type LogFilters = {
  query: string;
  project: string;
  type: string;
  confidence: string;
  year: string;
  tag: string;
  negative: string;
  featured: string;
};

const projectLabels = { "vara-pinn": "VARA-PINN", "safegraph-cav": "SafeGraph-CAV" } as const;
const monthFormatter = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export default function LogArchive({ logs, initialFilters }: { logs: LogPreview[]; initialFilters: LogFilters }) {
  const [filters, setFilters] = useState(initialFilters);
  const update = (key: keyof LogFilters, value: string) => setFilters((current) => ({ ...current, [key]: value }));
  const years = useMemo(() => [...new Set(logs.map((log) => log.date.slice(0, 4)))].sort().reverse(), [logs]);
  const tags = useMemo(() => [...new Set(logs.flatMap((log) => log.tags))].sort(), [logs]);

  useEffect(() => {
    const params = new URLSearchParams();
    const mapping: [keyof LogFilters, string][] = [["query", "q"], ["project", "project"], ["type", "type"], ["confidence", "confidence"], ["year", "year"], ["tag", "tag"], ["negative", "negative"], ["featured", "featured"]];
    mapping.forEach(([key, param]) => {
      const value = filters[key];
      if (value && value !== "all") params.set(param, value);
    });
    window.history.replaceState(null, "", params.size ? `${window.location.pathname}?${params}` : window.location.pathname);
  }, [filters]);

  const filtered = useMemo(() => logs.filter((log) => {
    const haystack = `${log.title} ${log.summary} ${log.tags.join(" ")}`.toLowerCase();
    return (!filters.query || haystack.includes(filters.query.toLowerCase())) &&
      (filters.project === "all" || log.project === filters.project) &&
      (filters.type === "all" || log.entryTypes.includes(filters.type as ResearchLogEntry["entryTypes"][number])) &&
      (filters.confidence === "all" || log.dateConfidence === filters.confidence) &&
      (filters.year === "all" || log.date.startsWith(filters.year)) &&
      (filters.tag === "all" || log.tags.includes(filters.tag)) &&
      (filters.negative === "all" || log.negativeResult === (filters.negative === "yes")) &&
      (filters.featured === "all" || log.featured === (filters.featured === "yes"));
  }), [filters, logs]);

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
      <div className="log-filters" aria-label="Research log filters">
        <label className="log-search"><span>Search archive</span><input value={filters.query} onChange={(event) => update("query", event.target.value)} placeholder="Method, failure, benchmark…" /></label>
        <label><span>Project</span><select value={filters.project} onChange={(event) => update("project", event.target.value)}><option value="all">All projects</option><option value="vara-pinn">VARA-PINN</option><option value="safegraph-cav">SafeGraph-CAV</option></select></label>
        <label><span>Entry type</span><select value={filters.type} onChange={(event) => update("type", event.target.value)}><option value="all">All types</option><option value="experiment-note">Experiment note</option><option value="technical-essay">Technical essay</option><option value="reading-note">Reading note</option><option value="progress-update">Progress update</option></select></label>
        <label><span>Year</span><select value={filters.year} onChange={(event) => update("year", event.target.value)}><option value="all">All years</option>{years.map((year) => <option key={year}>{year}</option>)}</select></label>
        <label><span>Tag</span><select value={filters.tag} onChange={(event) => update("tag", event.target.value)}><option value="all">All tags</option>{tags.map((tag) => <option key={tag}>{tag}</option>)}</select></label>
        <label><span>Confidence</span><select value={filters.confidence} onChange={(event) => update("confidence", event.target.value)}><option value="all">All confidence</option><option value="exact">Exact</option><option value="approximate">Approximate</option><option value="reconstructed">Reconstructed</option><option value="mixed">Mixed</option></select></label>
        <label><span>Negative result</span><select value={filters.negative} onChange={(event) => update("negative", event.target.value)}><option value="all">All entries</option><option value="yes">Negative results</option><option value="no">Other entries</option></select></label>
        <label><span>Featured</span><select value={filters.featured} onChange={(event) => update("featured", event.target.value)}><option value="all">All entries</option><option value="yes">Featured only</option><option value="no">Unfeatured only</option></select></label>
      </div>
      <div className="log-archive__count">{filtered.length} of {logs.length} public entries</div>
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
        {!groups.length ? <p className="log-empty">No public entries match this combination.</p> : null}
      </div>
    </div>
  );
}
