import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";
import {
  assertUniqueEntries,
  extractSafeGraphEntries,
  extractVaraEntries,
  serializeEntry,
  sourceDigest
} from "./content-core.mjs";

const root = process.cwd();
const args = new Set(process.argv.slice(2));
const force = args.has("--force");

function valueAfter(flag, fallback) {
  const index = process.argv.indexOf(flag);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const sources = [
  {
    project: "vara-pinn",
    file: valueAfter("--vara", path.join(root, "content", "sources", "FULL_RESEARCH_LOG.txt")),
    extract: extractVaraEntries
  },
  {
    project: "safegraph-cav",
    file: valueAfter("--safegraph", path.join(root, "content", "sources", "SafeGraph-CAV_Full_Research_Log.txt")),
    extract: extractSafeGraphEntries
  }
];

const allEntries = [];
const sourceReports = [];
for (const source of sources) {
  const text = await readFile(source.file, "utf8");
  const entries = source.extract(text, path.basename(source.file));
  allEntries.push(...entries);
  sourceReports.push({
    project: source.project,
    file: path.basename(source.file),
    sha256: sourceDigest(text),
    entries: entries.length,
    sourceLines: text.replace(/\r\n/g, "\n").split("\n").length
  });
}

assertUniqueEntries(allEntries);

let generated = 0;
let skipped = 0;
for (const entry of allEntries) {
  const directory = path.join(root, "content", "logs", entry.frontmatter.project);
  const destination = path.join(directory, `${entry.frontmatter.slug}.mdx`);
  await mkdir(directory, { recursive: true });
  let exists = false;
  try {
    await access(destination);
    exists = true;
  } catch {}
  if (exists && !force) {
    skipped += 1;
    continue;
  }
  await writeFile(destination, serializeEntry(entry), "utf8");
  generated += 1;
}

const report = {
  schemaVersion: 2,
  generated,
  skipped,
  totalEntries: allEntries.length,
  sources: sourceReports
};
await writeFile(
  path.join(root, "content", "import-report.json"),
  `${JSON.stringify(report, null, 2)}\n`,
  "utf8"
);

console.log(JSON.stringify(report, null, 2));
