<div align="center">
  <img src="public/favicon.svg" alt="FullStack Academy logo" width="84" />
  <h1>FullStack Academy</h1>
  <h3>Learn. Build. Master.</h3>
  <p>A self-paced software engineering learning platform.<br />Academic coursebooks, practical engineering exercises and a personal study workspace.</p>

  <p>
    <img alt="Version" src="https://img.shields.io/badge/version-1.0.0--rc.8.7-4054C7?style=flat-square" />
    <img alt="Astro" src="https://img.shields.io/badge/Astro-7.5.1-FF5D01?style=flat-square&logo=astro&logoColor=white" />
    <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" />
    <img alt="Supabase" src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase&logoColor=white" />
    <img alt="Node.js" src="https://img.shields.io/badge/Node.js-24-339933?style=flat-square&logo=nodedotjs&logoColor=white" />
    <img alt="Release candidate" src="https://img.shields.io/badge/status-release%20candidate-D97706?style=flat-square" />
  </p>

  [![Interactive Figma Prototype](https://img.shields.io/badge/Figma-Interactive_Prototype-F24E1E?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/proto/MUHzITXpPXHHDE8EoQwh5n/FullStack-Academy?page-id=83%3A1805&node-id=83-1806&starting-point-node-id=83%3A1806)

  ## User interface and design

[Interactive Figma prototype](https://www.figma.com/proto/MUHzITXpPXHHDE8EoQwh5n/FullStack-Academy?page-id=83%3A1805&node-id=83-1806)
[Design documentation](docs/design/figma-prototype.md)
[Software requirements](docs/requirements/README.md)


  <p><a href="#quick-start">Quick start</a> · <a href="#learning-experience">Learning experience</a> · <a href="#architecture">Architecture</a> · <a href="#security">Security</a> · <a href="#deployment">Deployment</a></p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/images/home-dark.webp" />
    <img src="public/images/home-light.webp" alt="FullStack Academy original homepage illustration: laptop, programming books and study workspace" width="100%" />
  </picture>
</div>

## About

FullStack Academy brings structured software engineering education and a technical reference library together in a single application. It is designed for independent study, conceptual understanding, practical problem-solving and professional skill development, rather than memorizing isolated tools or syntax.

The platform separates academic coursebooks from specialist reference tutorials. Public learning materials are accessible without an account; approved members can maintain a private study workspace, track their progress and save learning records.

| Academic coursebooks | Active course lessons | Reference topics | Knowledge categories |
| :---: | :---: | :---: | :---: |
| **13** | **152** | **539** | **40** |

> Coursebooks are developing educational materials. Reference topics contain planned outlines and starter material, not 539 completed textbooks. The platform is an independent learning resource, not an accredited university or certification service.

## Learning experience

| Area | Purpose |
| --- | --- |
| **Home** | Discover featured courses, topics and tutorials in a consistent public and authenticated layout. |
| **Courses** | Study academic material organized into parts, chapters and lessons. |
| **Topics** | Explore 12 expandable software engineering subject areas with grouped reference tutorials. |
| **Tutorials** | Search the technical reference library, browse subjects and use alphabetical language and technology directories. |
| **Dashboard** | Manage personal learning records after approval and authentication. |
| **Learning tools** | Follow curated learning paths, review practice assessments and experiment with HTML, CSS and JavaScript. |

### Academic curriculum

| Coursebook | Active lessons | Level / scope |
| --- | ---: | --- |
| DevOps & Software Delivery | 76 | Foundations to advanced practice |
| Python Software Engineering | 10 | Foundations to intermediate practice |
| Frontend Development | 6 | Introductory foundations |
| Backend Development | 6 | Introductory foundations |
| Database Engineering | 6 | Introductory foundations |
| AI & Machine Learning | 6 | Introductory foundations |
| Software Engineering | 6 | Introductory foundations |
| Planning & UI/UX Design | 6 | Introductory foundations |
| Software Testing | 6 | Introductory foundations |
| Cybersecurity & Data Security | 6 | Introductory foundations |
| Software Architecture | 6 | Introductory foundations |
| Data Engineering | 6 | Introductory foundations |
| Professional Development | 6 | Introductory foundations |
| **Total** | **152** | |

### Illustrated DevOps coursebook

The most developed coursebook combines theoretical explanations, technical diagrams, code examples, applied engineering cases, practical labs, independent exercises and interactive knowledge checks.

<table>
  <tr>
    <td align="center" width="50%"><img src="public/images/devops/lifecycle.svg" alt="DevOps lifecycle illustration" width="100%" /><br /><b>Software delivery lifecycle</b></td>
    <td align="center" width="50%"><img src="public/images/devops/capstone.svg" alt="DevOps capstone architecture illustration" width="100%" /><br /><b>Production architecture</b></td>
  </tr>
</table>

| Part | Focus |
| --- | --- |
| I. Foundations | DevOps principles, study environment and application deployment |
| II. Infrastructure and runtime | Infrastructure as code, containers and orchestration |
| III. Delivery engineering | Version control, builds, tests, CI/CD and environments |
| IV. Production systems | Networking, security, data services and recovery |
| V. Reliability and advanced practice | Observability, incident response, GitOps and model delivery |
| VI. Final project | Production-oriented application architecture and engineering capstone |

The course includes **35 original SVG illustrations**, **95 quiz questions** and **228 independent practice activities**. Figures include captions and alternative text; lesson reading supports a collapsible outline.

### Technical reference library

<div align="center">
  <img src="public/images/library-hero.webp" alt="Technical reference library illustration with programming languages and development tools" width="72%" />
</div>

The library provides subject-based browsing, global search, featured resources, alphabetical indexes and an 18-stage software development roadmap. Coursebook progress and specialist tutorial progress are tracked separately.

### Personal dashboard

| View | Learning records and tools |
| --- | --- |
| Overview | Overall course progress, resume link, active coursebooks and reference summary |
| My courses | Completion percentages, lesson totals and progress by part |
| My tutorials | Reference lesson progress and subject-area summaries |
| My library | Saved notes, favorites and bookmarks |
| Assessments | Saved subject examination results and links to practice assessments |
| Activity | Study streak, seven-day visit activity and recently opened resources |

Progress, notes, saved resources and subject exam attempts persist through Supabase. Coursebook quizzes and practical checklists are session-only self-study activities. Recorded visits are not a measure of study duration or lesson completion.

## Design

The responsive interface uses a consistent visual identity, original illustrations, technology icons and light/dark themes. Home remains a public learning catalogue; the dashboard is a separate private workspace.

[Explore the editable Figma design reference](https://www.figma.com/design/MUHzITXpPXHHDE8EoQwh5n?node-id=36-2) · [Open the interactive design reference](https://www.figma.com/proto/MUHzITXpPXHHDE8EoQwh5n/FullStack-Academy?node-id=44-2&starting-point-node-id=44%3A2)

The Figma reference illustrates the interface direction; it is not a fully synchronized prototype of every current feature. Images in this README are bundled application artwork and educational diagrams, not screenshots of a running release.

## Technology stack

| Layer | Technologies | Responsibility |
| --- | --- | --- |
| Web application | Astro, React, TypeScript, CSS | Static site, interactive UI, navigation and responsive themes |
| Content | JSON, Markdown, SVG | Curriculum, lesson material, illustrations and generated indexes |
| Authentication | Supabase Auth, TOTP | Registration, email verification, sign-in, recovery and MFA |
| Data | PostgreSQL, Row-Level Security | Membership, progress, notes, saved resources and assessment history |
| Development | Node.js 24, npm, Vite | Dependency management, local development and builds |
| Quality assurance | Node.js test runner | Regression and content integrity checks |
| Delivery | Git, GitHub Actions, GitHub Pages | Version control, CI/CD and static hosting |
| Design | Figma | Interface design and prototyping |

The technologies taught by the curriculum are independent of the platform's implementation stack. A dedicated application server, container or virtual machine is not required for the website itself.

## Architecture

```mermaid
flowchart LR
    U[Visitor or member] --> W[Astro static site / React UI]
    W --> C[Local curriculum and lazy-loaded lesson JSON]
    W --> A[Supabase Auth]
    A --> G{Verified, approved and MFA satisfied?}
    G -->|No| P[Public learning content]
    G -->|Yes| D[Private dashboard]
    D --> R[Supabase API / PostgreSQL RLS]
    O[Owner with MFA] --> M[Membership management RPCs]
    M --> R
    R --> S[(Learning records and audit data)]
```

Public content is served as static assets. Lesson content is loaded on demand, while authorized personal records are requested from Supabase. Database policies enforce access independently of the visible frontend navigation.

### Project structure

```text
FullStackAcademy/
├── .github/workflows/       # Build and deployment workflow
├── curriculum/              # Coursebooks, catalogue and lesson sources
├── public/
│   ├── images/              # Branding and educational illustrations
│   ├── tutorial-content/    # Generated, lazy-loaded lesson content
│   └── progress-index.json   # Stable lesson identifiers
├── scripts/                 # Content generation and validation
├── src/
│   ├── pages/               # Astro entry point
│   ├── App.tsx              # Application routing and authentication
│   ├── Home.tsx             # Public learning catalogue
│   ├── Coursebooks.tsx      # Academic coursebooks
│   ├── Courses.tsx          # Subject/topic catalogue
│   ├── Tutorials.tsx        # Reference library
│   ├── TutorialTree.tsx     # Reference lesson reader
│   ├── Dashboard.tsx        # Private study workspace
│   ├── Admin.tsx            # Membership administration
│   ├── Security.tsx         # MFA and account security
│   ├── db.ts                # Supabase client
│   └── styles.css           # Shared responsive design and themes
├── supabase/                # Complete schema and read-only verification
├── tests/                   # Automated regression tests
├── .env.example             # Public configuration template
├── .gitignore
├── astro.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

## Quick start

**Prerequisites:** Node.js 24, npm and Git. A Supabase project is only required for account and persistence features.

```powershell
git clone git@github.com:barbabarbara/FullStackAcademy.git
cd FullStackAcademy
npm ci
npm test
npm run dev
```

Open the local address displayed by Astro (normally <http://localhost:4321/>). To preview the production build:

```powershell
npm run build
npm run preview
```

### Configure Supabase

For a **new, dedicated Supabase project**, execute [`supabase/schema.sql`](supabase/schema.sql) once in SQL Editor. It installs the complete application schema, membership approval, MFA enforcement, progress, assessments and personal library with row-level security. Use [`supabase/verify.sql`](supabase/verify.sql) to inspect tables, policies, functions and grants without reading personal records or modifying the database. For an existing working installation, **do not rerun the schema merely because the repository files have changed**. Back up data and review any schema differences before applying database changes.

Create a local `.env` only if one does not already exist:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Set your own public project URL and publishable (or legacy anon) key:

```dotenv
PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLIC_KEY
```

Keep email confirmation enabled. Configure the local and deployed Site URL and permitted authentication redirect URLs, including the corresponding `?reset=1` password-recovery URLs. Restart the development server or rebuild after editing environment values.

To bootstrap ownership, register and confirm the intended owner account, then use the Supabase SQL Editor to set that verified user's membership to `owner` and `approved`. Verify the UUID and the affected row before confirming the change. Enrol and verify a TOTP authenticator before entering administration. Do not expose service-role keys, database passwords or user credentials.

## Security

```mermaid
flowchart LR
    A[Register] --> B[Verify email] --> C[Pending membership]
    C --> D{Owner review}
    D -->|Reject| E[Rejected]
    D -->|Approve| F[Approved]
    F --> G[MFA if required] --> H[Private workspace]
    F -->|Suspend| I[Suspended]
    I -->|Reactivate| F
```

| Capability | Guest | Pending member | Approved member | Owner |
| --- | :---: | :---: | :---: | :---: |
| Browse public learning content | Yes | Yes | Yes | Yes |
| Access personal dashboard | — | — | Yes | Yes |
| Save personal learning records | — | — | Yes | Yes |
| Manage membership | — | — | — | Yes |

Protected access is conditional on email verification, approved membership and the applicable MFA requirements. Ordinary members may enrol TOTP; once enrolled, protected access requires MFA. Owner administration requires MFA. PostgreSQL RLS policies enforce per-user access, while restricted database functions manage membership and audit changes.

The frontend uses tab-session storage for authentication. Explicit sign-out is important on shared devices, since browser session restoration may restore tab storage. The public Supabase key is intended for frontend use; RLS is essential. Never commit `.env` files or secrets.

## Testing and quality

| Command | Purpose |
| --- | --- |
| `npm test` | Run the automated regression suite |
| `npm run test:content` | Validate the complete generated lesson library |
| `npm run build` | Create the static production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run tutorials:generate` | Regenerate tutorial content after source changes |
| `npm run progress:generate` | Refresh the progress index when needed |
| `npm audit` | Review dependency security findings |

**Source validation:** 40 automated tests pass for the supplied RC8.7 source. The indexed content comprises 14,395 lesson records, including academic coursebooks and planned reference material; this is not a count of fully authored lessons.

Before a production release, validate the deployed site, account approval, MFA, direct API authorization and isolation between two user accounts, progress persistence, mobile navigation, accessibility and both themes. Automated content tests alone do not establish production security or accessibility compliance.

## Deployment

**Hosting:** GitHub Pages with Supabase for authentication and data. Intended deployment address: `https://barbabarbara.github.io/FullStackAcademy/`.

The [GitHub Actions workflow](.github/workflows/deploy.yml) uses Node.js 24 to install locked dependencies, run tests, build Astro, upload `dist/` and deploy to GitHub Pages.

1. In GitHub, configure **Settings → Pages → Source → GitHub Actions**.
2. Under **Settings → Secrets and variables → Actions → Variables**, set `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` to the intended public project values.
3. Push the `main` branch or run the workflow manually. The workflow supplies `SITE_URL` and `SITE_BASE` for the repository path.
4. Check the Actions result and configure matching production authentication redirects in Supabase.

The target hosting cost is **0 SEK/month** within the providers' applicable free-tier limits. This is a cost target, not a guarantee of unlimited usage or permanent free hosting.

## Documentation and development

- [Start here](START-HERE.md) — local configuration and acceptance checks.
- [Content loading and authoring](LAZY-LOADING.md) — generated assets and on-demand loading.
- [GitHub Issues](https://github.com/barbabarbara/FullStackAcademy/issues) — requirements, defects and development tasks.

Upcoming priorities are deeper academic coursebooks, completed reference tutorials, formal requirements traceability, a synchronized Figma prototype and production acceptance testing. Practice assessments are self-study tools, not secure certification exams. The web playground runs HTML, CSS and JavaScript in a sandboxed preview; Python and SQL exercises require an appropriate external environment.

## Author and license

**Baiba** — creator and developer of FullStack Academy. [GitHub profile](https://github.com/barbabarbara).


---

<div align="center">
  <b>Learn systematically. Practise independently. Build professionally.</b>
</div>
