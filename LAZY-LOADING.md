# Lazy-loaded content and progress

The application separates the reference catalogue, coursebook metadata and individual lesson bodies. Tutorial outlines and numbered lesson JSON files are fetched on demand from `public/tutorial-content/`. Navigation aborts obsolete lesson requests. The static assets respect the configured Astro base path. Figures are fetched when their lesson is opened.

The 13 coursebooks and 539 reference topics share the lesson loader. The progress index (`public/progress-index.json`) contains stable lesson identifiers, not full lesson bodies. Authorized views fetch the index when needed; coursebook completion counts active coursebook keys separately from reference and archived records. Personal progress and notes persist through Supabase. The private dashboard mounts its relevant view after access checks. Home does not mount personal learning records.

## Authoring workflow

The content generator is manual, not part of normal application startup. When editing the tutorial source, regenerate the assets and commit source and generated files together:

```powershell
npm run tutorials:generate
npm run test:content
npm test
```

For progress-index generation only, use `npm run progress:generate`. Preserve existing tutorial and lesson identifiers; renaming them can disconnect saved learning records. Review generated content before committing. For production verification, run `npm run build` and `npm run preview`.
