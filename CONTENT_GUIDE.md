# Content guide

The site separates editorial presentation from structured facts. Research projects, publications, honours, journey milestones, work, and profile facts live in `data/profile.ts`. Research-journal entries live as MDX files under `content/logs/<project>/`.

## Add a research-journal entry

Run:

```powershell
npm run log:new -- vara-pinn "Entry title"
```

or:

```powershell
npm run log:new -- safegraph-cav "Entry title"
```

The command creates a private draft MDX file. Open it, replace the summary and body, set `draft` to `false`, choose its visibility deliberately, and run `npm run content:validate`. Deleting the MDX file removes the source record; prefer `private` when a record should remain preserved without becoming public.

## Frontmatter fields

- `title`, `slug`, `project`: identity and route.
- `date`, `dateEnd`, `dateDisplay`: sortable date plus the exact public-facing label. Month-only dates such as `2026-05` are supported when a day is not defensible.
- `dateConfidence`: `exact`, `approximate`, `reconstructed`, or `mixed`.
- `entryTypes`: one or more of `experiment-note`, `technical-essay`, `reading-note`, `progress-update`.
- `summary`, `tags`, `featured`, `negativeResult`, `draft`: archive and search fields.
- `visibility`: `public`, `unlisted`, or `private`. Only `public` entries appear in routes, search, the homepage, project timelines, RSS, and metadata. `unlisted` and `private` records remain in the content archive but have no public route.
- `sourceFile`, `sourceLineStart`, `sourceLineEnd`: provenance.
- `lastReviewed`: final factual review date.

The renderer supports headings, paragraphs, ordered and unordered lists, blockquotes, and fenced code. Keep advanced JSX out of log MDX so entries remain portable.

## Update a publication status

Open `data/profile.ts`. Update the matching project’s `status` and `venue` only after the new state is verified. Allowed public language is: `Published`, `Accepted`, `Under Review`, `Submitted`, `Preprint`, or `In Preparation`. The current typed project model intentionally permits only `Submitted`; expand the union deliberately when a status genuinely changes. The Publications page is generated from the same project data, so do not duplicate the record elsewhere.

## Add or edit research, work, honours, or journey content

- Research: edit `researchProjects` in `data/profile.ts`.
- Engineering work: edit `workProjects`; omit `repository` or `live` links if no real URL exists.
- Honours: edit `honours`; keep the issuer and selection scope exact.
- Journey: edit `journey`; future dates must be labelled as expected, not completed.

## Images

Use real photographs and project captures in `public/images/` and `public/projects/`. Prefer a descriptive filename, retain the original, provide accurate alt text, and use a crop that does not obscure the subject. Do not add stock or generated portraits.

## Search indexing

The compact index is fetched only when Cmd/Ctrl + K is first opened. It includes typed profile data and public, non-draft MDX logs; private and unlisted entries never enter the browser payload. No external search service is required.
