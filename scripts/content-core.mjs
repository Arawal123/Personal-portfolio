import { createHash } from "node:crypto";
import { z } from "zod";

export const projectSchema = z.enum(["vara-pinn", "safegraph-cav"]);
export const dateConfidenceSchema = z.enum([
  "exact",
  "approximate",
  "reconstructed",
  "mixed"
]);
export const entryTypeSchema = z.enum([
  "experiment-note",
  "technical-essay",
  "reading-note",
  "progress-update"
]);
export const visibilitySchema = z.enum(["public", "private", "unlisted"]);
export const publicationStatusSchema = z.enum([
  "Published",
  "Accepted",
  "Under Review",
  "Submitted",
  "Preprint",
  "In Preparation"
]);

export const logFrontmatterSchema = z.object({
  title: z.string().min(3),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  project: projectSchema,
  date: z.string().regex(/^\d{4}-\d{2}(?:-\d{2})?$/),
  dateEnd: z.string().regex(/^\d{4}-\d{2}(?:-\d{2})?$/).nullable(),
  dateDisplay: z.string().min(3),
  dateConfidence: dateConfidenceSchema,
  entryTypes: z.array(entryTypeSchema).min(1),
  summary: z.string().min(20),
  tags: z.array(z.string().min(1)).min(1),
  featured: z.boolean(),
  negativeResult: z.boolean(),
  visibility: visibilitySchema,
  draft: z.boolean(),
  sourceFile: z.string().min(1),
  sourceLineStart: z.number().int().positive(),
  sourceLineEnd: z.number().int().positive(),
  lastReviewed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
});

const monthNumbers = {
  JANUARY: "01",
  FEBRUARY: "02",
  MARCH: "03",
  APRIL: "04",
  MAY: "05",
  JUNE: "06",
  JULY: "07",
  AUGUST: "08",
  SEPTEMBER: "09",
  OCTOBER: "10",
  NOVEMBER: "11",
  DECEMBER: "12"
};

