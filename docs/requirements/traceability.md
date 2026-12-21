# Requirements traceability matrix

GitHub issues use the exact title prefix `[FR-xxx]` or `[NFR-xxx]`. Filter issues by ID after import. Status describes evidence at baseline, not acceptance closure.

| ID | Area | Status | Acceptance | Evidence path |
|---|---|---|---|---|
| FR-001 | Navigation | Source implemented | [Check](acceptance-criteria.md#fr-001) | src/App.tsx |
| FR-002 | Navigation | Source implemented | [Check](acceptance-criteria.md#fr-002) | src/Home.tsx |
| FR-003 | Navigation | Source implemented | [Check](acceptance-criteria.md#fr-003) | src/App.tsx |
| FR-004 | Navigation | Source implemented | [Check](acceptance-criteria.md#fr-004) | src/App.tsx; src/Home.tsx; src/styles.css |
| FR-005 | Navigation | Source implemented | [Check](acceptance-criteria.md#fr-005) | src/App.tsx |
| FR-006 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-006) | src/Coursebooks.tsx; curriculum/coursebooks.json |
| FR-007 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-007) | src/Coursebooks.tsx; curriculum/coursebooks.json |
| FR-008 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-008) | src/Coursebooks.tsx; src/coursebookModel.ts |
| FR-009 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-009) | src/Coursebooks.tsx; src/outlinePreference.mjs |
| FR-010 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-010) | curriculum/coursebooks.json; public/images/devops/; tests/rc84-visuals.test.mjs |
| FR-011 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-011) | public/tutorial-content/guided-devops/; tests/rc86-course-progress.test.mjs |
| FR-012 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-012) | src/Coursebooks.tsx |
| FR-013 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-013) | src/Coursebooks.tsx |
| FR-014 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-014) | src/Coursebooks.tsx; src/TutorialProgress.tsx; supabase/schema.sql |
| FR-015 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-015) | src/Coursebooks.tsx; src/TutorialProgress.tsx |
| FR-016 | Courses | Source implemented | [Check](acceptance-criteria.md#fr-016) | src/bookProgress.mjs; src/Dashboard.tsx |
| FR-017 | Topics | Source implemented | [Check](acceptance-criteria.md#fr-017) | src/Courses.tsx; curriculum/course-areas.json |
| FR-018 | Topics | Source implemented | [Check](acceptance-criteria.md#fr-018) | src/Courses.tsx |
| FR-019 | Topics | Source implemented | [Check](acceptance-criteria.md#fr-019) | src/Courses.tsx |
| FR-020 | Topics | Source implemented | [Check](acceptance-criteria.md#fr-020) | src/areaModel.mjs; src/courseAreas.ts |
| FR-021 | Tutorials | Source implemented | [Check](acceptance-criteria.md#fr-021) | src/Tutorials.tsx; curriculum/tutorials.json |
| FR-022 | Tutorials | Source implemented | [Check](acceptance-criteria.md#fr-022) | src/Tutorials.tsx; src/tutorialCatalogue.ts |
| FR-023 | Tutorials | Source implemented | [Check](acceptance-criteria.md#fr-023) | src/Tutorials.tsx; src/tutorialCatalogue.ts |
| FR-024 | Tutorials | Source implemented | [Check](acceptance-criteria.md#fr-024) | src/Tutorials.tsx |
| FR-025 | Tutorials | Source implemented | [Check](acceptance-criteria.md#fr-025) | src/Tutorials.tsx |
| FR-026 | Tutorials | Source implemented | [Check](acceptance-criteria.md#fr-026) | src/TutorialTree.tsx; src/tutorialContent.ts |
| FR-027 | Tutorials | Source implemented | [Check](acceptance-criteria.md#fr-027) | src/Markdown.tsx |
| FR-028 | Tutorials | Source implemented | [Check](acceptance-criteria.md#fr-028) | src/TutorialProgress.tsx; src/bookProgress.mjs |
| FR-029 | Tutorials | Source implemented | [Check](acceptance-criteria.md#fr-029) | src/TutorialProgress.tsx; src/Dashboard.tsx |
| FR-030 | Authentication | Source implemented | [Check](acceptance-criteria.md#fr-030) | src/App.tsx; supabase/schema.sql |
| FR-031 | Authentication | Source implemented | [Check](acceptance-criteria.md#fr-031) | src/App.tsx; supabase/schema.sql |
| FR-032 | Authentication | Source implemented | [Check](acceptance-criteria.md#fr-032) | src/App.tsx; src/db.ts |
| FR-033 | Authentication | Source implemented | [Check](acceptance-criteria.md#fr-033) | src/App.tsx |
| FR-034 | Authentication | Source implemented | [Check](acceptance-criteria.md#fr-034) | src/Security.tsx |
| FR-035 | Authentication | Source implemented | [Check](acceptance-criteria.md#fr-035) | src/Security.tsx; supabase/schema.sql |
| FR-036 | Authentication | Source implemented | [Check](acceptance-criteria.md#fr-036) | src/Security.tsx |
| FR-037 | Administration | Source implemented | [Check](acceptance-criteria.md#fr-037) | supabase/schema.sql |
| FR-038 | Administration | Source implemented | [Check](acceptance-criteria.md#fr-038) | src/Admin.tsx; supabase/schema.sql |
| FR-039 | Administration | Source implemented | [Check](acceptance-criteria.md#fr-039) | src/Admin.tsx; supabase/schema.sql |
| FR-040 | Administration | Source implemented | [Check](acceptance-criteria.md#fr-040) | src/Admin.tsx; supabase/schema.sql |
| FR-041 | Administration | Source implemented | [Check](acceptance-criteria.md#fr-041) | supabase/schema.sql |
| FR-042 | Dashboard | Source implemented | [Check](acceptance-criteria.md#fr-042) | src/App.tsx; src/Dashboard.tsx |
| FR-043 | Dashboard | Source implemented | [Check](acceptance-criteria.md#fr-043) | src/Dashboard.tsx; src/dashboardModel.mjs |
| FR-044 | Dashboard | Source implemented | [Check](acceptance-criteria.md#fr-044) | src/bookProgress.mjs; tests/rc86-course-progress.test.mjs |
| FR-045 | Dashboard | Source implemented | [Check](acceptance-criteria.md#fr-045) | src/Dashboard.tsx; src/bookProgress.mjs |
| FR-046 | Dashboard | Source implemented | [Check](acceptance-criteria.md#fr-046) | src/Dashboard.tsx; src/areaProgress.ts |
| FR-047 | Dashboard | Source implemented | [Check](acceptance-criteria.md#fr-047) | src/Dashboard.tsx; src/AreaAssessments.tsx |
| FR-048 | Library | Source implemented | [Check](acceptance-criteria.md#fr-048) | src/PersonalLibrary.tsx; supabase/schema.sql |
| FR-049 | Library | Source implemented | [Check](acceptance-criteria.md#fr-049) | src/PersonalLibrary.tsx |
| FR-050 | Library | Source implemented | [Check](acceptance-criteria.md#fr-050) | src/Dashboard.tsx; src/App.tsx |
| FR-051 | Activity | Source implemented | [Check](acceptance-criteria.md#fr-051) | src/PersonalLibrary.tsx; supabase/schema.sql |
| FR-052 | Activity | Source implemented | [Check](acceptance-criteria.md#fr-052) | src/PersonalLibrary.tsx; src/streak.mjs |
| FR-053 | Activity | Source implemented | [Check](acceptance-criteria.md#fr-053) | src/streak.mjs; src/dashboardModel.mjs; tests/streak.test.mjs |
| FR-054 | Assessments | Source implemented | [Check](acceptance-criteria.md#fr-054) | src/AreaAssessments.tsx |
| FR-055 | Assessments | Source implemented | [Check](acceptance-criteria.md#fr-055) | src/AreaAssessments.tsx; supabase/schema.sql |
| FR-056 | Learning tools | Source implemented | [Check](acceptance-criteria.md#fr-056) | src/LearningTools.tsx |
| FR-057 | Learning tools | Source implemented | [Check](acceptance-criteria.md#fr-057) | src/LearningTools.tsx |
| FR-058 | Learning tools | Source implemented | [Check](acceptance-criteria.md#fr-058) | src/App.tsx; curriculum/courses.json |
| NFR-001 | Security | Source implemented | [Check](acceptance-criteria.md#nfr-001) | supabase/schema.sql |
| NFR-002 | Security | Source implemented | [Check](acceptance-criteria.md#nfr-002) | supabase/schema.sql |
| NFR-003 | Security | Source implemented | [Check](acceptance-criteria.md#nfr-003) | supabase/schema.sql; src/App.tsx |
| NFR-004 | Security | Source implemented | [Check](acceptance-criteria.md#nfr-004) | supabase/schema.sql |
| NFR-005 | Security | Source implemented | [Check](acceptance-criteria.md#nfr-005) | supabase/schema.sql |
| NFR-006 | Security | Verification required | [Check](acceptance-criteria.md#nfr-006) | .gitignore; .env.example; src/db.ts |
| NFR-007 | Security | Source implemented | [Check](acceptance-criteria.md#nfr-007) | supabase/schema.sql |
| NFR-008 | Security | Source implemented | [Check](acceptance-criteria.md#nfr-008) | src/LearningTools.tsx |
| NFR-009 | Privacy | Source implemented | [Check](acceptance-criteria.md#nfr-009) | src/db.ts |
| NFR-010 | Usability | Verification required | [Check](acceptance-criteria.md#nfr-010) | src/styles.css |
| NFR-011 | Accessibility | Verification required | [Check](acceptance-criteria.md#nfr-011) | src/App.tsx; src/Coursebooks.tsx; src/Markdown.tsx |
| NFR-012 | Performance | Source implemented | [Check](acceptance-criteria.md#nfr-012) | src/tutorialContent.ts; LAZY-LOADING.md |
| NFR-013 | Reliability | Verification required | [Check](acceptance-criteria.md#nfr-013) | src/TutorialProgress.tsx; supabase/schema.sql |
| NFR-014 | Reliability | Source implemented | [Check](acceptance-criteria.md#nfr-014) | scripts/verify-tutorial-content.mjs; tests/ |
| NFR-015 | Maintainability | Source implemented | [Check](acceptance-criteria.md#nfr-015) | public/progress-index.json; scripts/generate-progress-index.mjs |
| NFR-016 | Maintainability | Verification required | [Check](acceptance-criteria.md#nfr-016) | package.json; package-lock.json; .github/workflows/deploy.yml |
| NFR-017 | Delivery | Verification required | [Check](acceptance-criteria.md#nfr-017) | .github/workflows/deploy.yml; astro.config.mjs |
| NFR-018 | Cost | Verification required | [Check](acceptance-criteria.md#nfr-018) | README.md |
| NFR-019 | Security | Verification required | [Check](acceptance-criteria.md#nfr-019) | package.json; package-lock.json |
| NFR-020 | Maintainability | Proposed | [Check](acceptance-criteria.md#nfr-020) | docs/requirements/; scripts/import-requirements.ps1 |
