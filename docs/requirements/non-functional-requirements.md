# Non-functional requirements

RC8.7 baseline. Source implemented means code/schema exists, not independently verified in production. Verification required means release acceptance remains open. Proposed items require review.

## Security

### NFR-001 — Per-user isolation

**Must · Source implemented**

Protected records shall be restricted to the authenticated record owner using PostgreSQL RLS.

Source: `supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#nfr-001).

### NFR-002 — Approval enforcement

**Must · Source implemented**

Protected data authorization shall enforce verified, approved membership at the database layer.

Source: `supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#nfr-002).

### NFR-003 — Mandatory owner MFA

**Must · Source implemented**

Owner administration and private owner access shall require AAL2.

Source: `supabase/schema.sql; src/App.tsx`. [Acceptance criteria](acceptance-criteria.md#nfr-003).

### NFR-004 — No privilege escalation

**Must · Source implemented**

Ordinary users shall not be able to modify their own role, approval status or audit trail.

Source: `supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#nfr-004).

### NFR-005 — MFA enforcement in database

**Must · Source implemented**

Protected learning records shall enforce enrolled-factor MFA as well as frontend gating.

Source: `supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#nfr-005).

### NFR-006 — Credential hygiene

**Must · Verification required**

Private tokens, passwords and service-role credentials shall not be committed or delivered to the browser.

Source: `.gitignore; .env.example; src/db.ts`. [Acceptance criteria](acceptance-criteria.md#nfr-006).

### NFR-007 — Input and data integrity

**Must · Source implemented**

Database constraints shall reject unsupported statuses, invalid scores and out-of-range note sizes.

Source: `supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#nfr-007).

### NFR-008 — Playground isolation

**Must · Source implemented**

Web playground content shall run in a sandbox that does not share the parent origin.

Source: `src/LearningTools.tsx`. [Acceptance criteria](acceptance-criteria.md#nfr-008).

### NFR-019 — Dependency review

**Must · Verification required**

Release dependencies shall be reviewed for known vulnerabilities and remediation impact.

Source: `package.json; package-lock.json`. [Acceptance criteria](acceptance-criteria.md#nfr-019).

## Privacy

### NFR-009 — Session handling

**Must · Source implemented**

Private session state shall not be stored in persistent localStorage by the Supabase client.

Source: `src/db.ts`. [Acceptance criteria](acceptance-criteria.md#nfr-009).

## Usability

### NFR-010 — Responsive layout

**Should · Verification required**

The website shall support readable navigation and content on desktop, tablet and phone sizes.

Source: `src/styles.css`. [Acceptance criteria](acceptance-criteria.md#nfr-010).

## Accessibility

### NFR-011 — Keyboard and semantic access

**Must · Verification required**

Core navigation, controls and learning material shall be usable with keyboard and accessible names.

Source: `src/App.tsx; src/Coursebooks.tsx; src/Markdown.tsx`. [Acceptance criteria](acceptance-criteria.md#nfr-011).

## Performance

### NFR-012 — On-demand content

**Must · Source implemented**

The application shall fetch individual lesson content on demand rather than loading the full reference corpus at startup.

Source: `src/tutorialContent.ts; LAZY-LOADING.md`. [Acceptance criteria](acceptance-criteria.md#nfr-012).

## Reliability

### NFR-013 — Persistent records

**Must · Verification required**

Saved progress, notes and exam attempts shall survive refresh and a new authenticated session.

Source: `src/TutorialProgress.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#nfr-013).

### NFR-014 — Content integrity

**Must · Source implemented**

Generated outlines, lesson identifiers and progress indexes shall be consistent and reference existing assets.

Source: `scripts/verify-tutorial-content.mjs; tests/`. [Acceptance criteria](acceptance-criteria.md#nfr-014).

## Maintainability

### NFR-015 — Stable learning identifiers

**Must · Source implemented**

Content updates shall preserve existing lesson keys unless an explicit migration is planned.

Source: `public/progress-index.json; scripts/generate-progress-index.mjs`. [Acceptance criteria](acceptance-criteria.md#nfr-015).

### NFR-016 — Reproducible installation

**Must · Verification required**

The project shall install using its committed lockfile and compatible Node runtime.

Source: `package.json; package-lock.json; .github/workflows/deploy.yml`. [Acceptance criteria](acceptance-criteria.md#nfr-016).

### NFR-020 — Requirements traceability

**Should · Proposed**

The maintained requirement IDs shall link to acceptance criteria, source evidence and GitHub issue titles.

Source: `docs/requirements/; scripts/import-requirements.ps1`. [Acceptance criteria](acceptance-criteria.md#nfr-020).

## Delivery

### NFR-017 — Static deployment

**Must · Verification required**

The production website shall deploy via GitHub Actions to Pages under the configured base path.

Source: `.github/workflows/deploy.yml; astro.config.mjs`. [Acceptance criteria](acceptance-criteria.md#nfr-017).

## Cost

### NFR-018 — Free-tier operation

**Should · Verification required**

The personal edition should operate without recurring hosting charges within provider free-tier limits.

Source: `README.md`. [Acceptance criteria](acceptance-criteria.md#nfr-018).
