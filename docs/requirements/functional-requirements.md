# Functional requirements

RC8.7 baseline. Source implemented means code/schema exists, not independently verified in production. Verification required means release acceptance remains open. Proposed items require review.

## Navigation

### FR-001 — Public learning catalogue

**Must · Source implemented**

The application shall expose Home, Courses, Topics and Tutorials without signing in.

Source: `src/App.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-001).

### FR-002 — Consistent homepage

**Must · Source implemented**

The application shall retain the same hero artwork and featured course, topic and tutorial sections for visitors and approved members.

Source: `src/Home.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-002).

### FR-003 — Separate navigation

**Must · Source implemented**

The application shall place Courses immediately after Home and distinguish Topics from Tutorials.

Source: `src/App.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-003).

### FR-004 — Theme preference

**Must · Source implemented**

The application shall support light and dark themes and remember the selected theme locally.

Source: `src/App.tsx; src/Home.tsx; src/styles.css`. [Acceptance criteria](acceptance-criteria.md#fr-004).

### FR-005 — Learning resources and projects

**Must · Source implemented**

The application shall present external learning resources and five portfolio project briefs.

Source: `src/App.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-005).

## Courses

### FR-006 — Coursebook catalogue

**Must · Source implemented**

The application shall list academic coursebooks independently of reference topics.

