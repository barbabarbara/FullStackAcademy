# FullStack Academy

**A personal learning platform for becoming a professional full-stack developer.**

![Version](https://img.shields.io/badge/version-1.0.0--rc.4.1-blue)
![Astro](https://img.shields.io/badge/Astro-7.5.1-FF5D01)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-Language-3178C6)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E)
![Status](https://img.shields.io/badge/status-Release%20Candidate-orange)

## Overview

FullStack Academy is a structured, self-paced educational platform combining computer science, frontend and backend development, databases, software engineering, security, cloud computing and artificial intelligence. It emphasizes fundamental knowledge, independent problem-solving, practical assignments and professional portfolio development.

| Component | Description |
|---|---|
| Courses | 16 structured courses |
| Lessons | 96 concise study guides and assignments |
| Portfolio | 5 major projects |
| Assessments | Quizzes and examinations for self-study |
| Accounts | Supabase Auth with owner-approved membership |
| Security | PostgreSQL Row-Level Security (RLS) and TOTP MFA |
| Hosting | GitHub Pages (planned) |
| Target cost | 0 SEK/month within applicable free-tier limits |

## Curriculum

The educational curriculum is independent of the technology used to build the platform.

| No. | Course | Main focus |
|---:|---|---|
| 01 | Computer Science Foundations | Algorithms, data structures and computational thinking |
| 02 | HTML & CSS | Semantic markup, accessibility and responsive design |
| 03 | JavaScript | Fundamentals, DOM, events and asynchronous programming |
| 04 | TypeScript | Types, interfaces and generics |
| 05 | Frontend Frameworks | React, components and state |
| 06 | Python Programming | Programming, OOP and problem-solving |
| 07 | Database Engineering | SQL, PostgreSQL, modelling and transactions |
| 08 | Backend Development | FastAPI and REST APIs |
| 09 | Software Engineering | Design principles, Git and maintainability |
| 10 | Software Testing | Unit, integration and end-to-end testing |
| 11 | Linux & Networking | Linux, Bash and networking |
| 12 | DevOps & Cloud | Docker, CI/CD and deployment |
| 13 | Web Security | Authentication, authorization and security |
| 14 | AI Application Development | AI APIs, embeddings and RAG |
| 15 | Full-Stack Architecture | System integration and design |
| 16 | Professional Portfolio | Projects, documentation and presentation |

### Portfolio projects

- **Developer Portfolio:** professional web presence.
- **CodeShelf 2.0:** interactive catalogue.
- **TechNest 2.0:** full-stack e-commerce.
- **Mini ERP:** business applications and relational databases.
- **AI Knowledge Assistant:** AI integration and information retrieval.

## Features

Public visitors can browse courses, lessons, the roadmap, exercises, quizzes, exams, projects and resources without registering. Light and dark themes are available. Personal progress is not displayed to anonymous visitors.

Authenticated, approved members can access a personal dashboard, track lesson completion, save notes and persist learning records through Supabase. Cross-device persistence is intended and requires live testing.

The owner can review applications, approve or reject applicants, suspend or reactivate members and inspect audit records through Supabase. Administrative access requires MFA.

## Technology stack

| Technology | Purpose |
|---|---|
| Astro | Static website generation |
| React | Interactive workspace |
| TypeScript | Type-safe application logic |
| CSS | Responsive styling |
| JSON | Independent curriculum content |
| Vite | Development and bundling |
| Node.js / npm | Runtime and dependency management |
| Supabase Auth | Authentication and MFA |
| PostgreSQL / RLS | Persistence and authorization |
| Git / GitHub | Version control |
| GitHub Actions / Pages | Build and static deployment |
| Node.js Test Runner | Automated validation |

No dedicated backend server, Docker container or paid virtual machine is required to host the platform.

## Architecture

```mermaid
flowchart TD
    A[Visitor] --> B[Astro static website]
    B --> C[React and TypeScript]
    B --> D[Public JSON curriculum]
    C --> E[Supabase Auth]
    E --> F[Email verification]
    F --> G{Membership approved?}
    G -->|No| H[Public content only]
    G -->|Yes| I[MFA when required]
    I --> J[Personal dashboard]
    J --> K[PostgreSQL with RLS]
    L[Owner with MFA] --> M[Administration]
    M --> G
```

Public content is statically hosted; private records are protected by database authorization, not merely by hiding frontend controls.

## Project structure

```text
FullStackAcademy/
├── .github/workflows/deploy.yml
├── curriculum/
│   ├── courses.json
│   ├── lessons.json
│   └── practice.json
├── src/
│   ├── pages/index.astro
│   ├── App.tsx
│   ├── Admin.tsx
│   ├── Security.tsx
│   ├── curriculum.ts
│   ├── db.ts
│   └── styles.css
├── supabase/
│   ├── schema.sql
│   ├── membership.sql
│   └── mfa.sql
├── tests/
│   ├── curriculum.test.mjs
│   └── render-config.test.mjs
├── .env.example
├── .gitignore
├── astro.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

Commit the generated lockfile after successful installation. Exclude `node_modules/`, `dist/`, `.astro/` and private environment files from version control.

## Local installation

The observed local development baseline is Node.js 24.14.1, npm 11.11.0 and Astro 7.5.1. The original RC4.1 archive targeted Astro 5.15.x; use the updated repository and synchronized lockfile for Astro 7.

```bash
node -v
npm -v
git --version
ssh -T git@github.com
git clone git@github.com:barbabarbara/FullStackAcademy.git
cd FullStackAcademy
code .
```

Install dependencies with `npm ci` when a synchronized lockfile exists, otherwise use `npm install` and commit the resulting lockfile.

```bash
npm ci
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Open <http://127.0.0.1:4321/>. Production preview has successfully rendered the homepage on the local Windows installation.

For development, stop preview with Ctrl+C and run:

```bash
npm run dev -- --host 127.0.0.1 --port 4321
```

Development server stability remains under investigation. If the server exits unexpectedly, inspect the terminal output; if the page loads but navigation fails, inspect the first red error in Chrome DevTools Console (F12).

| Command | Purpose |
|---|---|
| `npm ci` | Reproducible dependency installation |
| `npm install` | Install or intentionally update dependencies |
| `npm test` | Run automated tests |
| `npm run dev` | Development server |
| `npm run build` | Generate `dist/` |
| `npm run preview` | Preview compiled website |
| `npm audit` | Inspect dependency vulnerabilities |
| `npm outdated` | Inspect available updates |
| `npx astro --version` | Display Astro version |

## Supabase configuration

Supabase is optional for public browsing but required for accounts and saved learning records.

### 1. Create a project

Visit <https://supabase.com/dashboard>, choose the Free plan and a suitable European region. Keep the database password private.

### 2. Initialize the database

For a fresh, dedicated database, execute `supabase/schema.sql` in SQL Editor. Do not disable RLS. Back up existing data and inspect the database state before applying migrations.

| Existing installation | Migration |
|---|---|
| New database | `schema.sql` |
| RC2 | `mfa.sql`, then `membership.sql` |
| RC3 | `membership.sql` |
| RC4 | No migration required for rendering repair |

### 3. Configure environment variables

```bash
cp .env.example .env
code .env
```

Do not overwrite an existing configured `.env`. Set:

```dotenv
PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_KEY
```

The legacy variable name is retained for compatibility; use the current publishable key. Never expose secret keys, service-role credentials, database passwords or authentication tokens. Publishable keys are visible to the frontend, so correct RLS policies are essential.

```bash
git check-ignore .env
```

### 4. Configure authentication

In Authentication → URL Configuration, set the local Site URL to `http://127.0.0.1:4321/` and allow the relevant redirect URLs:

```text
http://127.0.0.1:4321/
http://127.0.0.1:4321/?reset=1
http://localhost:4321/
http://localhost:4321/?reset=1
https://barbabarbara.github.io/FullStackAcademy/
https://barbabarbara.github.io/FullStackAcademy/?reset=1
```

Keep email confirmation enabled. Update Site URL to the deployed website when publishing. Default email delivery may be restricted or rate limited; external registration may require custom SMTP.

### 5. Rebuild

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

## Owner-approved membership

Registration does not automatically grant private access. New accounts are pending until the owner approves them.

```mermaid
flowchart TD
    A[Register] --> B[Verify email]
    B --> C[Pending]
    C --> D{Owner review}
    D -->|Approve| E[Approved]
    D -->|Reject| F[Rejected]
    E -->|Suspend| G[Suspended]
    G -->|Reactivate| E
    E --> H[MFA when required]
    H --> I[Private learning workspace]
```

| Access | Guest | Pending | Approved | Owner |
|---|:---:|:---:|:---:|:---:|
| Public lessons | Yes | Yes | Yes | Yes |
| Private dashboard | No | No | Yes | Yes |
| Save progress and notes | No | No | Yes | Yes |
| Manage membership | No | No | No | Yes |

Private access is subject to required MFA verification. Rejected and suspended members cannot access protected learning records.

### Bootstrap the owner account

Register and confirm your own email. In Supabase Authentication → Users, copy your verified user UUID. Run in SQL Editor:

```sql
UPDATE public.memberships
SET role = 'owner', status = 'approved'
WHERE user_id = 'YOUR-VERIFIED-USER-UUID'::uuid;
```

Verify exactly one intended row was updated. Only one owner is permitted by the intended design. Sign in, open Account and enrol an authenticator before using administration. Never grant ordinary users permission to modify their own role or membership status.

## Two-factor authentication

Google Authenticator and other compatible TOTP applications are supported. Enrolment is optional for ordinary approved members; once a verified factor exists, MFA is required for protected records. Owner administration requires MFA.

1. Sign in and open Account Security.
2. Add an authenticator and scan the QR code.
3. Enter the six-digit verification code.
4. Sign out and sign back in to test the challenge.

A second authenticator can be enrolled. Keep recovery material offline and never share QR codes or TOTP secrets. Custom recovery codes and automatic lost-device bypass are not implemented. Recovery requires trusted administration and verified identity.

## Security

The intended database policies restrict private records to their owners, require approved membership, enforce MFA where applicable and prevent self-promotion or self-approval. Administrative actions are audited. Membership is checked at the database level; previously displayed information cannot be remotely erased. These controls must be verified against a live project.

Review dependency vulnerabilities with `npm audit`. Do not blindly run `npm audit fix --force`, which may introduce breaking changes or downgrade Astro. Review compatible fixes, retest and commit the lockfile. Four moderate vulnerabilities were reported after the Astro 7 upgrade; their current status must be checked before deployment.

## Testing and release checklist

```bash
npm test
npm run build
npm audit
```

- [x] Curriculum integrity test passed in the observed run.
- [x] Astro 7.5.1 production build and homepage preview succeeded locally.
- [ ] Verify updated rendering test and complete automated test suite.
- [ ] Verify development server stability, navigation, quizzes, themes and mobile layout.
- [ ] Verify registration, email confirmation, sign-in/out and password recovery.
- [ ] Verify pending, approved, rejected and suspended membership flows.
- [ ] Verify owner-only administration and mandatory owner MFA.
- [ ] Test valid and invalid TOTP, second factor, removal and recovery.
- [ ] Verify anonymous access denial and two-account data isolation via direct API requests.
- [ ] Verify pending/suspended access denial and inability to change one's own role.
- [ ] Verify AAL1 tokens cannot access protected records when MFA is required; verify AAL2 access.
- [ ] Verify progress and notes persistence across sessions and devices.
- [ ] Verify audit entries, dependency review and deployed authentication redirects.
- [ ] Complete production security and deployment review.

## Git and GitHub

Repository: <https://github.com/barbabarbara/FullStackAcademy>

For an existing local repository, inspect `git remote -v` and `git status` before making changes. For a new repository, initialize Git and add the SSH remote once:

```bash
git init -b main
git remote add origin git@github.com:barbabarbara/FullStackAcademy.git
```

Standard workflow:

```bash
npm test
npm run build
git check-ignore .env
git add .
git status
git commit -m "feat: describe the implemented feature"
git push -u origin main
```

Check that no private credentials or personal data are staged or present in Git history. Use descriptive commit prefixes such as `feat:`, `fix:`, `docs:`, `test:`, `refactor:` and `chore:`.

## GitHub Pages deployment

Intended production URL: <https://barbabarbara.github.io/FullStackAcademy/>

Keep the repository private during development. For the intended free public Pages deployment, review the entire source and Git history before making it public.

In Settings → Secrets and variables → Actions → Variables, configure `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` using public project values. In Settings → Pages, select GitHub Actions.

Review `.github/workflows/deploy.yml` before deployment. Update the original Node 22 configuration to a compatible tested runtime (Node 24 for the observed local baseline), and use `npm ci` once the lockfile is committed. Verify the Astro site URL and repository base path, then run tests, build, upload `dist/` and deploy. Verify navigation, authentication and private data access on the deployed website.

## Costs and limitations

The target operating cost is **0 SEK/month**, using open-source development tools, GitHub Pages and Supabase Free within applicable limits. Provider policies may change; inactive Supabase projects may be paused, and custom SMTP, domains or additional resources may cost money.

The curriculum contains concise guides rather than full textbooks. Quiz and exam scoring is client-side and unsuitable for secure certification. Python and SQL assignments run locally. Browser-based Python/SQL execution, advanced grading, bookmarks, automatic approval notifications and custom MFA recovery codes are not implemented.

## Roadmap

| Phase | Status |
|---|---|
| Platform foundation and curriculum | Implemented in release candidate |
| Accounts, membership and MFA | Source implementation; live testing pending |
| Astro 7 upgrade and local preview | Local build and homepage confirmed |
| Security validation and GitHub Pages | Pending |
| Stable 1.0.0 release | Planned |
| Enhanced learning experience | Browser labs, bookmarks, analytics and expanded content |

## Release history

| Version | Description |
|---|---|
| RC1 | Initial application architecture |
| RC2 | Free hosting architecture and persistent accounts |
| RC3 | TOTP MFA support |
| RC4 | Owner-approved membership |
| RC4.1 | Rendering repair and subsequent local Astro 7 upgrade |
| 1.0.0 | Planned stable release |

**Current status:** 1.0.0-rc.4.1 — active development. Local production rendering is confirmed; live Supabase authorization, full browser testing and deployment are not yet verified.

## Author

**Baiba** — project creator, developer and administrator.

GitHub: <https://github.com/barbabarbara>

## License

A license has not yet been selected. Public repository visibility does not automatically grant permission to redistribute or modify the software.

---

*Learn systematically. Practise independently. Build professionally.*
