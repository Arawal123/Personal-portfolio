import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  assertUniqueEntries,
  extractSafeGraphEntries,
  extractVaraEntries,
  parseDateDisplay,
  publicationStatusSchema,
  serializeEntry,
  parseFrontmatter,
  slugify
} from "../scripts/content-core.mjs";

test("slug generation is stable and URL-safe", () => {
  assert.equal(slugify("VARA-PINN: Matched Neutral / Action Probes"), "vara-pinn-matched-neutral-action-probes");
});

test("date ranges preserve both ends", () => {
  assert.deepEqual(parseDateDisplay("30 June - 2 July 2026"), {
    date: "2026-06-30",
    dateEnd: "2026-07-02"
  });
});

test("publication statuses reject invented states", () => {
  assert.equal(publicationStatusSchema.parse("Submitted"), "Submitted");
  assert.throws(() => publicationStatusSchema.parse("Published-ish"));
});

test("frontmatter round-trips through the repository format", () => {
  const entry = extractVaraEntries(`VARA-PINN FULL RESEARCH LOG\n=====\n21 MAY 2026 - FIRST SYSTEM\n=====\nEXPERIMENT NOTES\n\nA sufficiently descriptive experimental summary for validation.`, "fixture.txt")[0];
  const parsed = parseFrontmatter(serializeEntry(entry));
  assert.equal(parsed.frontmatter.slug, entry.frontmatter.slug);
  assert.match(parsed.body, /Experiment Note/);
});

test("both supplied journals produce unique milestone entries", async () => {
  const vara = extractVaraEntries(await readFile("content/sources/FULL_RESEARCH_LOG.txt", "utf8"));
  const safe = extractSafeGraphEntries(await readFile("content/sources/SafeGraph-CAV_Full_Research_Log.txt", "utf8"));
  assert.equal(vara.length, 22);
  assert.equal(safe.length, 24);
  assert.doesNotThrow(() => assertUniqueEntries([...vara, ...safe]));
  assert.equal([...vara, ...safe].filter((entry) => entry.frontmatter.visibility === "public").length, 34);
  assert.equal([...vara, ...safe].filter((entry) => entry.frontmatter.negativeResult).length, 9);
  assert.equal(safe.find((entry) => entry.frontmatter.slug.includes("arxiv-submission-attempt"))?.frontmatter.visibility, "private");
});
