# FullStack Academy RC8.7 — Home and personal study workspace

This release builds on RC8.6 and preserves the RC8.4 design and reference content. Home and the reference library retain their original photos, logo, technology icons and styling. The old Courses page is now Topics; Courses is a separate university coursebook catalogue.

## Upgrade an existing installation

1. Extract the ZIP into a clean folder and keep the previous installation and its `.env` as a backup.
2. Copy your own `.env` into the new project. It is intentionally not included in this archive. Never commit it.
3. Keep the same Supabase project. No new SQL is required if `supabase/rc8_1_upgrade.sql` was already applied with the existing schema, membership and MFA setup. Do not reset the database or disable RLS.
4. Use a supported Node version (Node 24 recommended) and run:

```bash
npm ci
npm test
npm run dev
```

Open the local address printed by Astro. Run `npm run build` successfully before publishing.

## Navigation

- Home: the same hero, original light/dark photographs and Featured courses, Featured topics and Featured tutorials for visitors and signed-in users. Only account actions and the hero buttons differ; the existing account approval/MFA notices still appear when necessary.
- Courses: 13 academic coursebooks, including 76 expanded DevOps lessons, 10 Python lessons and six existing introductory lessons in each of 11 other coursebooks. These are developing learning materials, not completed university qualifications.
- Topics: the original 12 expandable subject areas and their grouped reference tutorials.
- Tutorials: the original searchable reference library, including the original hero artwork, subject cards, A–Z views and 18 development stages. The 539 specialist tutorial entries remain unchanged; guided coursebooks are no longer included in search results.
- Dashboard: shown only to an approved signed-in user satisfying the existing MFA rules. Direct guest access to any dashboard tab or the old My Library link displays the sign-in gate, not private records.

### Dashboard views

- Overview (`#dashboard`): overall academic progress, resume link, up to three in-progress courses and reference summary.
- My courses (`#dashboard/courses`): all 13 coursebooks, completion and progress by part.
- My tutorials (`#dashboard/tutorials`): reference lesson totals, saved tutorial progress and subject-area summaries.
- My library (`#dashboard/library`): course and reference notes, favorites, bookmarks, original module notes. The old `#my-library` route remains valid.
- Assessments (`#dashboard/assessments`): saved introductory subject exams, original module exam history and links to practice assessments. Coursebook quizzes and checklists remain session-only.
- Activity (`#dashboard/activity`): existing study streak, seven calendar days of recorded visits in Stockholm time, and up to 30 recently opened resources. Visits do not measure lesson completion or time spent.

Use the tab links or browser Back/Forward. No new database tables or columns are introduced.

All 14,309 original tutorial progress keys remain valid; 86 new lesson records were added. The original 11 long DevOps chapters are archived inside the DevOps coursebook; their existing saved notes and completion records remain accessible but do not count as completion of the new sequence. The 16 original modules and previous exam history remain accessible. Coursebook and reference progress are displayed separately using the existing protected `tutorial_progress` table. Every active DevOps lesson includes an interactive knowledge check and independent practice checklist. The 95 questions and 228 activities supplement the existing theory, code and labs. The 35 original SVG diagrams are reused at 77 positions across the active DevOps course. The checklist and quiz results are session-only practice activities, not saved exams; use Save progress and notes to persist lesson completion. The dashboard now prioritizes coursebook progress and displays per-part completion and resume links, independently of reference progress. Existing area exams are retained as introductory checks.

Session authentication, approval, MFA and database scripts are unchanged. Sign out on shared devices; browser session restoration may restore tab storage.

## Validation and local acceptance

40 automated tests passed; the full content scan verified 552 resource outlines and 14,395 lesson bodies. TypeScript/TSX syntax checked. All curriculum files, public assets and Supabase scripts are byte-identical to RC8.6. A complete Astro production build and live browser/Supabase testing are not verified here: the available Node 22.16.0 is below the locked Astro requirement of 22.23.4, and offline npm installation failed on missing cached dependencies.

- Check Home, Courses, Topics and Tutorials as a guest. Dashboard must not appear.
- Open DevOps and Python coursebooks, test chapter navigation and reading mode. Try the interactive knowledge checks and independent practice checklists.
- Sign in with an approved account, verify Dashboard appears and notes/completion save correctly. Complete one active course lesson, save, return to Dashboard and check the matching course and part progress; uncheck and save to test reversal. Confirm the reference totals do not change.
- Reopen a previous note and archived DevOps chapter; check favorites, history and existing exams.
- Compare the public and approved-user Home pages: the hero and featured sections should match. Personal study records appear only in the dashboard and existing lesson tools.
- Navigate all six dashboard tabs, use browser Back/Forward, and test the old `#my-library` link. Verify activity shows only recorded days.
- Sign out and open each dashboard subroute directly. Confirm private records are not accessible.

`npm run test:content` is an optional full disk scan. No content generation occurs at normal startup. If development file watching stalls on Windows, use `ACADEMY_NO_WATCH=1 npm run dev` in Git Bash and restart after edits.
