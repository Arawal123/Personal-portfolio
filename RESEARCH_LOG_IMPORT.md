# Research-log import

`scripts/import-research-logs.mjs` deterministically transforms both supplied retrospective journals into one MDX entry per dated milestone.

## Source files

- `content/sources/FULL_RESEARCH_LOG.txt` — VARA-PINN.
- `content/sources/SafeGraph-CAV_Full_Research_Log.txt` — SafeGraph-CAV / TrustGraph Platoon.

The archived source files are preserved unchanged. The importer records their SHA-256 digests, source-line counts, and generated-entry counts in `content/import-report.json`.

## Run the importer

```powershell
npm run logs:import
```

Existing entries are skipped, preventing duplicate imports. To regenerate imported entries after intentionally changing the parser or source archive:

```powershell
npm run logs:import -- --force
```

Alternate source paths can be supplied without modifying the archived originals:

```powershell
node scripts/import-research-logs.mjs --vara C:\path\FULL_RESEARCH_LOG.txt --safegraph C:\path\SafeGraph-CAV_Full_Research_Log.txt
```

## What the importer preserves

- Original date display and ranges.
- Exact, approximate, retrospective, or mixed confidence.
- Experiment notes, technical essays, reading notes, and progress updates.
- Full source prose, including reversals and negative results.
- Stable URL-safe slugs and source line ranges.
- Explicit `public`, `unlisted`, or `private` visibility without deleting source records.

The summary uses the first complete, meaningful source sentence; it does not generate a new scientific claim or publish sensitive administrative details.

## Validation and troubleshooting

Run `npm run content:validate`. Validation catches malformed frontmatter, invalid project or confidence values, filename/slug mismatches, empty entries, and duplicate slugs.

If the importer finds no entries, inspect the dated-heading format in the raw source. If an entry already exists, use `--force` only when overwriting the generated file is intentional. Manually authored entries should use `npm run log:new` and a non-source filename rather than being placed under an imported slug.
