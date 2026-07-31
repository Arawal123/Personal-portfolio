import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { logFrontmatterSchema, serializeEntry, slugify } from "./content-core.mjs";

const root = process.cwd();
const project = process.argv[2];
const title = process.argv.slice(3).join(" ").trim();
if (!project || !title) {
  console.error('Usage: npm run log:new -- <vara-pinn|safegraph-cav> "Entry title"');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const slug = slugify(`${today}-${title}`);
const frontmatter = logFrontmatterSchema.parse({
  title,
  slug,
  project,
  date: today,
  dateEnd: null,
  dateDisplay: today,
  dateConfidence: "exact",
  entryTypes: ["progress-update"],
  summary: "Replace this summary with a concise, factual account of the research milestone.",
  tags: [project === "vara-pinn" ? "VARA-PINN" : "SafeGraph-CAV"],
  featured: false,
  negativeResult: false,
  visibility: "private",
  draft: true,
  sourceFile: "manual-entry",
  sourceLineStart: 1,
  sourceLineEnd: 1,
  lastReviewed: today
});
const destination = path.join(root, "content", "logs", project, `${slug}.mdx`);
await mkdir(path.dirname(destination), { recursive: true });
try {
  await access(destination);
  throw new Error(`Entry already exists: ${destination}`);
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}
await writeFile(
  destination,
  serializeEntry({
    frontmatter,
    body: "## Progress Update\n\nDescribe what changed, why it mattered, and what evidence now exists.\n\n## Next\n\n- Record the next concrete experiment or review step."
  }),
  "utf8"
);
console.log(path.relative(root, destination));