export function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[’']/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

function titleCase(value) {
  return value
    .toLowerCase()
    .replace(/\b(?:vara|pinn|pde|cfd|eaai|cacc|sumo|traci|ieee|i4c|rar|srfp)\b/g, (part) =>
      part.toUpperCase()
    )
    .replace(/(^|[\s–—:-])([a-z])/g, (_, before, letter) => before + letter.toUpperCase());
}

function normalizeDateToken(value) {
  const upper = value.toUpperCase().replace(/\s+/g, " ").trim();
  const match = upper.match(/^(\d{1,2})(?:-(\d{1,2}))?\s+([A-Z]+)\s+(\d{4})$/);
  if (!match) return null;
  const [, dayStart, dayEnd, month, year] = match;
  const monthNumber = monthNumbers[month];
  if (!monthNumber) return null;
  return {
    date: `${year}-${monthNumber}-${dayStart.padStart(2, "0")}`,
    dateEnd: dayEnd
      ? `${year}-${monthNumber}-${dayEnd.padStart(2, "0")}`
      : null
  };
}

export function parseDateDisplay(value) {
  const clean = value.toUpperCase().replace(/\s+/g, " ").trim();
  if (clean.includes("EARLY TO MID MAY 2026")) {
    return { date: "2026-05", dateEnd: null };
  }

  const crossMonth = clean.match(
    /^(\d{1,2})\s+([A-Z]+)\s*-\s*(\d{1,2})\s+([A-Z]+)\s+(\d{4})$/
  );
  if (crossMonth) {
    const [, startDay, startMonth, endDay, endMonth, year] = crossMonth;
    return {
      date: `${year}-${monthNumbers[startMonth]}-${startDay.padStart(2, "0")}`,
      dateEnd: `${year}-${monthNumbers[endMonth]}-${endDay.padStart(2, "0")}`
    };
  }

  return normalizeDateToken(clean) ?? { date: "2026-01", dateEnd: null };
}

function confidenceFromLabel(label) {
  const upper = label.toUpperCase();
  const hasExact = upper.includes("EXACT");
  const hasApproximate = upper.includes("APPROXIMATE");
  const hasReconstructed =
    upper.includes("RETROSPECTIVE") || upper.includes("RECONSTRUCTED");
  if ([hasExact, hasApproximate, hasReconstructed].filter(Boolean).length > 1) {
    return "mixed";
  }
  if (hasExact) return "exact";
  if (hasApproximate) return "approximate";
  return "reconstructed";
}

function detectEntryTypes(text) {
  const mappings = [
    [/^EXPERIMENT NOTES?(?::.*)?$/m, "experiment-note"],
    [/^TECHNICAL ESSAYS?(?::.*)?$/m, "technical-essay"],
    [/^READING NOTES?(?::.*)?$/m, "reading-note"],
    [/^PROGRESS UPDATES?(?::.*)?$/m, "progress-update"]
  ];
  const types = mappings.filter(([pattern]) => pattern.test(text)).map(([, type]) => type);
  return types.length ? types : ["progress-update"];
}

function cleanBody(lines) {
  return lines
    .filter((line) => !/^(={5,}|-{5,})$/.test(line.trim()))
    .map((line) => {
      const trimmed = line.trim();
      if (/^EXPERIMENT NOTES?(?::.*)?$/.test(trimmed)) return "## Experiment Note";
      if (/^TECHNICAL ESSAYS?(?::.*)?$/.test(trimmed)) return "## Technical Essay";
      if (/^READING NOTES?(?::.*)?$/.test(trimmed)) return "## Reading Note";
      if (/^PROGRESS UPDATES?(?::.*)?$/.test(trimmed)) return "## Progress Update";
      return line.replaceAll("+/-", "±");
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function firstMeaningfulParagraph(body) {
  const paragraphs = body.split(/\n\s*\n/);
  const meaningful = paragraphs.filter((part) => {
      const trimmed = part.trim();
      return (
        trimmed &&
        !trimmed.startsWith("#") &&
        !trimmed.startsWith(">") &&
        !/^(Recorded by|Approximate dates|Repository:)/i.test(trimmed)
      );
    });
  const paragraph = meaningful.find((part) => !part.trim().endsWith(":")) ?? meaningful[0] ?? "A reconstructed research milestone preserved from the supplied project journal.";
  const compact = paragraph.replace(/\s+/g, " ").replace(/^[-*]\s*/, "").trim();
  const firstSentence = compact.match(/^.*?[.!?](?:\s|$)/)?.[0]?.trim();
  if (firstSentence && firstSentence.length <= 300) return firstSentence;
  if (compact.length <= 260) return /[.!?]$/.test(compact) ? compact : `${compact}.`;
  const clipped = compact.slice(0, 250);
  const sentenceEnd = Math.max(
    clipped.lastIndexOf("."),
    clipped.lastIndexOf("!"),
    clipped.lastIndexOf("?")
  );
  if (sentenceEnd > 100) return clipped.slice(0, sentenceEnd + 1).trim();
  const wordEnd = clipped.lastIndexOf(" ");
  return `${clipped.slice(0, wordEnd > 120 ? wordEnd : 250).replace(/[,:;\s]+$/, "")}.`;
}

const privateSlugs = new Set([
  "2026-06-22-manuscript-completion-and-first-arxiv-submission-attempt",
  "2026-06-24-similarity-screening-and-final-submission-coordination",
  "2026-06-25-final-precheck-and-ieee-i4c-2026-submission",
  "2026-07-22-submission-metadata-and-authorship-audit"
]);

const unlistedSlugs = new Set([
  "2026-06-20-major-manuscript-version-compiled",
  "2026-06-23-draft-circulated-for-review-under-a-control-centered-title",
  "2026-06-25-post-submission-repository-and-portfolio-consolidation",
  "2026-06-30-submission-polish-integrity-review-and-surgical-edits",
  "2026-07-13-declarations-and-submission-completeness",
  "2026-07-30-final-identified-and-anonymized-manuscript-updates",
  "2026-07-31-retrospective-consolidation-for-the-research-log-website",
  "2026-07-31-retrospective-research-log-reconstruction"
]);

const featuredSlugs = new Set([
  "2026-05-origin-of-the-idea",
  "2026-05-21-first-complete-vara-pinn-v3-codebase",
  "2026-05-25-five-seed-kovasznay-evidence-and-benchmark-expansion",
  "2026-05-26-reference-free-cavity-control-and-the-first-major-revert",
  "2026-06-07-generalized-vara-controller-v2",
  "2026-06-12-formalizing-the-threat-model-and-attack-generator",
  "2026-06-15-runtime-shield-implementation-and-interpretation",
  "2026-06-17-main-held-out-benchmark-and-the-central-empirical-result",
  "2026-06-19-invalid-communication-noise-sweep-discovered-and-excluded"
]);

const negativeResultSlugs = new Set([
  "2026-05-26-reference-free-cavity-control-and-the-first-major-revert",
  "2026-05-29-patch-aware-cavity-control-and-optimizer-schedule-caution",
  "2026-06-08-hard-boundary-streamfunction-formulation",
  "2026-06-11-near-wall-repair-and-low-reynolds-stabilization",
  "2026-06-13-cavity-formulation-crisis-and-rebalancing",
  "2026-06-15-sparse-cfd-reconstruction-and-a-long-debugging-cycle",
  "2026-06-11-repository-setup-naming-import-failure-and-infrastructure-repair",
  "2026-06-11-sumo-traci-setup-and-the-netgenerate-failure",
  "2026-06-19-invalid-communication-noise-sweep-discovered-and-excluded"
]);

function visibilityForSlug(slug) {
  if (privateSlugs.has(slug)) return "private";
  if (unlistedSlugs.has(slug)) return "unlisted";
  return "public";
}

function isNegativeResult(slug) {
  return negativeResultSlugs.has(slug);
}

function tagsForEntry(project, slug, text) {
  const tags = project === "vara-pinn" ? ["VARA-PINN", "Scientific ML"] : ["SafeGraph-CAV", "Cyber-Physical Systems"];
  const candidates = [
    ["Kovasznay", /Kovasznay/i],
    ["Lid-driven cavity", /cavity/i],
    ["Adaptive control", /controller|adaptive/i],
    ["Ablation", /ablation/i],
    ["Reproducibility", /reproducib|integrity|audit/i],
    ["Submission", /submission|manuscript/i],
    ["Runtime shield", /shield/i],
    ["CACC", /CACC/i],
    ["SUMO", /SUMO|TraCI/i],
    ["Attack evaluation", /attack|FDI|replay|collusion/i],
  ];
  for (const [tag, pattern] of candidates) {
    if (pattern.test(text) && !tags.includes(tag)) tags.push(tag);
    if (tags.length === 6) break;
  }
  if (negativeResultSlugs.has(slug) && !tags.includes("Negative result") && tags.length < 6) tags.push("Negative result");
  return tags;
}

function uniqueSlug(base, used) {
  let slug = base;
  let suffix = 2;
  while (used.has(slug)) {
    slug = `${base}-${suffix}`;
    suffix += 1;
  }
  used.add(slug);
  return slug;
}

export function extractVaraEntries(sourceText, sourceFile = "FULL_RESEARCH_LOG.txt") {
  const lines = sourceText.replace(/\r\n/g, "\n").split("\n");
  const starts = [];
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed === "ORIGIN OF THE IDEA - APPROXIMATELY EARLY TO MID MAY 2026") {
      starts.push({ index, dateDisplay: "Approximately early to mid May 2026", title: "Origin of the idea", confidence: "approximate" });
      return;
    }
    const match = trimmed.match(
      /^(\d{1,2}(?:-\d{1,2})?\s+[A-Z]+(?:\s*-\s*\d{1,2}\s+[A-Z]+)?\s+2026)\s+-\s+(.+)$/
    );
    if (match) {
      const previous = lines.slice(Math.max(0, index - 2), index).join(" ");
      starts.push({
        index,
        dateDisplay: titleCase(match[1]),
        title: titleCase(match[2]),
        confidence: /approximate|reconstructed/i.test(previous) ? "reconstructed" : "exact"
      });
    }
  });

  const used = new Set();
  return starts.map((start, position) => {
    const end = position + 1 < starts.length ? starts[position + 1].index - 1 : lines.length - 1;
    const rawLines = lines.slice(start.index + 1, end + 1);
    const body = cleanBody(rawLines);
    const parsedDate = parseDateDisplay(start.dateDisplay);
    const slug = uniqueSlug(slugify(`${parsedDate.date}-${start.title}`), used);
    return logFrontmatterSchema.parse({
      title: start.title,
      slug,
      project: "vara-pinn",
      ...parsedDate,
      dateDisplay: start.dateDisplay,
      dateConfidence: start.confidence,
      entryTypes: detectEntryTypes(body),
      summary: firstMeaningfulParagraph(body),
      tags: tagsForEntry("vara-pinn", slug, `${start.title}\n${body}`),
      featured: featuredSlugs.has(slug),
      negativeResult: isNegativeResult(slug),
      visibility: visibilityForSlug(slug),
      draft: false,
      sourceFile,
      sourceLineStart: start.index + 1,
      sourceLineEnd: end + 1,
      lastReviewed: "2026-07-31"
    });
  }).map((frontmatter, index) => ({
    frontmatter,
    body: cleanBody(lines.slice(starts[index].index + 1, (starts[index + 1]?.index ?? lines.length)))
  }));
}

export function extractSafeGraphEntries(sourceText, sourceFile = "SafeGraph-CAV_Full_Research_Log.txt") {
  const lines = sourceText.replace(/\r\n/g, "\n").split("\n");
  const starts = [];
  lines.forEach((line, index) => {
    const match = line.trim().match(/^(.+?2026)\s+\[([^\]]+)\]$/);
    const nextTitle = lines[index + 1]?.trim();
    if (match && nextTitle && !/^[-=]+$/.test(nextTitle)) {
      starts.push({
        index,
        dateDisplay: titleCase(match[1]),
        title: nextTitle,
        confidence: confidenceFromLabel(match[2])
      });
    }
  });

  const used = new Set();
  return starts.map((start, position) => {
    const end = position + 1 < starts.length ? starts[position + 1].index - 1 : lines.length - 1;
    const body = cleanBody(lines.slice(start.index + 2, end + 1));
    const parsedDate = parseDateDisplay(start.dateDisplay);
    const slug = uniqueSlug(slugify(`${parsedDate.date}-${start.title}`), used);
    const frontmatter = logFrontmatterSchema.parse({
      title: start.title,
      slug,
      project: "safegraph-cav",
      ...parsedDate,
      dateDisplay: start.dateDisplay,
      dateConfidence: start.confidence,
      entryTypes: detectEntryTypes(body),
      summary: firstMeaningfulParagraph(body),
      tags: tagsForEntry("safegraph-cav", slug, `${start.title}\n${body}`),
      featured: featuredSlugs.has(slug),
      negativeResult: isNegativeResult(slug),
      visibility: visibilityForSlug(slug),
      draft: false,
      sourceFile,
      sourceLineStart: start.index + 1,
      sourceLineEnd: end + 1,
      lastReviewed: "2026-07-31"
    });
    return { frontmatter, body };
  });
}

