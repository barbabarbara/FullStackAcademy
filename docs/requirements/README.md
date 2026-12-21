# FullStack Academy — requirements baseline

**Version:** RC8.7 · **Scope:** current application and stable-release quality gates

58 functional requirements, 20 non-functional requirements, 78 acceptance criteria. This is a retrospective specification for the existing platform, not a claim that every criterion has passed.

## Documents

- [Functional requirements](functional-requirements.md)
- [Non-functional requirements](non-functional-requirements.md)
- [User stories](user-stories.md)
- [Acceptance criteria](acceptance-criteria.md)
- [Traceability matrix](traceability.md)
- [Machine-readable register](requirements.json)

## Scope and actors

Guests can browse learning material. Verified, approved members may save private records after satisfying MFA where required. The owner manages membership with MFA. Maintainers manage code, tests and deployment. The site provides self-study, not accredited education or secure certification. Reference content is developing; coursebook quiz and checklist states are session-only. No paid backend or automatic grading is required in this baseline. Proposed viewport acceptance sizes are quality targets, not verified claims.

## Workflow

The JSON register is the canonical import input. Edit it and synchronize the Markdown when changing requirements. Stable IDs are never recycled. Must/Should priorities are proposed for owner review. Source implemented does not mean tested in a live database. Every imported issue remains open until its acceptance evidence is reviewed. Use labels to filter by type, area, priority and baseline status. The importer does not close, delete or rewrite existing issues, and does not create a GitHub Project automatically.

From the repository root, preview with `powershell -NoProfile -File scripts/import-requirements.ps1`. After committing the documents and authenticating `gh`, import with `powershell -NoProfile -File scripts/import-requirements.ps1 -Apply`. Run only one importer at a time. If interrupted, rerun; existing title IDs are skipped. The script does not read or upload `.env`.
