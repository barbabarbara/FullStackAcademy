# RC7 — lesson-level loading
The library React component is dynamically imported when its route is opened. Tutorial JSON contains only metadata and outline; numbered JSON files contain individual lesson bodies. Lesson requests are aborted on navigation. Existing progress identifiers are unchanged. Static files work with GitHub Pages base paths. No SQL changes. The generator is manual, not a startup step. Note: this layout increases the number of static files; the existing watcher exclusion covers tutorial-content, but Windows startup performance remains unverified.

Run npm ci, npm test, npm run dev. For full content validation run npm run test:content.

## RC8.1
The learning overview and course assessments are lazy React routes. The separate public progress index (about 640 KB, no lesson bodies) is fetched only for authorized learning views. The 539 outlines and 14,232 lesson JSON files continue to load on demand. No new startup generator or Vite configuration changes. The SQL upgrade is required for private features; see START-HERE.md.

## RC8.2
12 new guided tutorials (77 lessons) use the existing on-demand JSON loader and progress table. The index includes 551 resources and 14,309 lesson records. Only the small syllabus metadata is loaded with Courses. Ordinary tests read representative assets; full validation remains opt-in via `npm run test:content`.

## RC8.3
All 11 DevOps lesson bodies expanded without changing paths or the progress index. The reader outline preference stores only a non-authentication display setting in localStorage. Lesson bodies continue to load individually on demand.

RC8.4 includes 35 local SVG illustrations in the eleven DevOps guided lessons. Figures are fetched by the browser only when needed; no new dependencies or database migrations.

## RC8.6
The 76 active DevOps lesson bodies remain individually fetched. The existing compact coursebook metadata includes interactive quiz and checklist definitions. No new packages or startup generators. Dashboard course completion is calculated from active lesson keys and the existing user-specific tutorial_progress rows; archived and reference records are excluded from course totals.

## RC8.7
Home no longer mounts the personal learning overview or personal library. The private dashboard is dynamically imported only for approved users; the six dashboard views mount their relevant content. The existing progress-index caching and lesson-content loading are unchanged.