Source: `src/Coursebooks.tsx; curriculum/coursebooks.json`. [Acceptance criteria](acceptance-criteria.md#fr-006).

### FR-007 — Coursebook hierarchy

**Must · Source implemented**

The application shall organize each coursebook into parts, chapters and lessons.

Source: `src/Coursebooks.tsx; curriculum/coursebooks.json`. [Acceptance criteria](acceptance-criteria.md#fr-007).

### FR-008 — Course lesson reader

**Must · Source implemented**

The application shall display the selected lesson with its study type, content and available navigation.

Source: `src/Coursebooks.tsx; src/coursebookModel.ts`. [Acceptance criteria](acceptance-criteria.md#fr-008).

### FR-009 — Collapsible course outline

**Must · Source implemented**

The application shall allow the coursebook outline to be hidden and restored.

Source: `src/Coursebooks.tsx; src/outlinePreference.mjs`. [Acceptance criteria](acceptance-criteria.md#fr-009).

### FR-010 — Illustrated DevOps material

**Must · Source implemented**

The DevOps coursebook shall include its 76 active lessons and 35 original technical illustrations with explanatory content.

Source: `curriculum/coursebooks.json; public/images/devops/; tests/rc84-visuals.test.mjs`. [Acceptance criteria](acceptance-criteria.md#fr-010).

### FR-011 — Applied practice

**Must · Source implemented**

The DevOps coursebook shall include case studies and independent practice activities tied to lesson concepts.

Source: `public/tutorial-content/guided-devops/; tests/rc86-course-progress.test.mjs`. [Acceptance criteria](acceptance-criteria.md#fr-011).

### FR-012 — Knowledge checks

**Must · Source implemented**

The reader shall allow selection of quiz answers, checking answers and reading feedback.

Source: `src/Coursebooks.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-012).

### FR-013 — Practice checklists

**Must · Source implemented**

The reader shall allow lab checklist items to be checked during the reading session.

Source: `src/Coursebooks.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-013).

### FR-014 — Course lesson completion

**Must · Source implemented**

The application shall persist completion for an active coursebook lesson when an approved member saves it.

Source: `src/Coursebooks.tsx; src/TutorialProgress.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-014).

### FR-015 — Coursebook notes

**Must · Source implemented**

The application shall persist personal notes associated with a coursebook lesson.

Source: `src/Coursebooks.tsx; src/TutorialProgress.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-015).

### FR-016 — Course resume

**Must · Source implemented**

The application shall provide a resume link based on the next incomplete active lesson.

Source: `src/bookProgress.mjs; src/Dashboard.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-016).

## Topics

### FR-017 — Subject catalogue

**Must · Source implemented**

The application shall present 12 professional subject areas with their grouped reference topics.

Source: `src/Courses.tsx; curriculum/course-areas.json`. [Acceptance criteria](acceptance-criteria.md#fr-017).

### FR-018 — Expandable subjects

**Must · Source implemented**

The application shall permit individual subject expansion and collapse and expand-all behavior.

Source: `src/Courses.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-018).

### FR-019 — Subject filtering

**Must · Source implemented**

The application shall support searching subject areas and their technologies.

Source: `src/Courses.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-019).

### FR-020 — Canonical tutorial links

**Must · Source implemented**

A tutorial linked from multiple subjects shall resolve to its canonical tutorial ID.

Source: `src/areaModel.mjs; src/courseAreas.ts`. [Acceptance criteria](acceptance-criteria.md#fr-020).

## Tutorials

### FR-021 — Reference library

**Must · Source implemented**

The application shall present 539 specialist reference topics separately from academic coursebooks.

Source: `src/Tutorials.tsx; curriculum/tutorials.json`. [Acceptance criteria](acceptance-criteria.md#fr-021).

### FR-022 — Global tutorial search

**Must · Source implemented**

The application shall provide a search mechanism for reference topics and technologies.

Source: `src/Tutorials.tsx; src/tutorialCatalogue.ts`. [Acceptance criteria](acceptance-criteria.md#fr-022).

### FR-023 — Subject browsing

**Must · Source implemented**

The application shall provide 15 broad subject entry points for the reference library.

Source: `src/Tutorials.tsx; src/tutorialCatalogue.ts`. [Acceptance criteria](acceptance-criteria.md#fr-023).

### FR-024 — Alphabetical indexes

**Must · Source implemented**

The application shall provide separate Languages A-Z and Technologies A-Z directories.

Source: `src/Tutorials.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-024).

### FR-025 — Development lifecycle

**Must · Source implemented**

The application shall expose an 18-stage software development roadmap in the reference library.

Source: `src/Tutorials.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-025).

### FR-026 — Tutorial lesson outline

**Must · Source implemented**

The application shall load the selected tutorial outline and allow navigation to its lesson material.

Source: `src/TutorialTree.tsx; src/tutorialContent.ts`. [Acceptance criteria](acceptance-criteria.md#fr-026).

### FR-027 — Readable learning content

**Must · Source implemented**

The renderer shall support the headings, lists, tables, links, images and fenced code used in current lessons.

Source: `src/Markdown.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-027).

### FR-028 — Reference lesson progress

**Must · Source implemented**

The application shall save reference tutorial completion independently of coursebook completion.

Source: `src/TutorialProgress.tsx; src/bookProgress.mjs`. [Acceptance criteria](acceptance-criteria.md#fr-028).

### FR-029 — Reference lesson notes

**Must · Source implemented**

The application shall save personal notes for individual reference lessons.

Source: `src/TutorialProgress.tsx; src/Dashboard.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-029).

## Authentication

### FR-030 — Registration

**Must · Source implemented**

The application shall allow registration with email and password through Supabase Auth.

Source: `src/App.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-030).

### FR-031 — Email verification

**Must · Source implemented**

The membership authorization check shall require a confirmed email.

Source: `src/App.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-031).

### FR-032 — Sign in and sign out

**Must · Source implemented**

The application shall support signing in and signing out through Supabase Auth.

Source: `src/App.tsx; src/db.ts`. [Acceptance criteria](acceptance-criteria.md#fr-032).

### FR-033 — Password recovery

**Must · Source implemented**

The application shall support email-based password recovery and password update.

Source: `src/App.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-033).

### FR-034 — Optional TOTP enrolment

**Must · Source implemented**

Ordinary approved members shall be able to enrol a compatible TOTP authenticator.

Source: `src/Security.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-034).

### FR-035 — MFA challenge

**Must · Source implemented**

An account with a verified factor shall require MFA before private learning access.

Source: `src/Security.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-035).

### FR-036 — Authenticator management

**Must · Source implemented**

The account security screen shall expose supported authenticator management actions.

Source: `src/Security.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-036).

## Administration

### FR-037 — Pending membership

**Must · Source implemented**

New accounts shall receive pending membership by default.

Source: `supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-037).

### FR-038 — Member listing and filtering

**Must · Source implemented**

The owner shall be able to inspect membership records and filter by status after MFA.

Source: `src/Admin.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-038).

### FR-039 — Approve verified applicants

**Must · Source implemented**

The owner shall be able to approve verified members but not unverified applicants.

Source: `src/Admin.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-039).

### FR-040 — Membership status management

**Must · Source implemented**

