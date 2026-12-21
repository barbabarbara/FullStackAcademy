# FullStack Academy — Getting started

## Local setup

Use Node.js 24 and npm. Keep the existing `.env` and Supabase project if you already have a working installation. Never commit credentials.

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm ci
npm test
npm run dev
```

Open the address printed by Astro. Public browsing works without Supabase; protected learning records require a configured Supabase project. See [README](README.md) for environment variables and authentication redirects.

## Database setup

- **New project:** run [schema.sql](supabase/schema.sql) in Supabase SQL Editor. Register and verify the intended owner, then follow the README's owner bootstrap instructions. Verify the owner UUID before making changes.
- **Working project:** leave its tables, users and data unchanged. The repository schema is an installation baseline, not a command to reset or reinstall an existing database.
- **Inspection:** [verify.sql](supabase/verify.sql) reports expected tables and policies, function security settings, the registration trigger and grants without modifying data. Inspect each result; this is not a full live authorization test.

Do not disable RLS. Keep email confirmation enabled. Owner administration requires a verified TOTP factor and MFA-authenticated session.

## Learning experience

Home presents the same learning catalogue for visitors and approved members. Courses contains 13 academic coursebooks (152 active lessons); Topics provides 12 expandable subject areas. Tutorials is the reference catalogue of 539 planned topics and starter outlines. Dashboard is the private study workspace, with Overview, My courses, My tutorials, My library, Assessments and Activity tabs.

Coursebook and reference progress are counted separately from the same user-specific progress records. Original module notes and assessments remain accessible. Coursebook quizzes and practical checklists are practice-session activities; save lesson completion and notes explicitly to persist them. Activity measures recorded visits, not time spent or lesson completions.

## Acceptance checks before deployment

```powershell
npm test
npm run test:content
npm run build
npm run preview
```

- Check Home, Courses, Topics and Tutorials as a guest. Dashboard must not appear.
- Open coursebooks and reference readers; test navigation, diagrams, quizzes and checklists.
- Check light/dark mode and mobile layout.
- Verify sign-up, confirmation, sign-in, recovery and sign-out.
- Verify pending, rejected and suspended membership cannot read/write private records; verify ordinary members cannot promote themselves or administer other accounts.
- Verify owner administration requires MFA; verify an enrolled member requires MFA for private records. Use two separate test accounts to verify cross-account isolation with actual Supabase API calls.
- Save a completed course lesson and note, then check course and part progress; confirm reference totals do not change. Test reversing completion, notes, favorites, bookmarks, saved exams and activity.
- Check all six dashboard tabs and direct guest access to private routes. Explicitly sign out on shared devices.
- Verify the production build and authentication redirect URLs before publishing.

See [LAZY-LOADING.md](LAZY-LOADING.md) for content authoring and loading details.
