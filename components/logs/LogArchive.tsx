"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ResearchLogEntry } from "@/lib/content";

type LogPreview = Omit<ResearchLogEntry, "body">;
type LogFilters = { query: string; project: string; type: string; confidence: string };

const projectLabels = { "vara-pinn": "VARA-PINN", "safegraph-cav": "SafeGraph-CAV" } as const;

export default function LogArchive({ logs, initialFilters }: { logs: LogPreview[]; initialFilters: LogFilters }) {
  const [query, setQuery] = useState(initialFilters.query);
  const [project, setProject] = useState(initialFilters.project);
  const [type, setType] = useState(initialFilters.type);
  const [confidence, setConfidence] = useState(initialFilters.confidence);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (project !== "all") params.set("project", project);
    if (type !== "all") params.set("type", type);
    if (confidence !== "all") params.set("confidence", confidence);
    const next = params.size ? `${window.location.pathname}?${params}` : window.location.pathname;
    window.history.replaceState(null, "", next);
  }, [query, project, type, confidence]);

  const filtered = useMemo(() => logs.filter((log) => {
    const haystack = `${log.title} ${log.summary} ${log.tags.join(" ")}`.toLowerCase();
    return (!query || haystack.includes(query.toLowerCase())) &&
      (project === "all" || log.project === project) &&
      (type === "all" || log.entryTypes.includes(type as ResearchLogEntry["entryTypes"][number])) &&
      (confidence === "all" || log.dateConfidence === confidence);
  }), [logs, query, project, type, confidence]);

  return (
    <div className="log-archive">
      <div className="log-filters" aria-label="Research log filters">
        <label className="log-search"><span>Search archive</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Method, failure, benchmark…" /></label>
        <label><span>Project</span><select value={project} onChange={(event) => setProject(event.target.value)}><option value="all">All projects</option><option value="vara-pinn">VARA-PINN</option><option value="safegraph-cav">SafeGraph-CAV</option></select></label>
        <label><span>Entry type</span><select value={type} onChange={(event) => setType(event.target.value)}><option value="all">All types</option><option value="experiment-note">Experiment note</option><option value="technical-essay">Technical essay</option><option value="reading-note">Reading note</option><option value="progress-update">Progress update</option></select></label>
        <label><span>Provenance</span><select value={confidence} onChange={(event) => setConfidence(event.target.value)}><option value="all">All confidence</option><option value="exact">Exact</option><option value="approximate">Approximate</option><option value="reconstructed">Reconstructed</option><option value="mixed">Mixed</option></select></label>
      </div>
      <div className="log-archive__count">Showing {filtered.length} of {logs.length} reconstructed milestones</div>
      <div className="log-list">
        {filtered.map((log, index) => (
          <article key={log.slug}>
            <div className="log-list__rail"><span>{String(index + 1).padStart(2, "0")}</span><time dateTime={log.date}>{log.dateDisplay}</time></div>
            <Link href={`/log/${log.slug}`} className="log-list__content focus-ring">
              <div><span>{projectLabels[log.project]}</span><span>{log.dateConfidence}</span><span>{log.readingMinutes} min</span></div>
              <h2>{log.title}</h2><p>{log.summary}</p>
              <ul>{log.entryTypes.map((entryType) => <li key={entryType}>{entryType.replaceAll("-", " ")}</li>)}</ul>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