export function serializeEntry({ frontmatter, body }) {
  const orderedKeys = [
    "title", "slug", "project", "date", "dateEnd", "dateDisplay",
    "dateConfidence", "entryTypes", "summary", "tags", "featured", "negativeResult", "visibility",
    "draft", "sourceFile", "sourceLineStart", "sourceLineEnd", "lastReviewed"
  ];
  const yaml = orderedKeys.map((key) => `${key}: ${JSON.stringify(frontmatter[key])}`).join("\n");
  return `---\n${yaml}\n---\n\n${body.trim()}\n`;
}

export function parseFrontmatter(source) {
  const match = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error("Missing frontmatter delimiters");
  const values = {};
  for (const line of match[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator < 1) continue;
    const key = line.slice(0, separator).trim();
    const raw = line.slice(separator + 1).trim();
    try {
      values[key] = JSON.parse(raw);
    } catch {
      values[key] = raw;
    }
  }
  return { frontmatter: logFrontmatterSchema.parse(values), body: match[2].trim() };
}

export function sourceDigest(value) {
  return createHash("sha256").update(value).digest("hex");
}

export function assertUniqueEntries(entries) {
  const seen = new Set();
  for (const entry of entries) {
    const key = `${entry.frontmatter.project}:${entry.frontmatter.slug}`;
    if (seen.has(key)) throw new Error(`Duplicate research-log slug: ${key}`);
    seen.add(key);
  }
}
