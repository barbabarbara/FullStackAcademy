# RC4.1 — Rendering repair

Extract into a NEW folder (do not overwrite your old project). Open Git Bash in the folder containing package.json. Run `node -v`, `npm install`, `npm test`, `npm run build`, then `npm run dev`. Open http://localhost:4321/ in Chrome. Do not use npm audit fix --force. Astro is constrained to 5.15.x; React integration to 4.x. Commit the generated lockfile after successful tests. Public homepage is now prerendered; browser-only state is initialized after hydration. If navigation fails, open Chrome F12 Console and report the first red error. Supabase is optional for public browsing. Existing schema and membership/MFA migrations are unchanged. Do not rerun migrations on an existing working RC4 database merely for this repair.

Validation: curriculum test passed. Dependency installation in the repair environment failed due to unavailable npm registry DNS/cache; production build, browser hydration and live Supabase tests remain unverified. Dependency audit must be reviewed before deployment.

# FullStack Academy — Free Personal Edition (1.0 RC4)

Astro static hosting with a React/TypeScript interactive workspace, CSS and independent JSON curriculum. No Docker or paid backend server. Supabase provides real accounts and PostgreSQL persistence. Guest users can read and answer questions but cannot save personal learning records. Theme preference alone is stored locally; Supabase manages its authentication session locally.

## Run locally (Windows Git Bash)

Install Node.js 22 (current patched release). Extract this folder, open Git Bash in it, then:

```bash
npm install
npm test
npm run dev
```

Open http://localhost:4321. Public courses work without Supabase. To enable accounts:

1. Create a free project at https://supabase.com/dashboard. Do not select paid compute or upgrades.
2. In SQL Editor, run `supabase/schema.sql` in the new project (also safe to rerun on RC2). It enables row-level security and grants access only to authenticated users for their own rows. Do not disable RLS.
3. Copy `.env.example` to `.env` (`cp .env.example .env`). Set PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to the project URL and public anon key (or publishable key). Never use a service-role or secret key in this application.
4. Under Authentication URL Configuration set Site URL to your deployed URL (or localhost while developing) and allow redirect URLs `http://localhost:4321/`, `http://localhost:4321/?reset=1`, `https://barbabarbara.github.io/FullStackAcademy/`, `https://barbabarbara.github.io/FullStackAcademy/?reset=1`. Keep email confirmation enabled. Default email delivery may be restricted or rate limited; consult Supabase settings if confirmation is not delivered.
5. Restart npm run dev. Register, confirm email, sign in, complete a lesson, save notes, and test sign out/in. Test with two accounts: neither should see the other's data. Verify recovery email and reset. Do not deploy personal data in the repository.

## GitHub Pages

Create an empty public repository named FullStackAcademy. From the project folder:

```bash
git init -b main
git add .
git status
git commit -m "feat: add free personal academy with authenticated progress"
git remote add origin git@github.com:barbabarbara/FullStackAcademy.git
git push -u origin main
```

If updating an existing repo, copy files into your existing clone, remove obsolete backend/Docker files, review git status, commit and push instead of reinitializing. In GitHub Settings > Secrets and variables > Actions > Variables, create PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY with the public project values. Settings > Pages > Source: GitHub Actions. Run Build and deploy from Actions. Check the build and visit the URL above. Commit the generated package-lock.json after a successful npm install for reproducible installs; change CI to npm ci afterwards.

## Limitations and release checks

Free hosting assumes a public GitHub repository and usage within Supabase/GitHub free limits; Supabase may pause inactive free projects. No billing configuration is needed for the intended free setup, but provider policies can change. Curriculum contains 96 concise study guides and assignments, not full textbook chapters. Quiz/exam scoring is client-side, suitable for self-study, not secure certification. Python/SQL and programming projects run locally; browser code execution, bookmarks, Tailwind/MDX migration and advanced assessment are not included. No Supabase account/project has been created for you. The npm dependency install, Astro build, browser tests and live RLS/auth flows must be verified before declaring stable v1.0. Test curriculum integrity with npm test.

## RC3 — Google Authenticator

Existing RC2 database: run `supabase/mfa.sql` in SQL Editor before deploying RC3. New database: `supabase/schema.sql` already includes this migration. Keep TOTP enrolment and verification enabled in Supabase Authentication settings. Open Account, add an authenticator, scan the QR code, then enter its six-digit code. Sign out and sign back in to test the challenge. Optional MFA becomes mandatory for private records once a verified factor exists. The restrictive policies check the current factor records even for older AAL1 tokens. No secret key is stored in the repository. A second authenticator can be enrolled; keep recovery material offline. No custom recovery codes or automatic lost-device bypass are implemented. If all factors are lost, recovery requires a trusted administrator following a verified identity procedure; do not remove factors merely on an email request.

### Manual release checks (live project required)
- Guest cannot read/write either private table; no personal progress displayed.
- Account without MFA can save records; a second account cannot read or change them.
- Enrol TOTP, reject incorrect code, accept valid code; sign out and back in.
- Before MFA verification, dashboard data must remain hidden; direct REST reads/writes with an AAL1 token must be denied (reads may return zero rows).
- After verification, own records are accessible; other accounts remain inaccessible.
- Test cancellation, second factor, removal, password recovery, reload and mobile layout.
- Confirm both local and deployed builds; never deploy until these checks pass.

## RC4 — owner-approved membership

For a new database run `supabase/schema.sql`. For RC3 run `supabase/membership.sql` instead. Existing accounts become pending, with records preserved. Enable email confirmation in Supabase Auth. Register and confirm your own email first, then in SQL Editor run the following, replacing the UUID with your own verified Auth user ID (from Authentication > Users):

```sql
update public.memberships set role='owner', status='approved'
where user_id='YOUR-VERIFIED-USER-UUID'::uuid;
```

Only one owner is permitted. Never expose SQL Editor or service-role credentials. Sign in, open Account and enrol Google Authenticator. After verification, Admin appears. Approve verified applicants, reject or suspend members. The database checks membership on every private query; the UI refreshes status every 10 seconds and on focus/navigation. Already displayed data cannot be remotely erased. Approval notifications are manual; no automatic email service is configured. Audit entries are accessible in SQL Editor. Owner recovery requires trusted Supabase project administration. Test with two separate accounts before publishing.