The owner shall be able to reject, suspend and reactivate ordinary members.

Source: `src/Admin.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-040).

### FR-041 — Administrative audit records

**Must · Source implemented**

Successful owner status changes shall write audit records.

Source: `supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-041).

## Dashboard

### FR-042 — Private dashboard

**Must · Source implemented**

The dashboard shall be accessible only to members who meet approval and MFA requirements.

Source: `src/App.tsx; src/Dashboard.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-042).

### FR-043 — Six dashboard views

**Must · Source implemented**

The dashboard shall provide Overview, My courses, My tutorials, My library, Assessments and Activity.

Source: `src/Dashboard.tsx; src/dashboardModel.mjs`. [Acceptance criteria](acceptance-criteria.md#fr-043).

### FR-044 — Overall academic progress

**Must · Source implemented**

The overview shall calculate course completion from active coursebook lesson identifiers and exclude reference and archived records.

Source: `src/bookProgress.mjs; tests/rc86-course-progress.test.mjs`. [Acceptance criteria](acceptance-criteria.md#fr-044).

### FR-045 — Individual course progress

**Must · Source implemented**

My courses shall display progress per course and per part.

Source: `src/Dashboard.tsx; src/bookProgress.mjs`. [Acceptance criteria](acceptance-criteria.md#fr-045).

### FR-046 — Reference progress summary

**Must · Source implemented**

My tutorials shall show reference progress independently of academic progress.

Source: `src/Dashboard.tsx; src/areaProgress.ts`. [Acceptance criteria](acceptance-criteria.md#fr-046).

### FR-047 — Assessment history

**Must · Source implemented**

Assessments shall display stored subject examination attempts and distinguish unsaved practice.

Source: `src/Dashboard.tsx; src/AreaAssessments.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-047).

## Library

### FR-048 — Favorites

**Must · Source implemented**

The application shall allow eligible course/topic and tutorial resources to be favorited and unfavorited.

Source: `src/PersonalLibrary.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-048).

### FR-049 — Bookmarks

**Must · Source implemented**

The application shall allow supported reference resources and original module lessons to be bookmarked.

Source: `src/PersonalLibrary.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-049).

### FR-050 — Personal notes collection

**Must · Source implemented**

My library shall organize saved notes by coursebook, reference tutorial and original curriculum.

Source: `src/Dashboard.tsx; src/App.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-050).

## Activity

### FR-051 — Recently visited resources

**Must · Source implemented**

The application shall record eligible resource visits and display recent targets.

Source: `src/PersonalLibrary.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-051).

### FR-052 — Study-day tracking

**Must · Source implemented**

The application shall record unique visit days in Europe/Stockholm calendar time.

Source: `src/PersonalLibrary.tsx; src/streak.mjs`. [Acceptance criteria](acceptance-criteria.md#fr-052).

### FR-053 — Study streak and weekly activity

**Must · Source implemented**

The application shall compute a visit-day streak and seven-day activity from recorded dates rather than estimated time.

Source: `src/streak.mjs; src/dashboardModel.mjs; tests/streak.test.mjs`. [Acceptance criteria](acceptance-criteria.md#fr-053).

## Assessments

### FR-054 — Practice assessments

**Must · Source implemented**

The application shall provide introductory subject practice questions and client-side scoring.

Source: `src/AreaAssessments.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-054).

### FR-055 — Saved subject exams

**Must · Source implemented**

The application shall score six-question subject exams and save approved-member attempts.

Source: `src/AreaAssessments.tsx; supabase/schema.sql`. [Acceptance criteria](acceptance-criteria.md#fr-055).

## Learning tools

### FR-056 — Learning paths

**Must · Source implemented**

The application shall expose curated paths linking to reference learning resources.

Source: `src/LearningTools.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-056).

### FR-057 — Web playground

**Must · Source implemented**

The application shall support local HTML, CSS and JavaScript experimentation in a sandboxed preview.

Source: `src/LearningTools.tsx`. [Acceptance criteria](acceptance-criteria.md#fr-057).

### FR-058 — Original curriculum access

**Must · Source implemented**

The application shall preserve access to the original 16-module curriculum and its existing learning records.

Source: `src/App.tsx; curriculum/courses.json`. [Acceptance criteria](acceptance-criteria.md#fr-058).
