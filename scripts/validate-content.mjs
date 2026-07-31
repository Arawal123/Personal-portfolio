import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { assertUniqueEntries, parseFrontmatter } from "./content-core.mjs";

const root = process.cwd();
const logsRoot = path.join(root, "content", "logs");
const projects = await readdir(logsRoot, { withFileTypes: true });
const entries = [];

for (const project of projects.filter((entry) => entry.isDirectory())) {
  const directory = path.join(logsRoot, project.name);
  const files = (await readdir(directory)).filter((file) => file.endsWith(".mdx"));
  for (const file of files) {
    const parsed = parseFrontmatter(await readFile(path.join(directory, file), "utf8"));
    if (`${parsed.frontmatter.slug}.mdx` !== file) {
      throw new Error(`Filename/slug mismatch: ${project.name}/${file}`);
    }
    if (parsed.frontmatter.project !== project.name) {
      throw new Error(`Directory/project mismatch: ${project.name}/${file}`);
    }
    if (!parsed.body.trim()) throw new Error(`Empty research log: ${project.name}/${file}`);
    entries.push(parsed);
  }
}

assertUniqueEntries(entries);
console.log(`Validated ${entries.length} research-log entries across ${projects.length} projects.`);
