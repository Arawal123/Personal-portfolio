import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { z } from "zod";

const logFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  project: z.enum(["vara-pinn", "safegraph-cav"]),
  date: z.string(),
  dateEnd: z.string().nullable(),
  dateDisplay: z.string(),
  dateConfidence: z.enum(["exact", "approximate", "reconstructed", "mixed"]),
  entryTypes: z.array(z.enum(["experiment-note", "technical-essay", "reading-note", "progress-update"])),
  summary: z.string(),
  tags: z.array(z.string()),
  featured: z.boolean(),
  negativeResult: z.boolean(),
  visibility: z.enum(["public", "private", "unlisted"]),
  draft: z.boolean(),
  sourceFile: z.string(),
  sourceLineStart: z.number(),
  sourceLineEnd: z.number(),
  lastReviewed: z.string()
});

export type ResearchLogEntry = z.infer<typeof logFrontmatterSchema> & {
  body: string;
  readingMinutes: number;
};

function parseValue(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

export function parseContentFile(source: string): ResearchLogEntry {
  const normalized = source.replace(/\r\n/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error("Research-log content is missing frontmatter.");
  const raw: Record<string, unknown> = {};
  for (const line of match[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator < 1) continue;
    raw[line.slice(0, separator).trim()] = parseValue(line.slice(separator + 1).trim());
  }
  const frontmatter = logFrontmatterSchema.parse(raw);
  const body = match[2].trim();
  const readingMinutes = Math.max(2, Math.ceil(body.split(/\s+/).length / 220));
  return { ...frontmatter, body, readingMinutes };
}

const logsRoot = path.join(process.cwd(), "content", "logs");

const readAllLogs = cache(async (): Promise<ResearchLogEntry[]> => {
  const projectDirectories = await fs.readdir(logsRoot, { withFileTypes: true });
  const logs: ResearchLogEntry[] = [];
  for (const directory of projectDirectories.filter((entry) => entry.isDirectory())) {
    const directoryPath = path.join(logsRoot, directory.name);
    const files = (await fs.readdir(directoryPath)).filter((file) => file.endsWith(".mdx"));
    const entries = await Promise.all(
      files.map(async (file) => parseContentFile(await fs.readFile(path.join(directoryPath, file), "utf8")))
    );
    logs.push(...entries.filter((entry) => !entry.draft));
  }
  return logs.sort((a, b) => b.date.localeCompare(a.date));
});

export const getAllLogs = cache(async (): Promise<ResearchLogEntry[]> =>
  (await readAllLogs()).filter((entry) => entry.visibility === "public")
);

export const getLogBySlug = cache(async (slug: string) => {
  const logs = await getAllLogs();
  return logs.find((entry) => entry.slug === slug);
});

export async function getLogsForProject(project: ResearchLogEntry["project"]) {
  return (await getAllLogs()).filter((entry) => entry.project === project);
}
