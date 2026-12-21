# Acceptance criteria

All items start unchecked. A test pass requires recorded evidence; source inspection alone is not live acceptance. Use test accounts, never real learner records.

## FR-001

**Public learning catalogue**

- [ ] In a fresh private browser, open each main navigation destination and read its public content without Supabase credentials.

## FR-002

**Consistent homepage**

- [ ] Compare both states in the same theme; only account controls and sign-in-related actions change, with no private dashboard panels on Home.

## FR-003

**Separate navigation**

- [ ] Click each of the four links; each opens its intended catalogue rather than another catalogue.

## FR-004

**Theme preference**

- [ ] Toggle the theme and reload; the selected theme and matching homepage image remain active.

## FR-005

**Learning resources and projects**

- [ ] Open Resources and Projects; verify each resource link and each project brief is available without signing in.

## FR-006

**Coursebook catalogue**

- [ ] Open Courses and verify 13 coursebooks, including DevOps and Python, with active lesson counts derived from the curriculum.

## FR-007

**Coursebook hierarchy**

- [ ] Open DevOps; traverse a part and chapter and open its corresponding numbered lesson.

## FR-008

**Course lesson reader**

- [ ] Open an active lesson and use previous/next navigation where available; the correct lesson is displayed.

## FR-009

**Collapsible course outline**

- [ ] Hide the outline, continue reading, then restore it; the selected lesson is unchanged.

## FR-010

**Illustrated DevOps material**

- [ ] Verify coursebook metadata lists 76 active lessons; open lifecycle and capstone material and confirm the referenced images render.

## FR-011

**Applied practice**

- [ ] Open a sample lesson from each of the six parts and inspect the applied case and practice instructions.

## FR-012

**Knowledge checks**

- [ ] Select an incorrect and then a correct answer; checking displays feedback and does not create a saved exam attempt.

## FR-013

**Practice checklists**

- [ ] Check and uncheck items; verify the activity is session-only and does not automatically mark the lesson complete.

## FR-014

**Course lesson completion**

- [ ] Mark a lesson complete, reload and verify its saved state; unmark it and verify the update persists.

## FR-015

**Coursebook notes**

- [ ] Save a note, reload the same lesson, edit the note and verify the latest text is retained.

## FR-016

**Course resume**

- [ ] Complete the first lesson and use the resume link; verify it opens the next incomplete lesson rather than an archived record.

## FR-017

**Subject catalogue**

- [ ] Open Topics and compare the 12 subject entries to course-areas.json; expand one area to see grouped tutorials.

## FR-018

**Expandable subjects**

- [ ] Expand Frontend, collapse it, then use Expand all and confirm the listed sections become visible.

## FR-019

**Subject filtering**

- [ ] Search for a known technology and confirm related subjects or topic entries appear; clear the query to restore the catalogue.

## FR-020

**Canonical tutorial links**

- [ ] Open a shared tutorial from two subject areas; verify the same tutorial identity and saved record are used.

## FR-021

**Reference library**

- [ ] Open Tutorials; verify the reference catalogue and its planned status labels correspond to the canonical catalogue.

## FR-022

**Global tutorial search**

- [ ] Search Docker and verify matching results; search a nonsensical term and verify an empty-result state.

## FR-023

**Subject browsing**

- [ ] Open a subject card and verify the listed resources belong to that subject grouping.

## FR-024

**Alphabetical indexes**

- [ ] Open both directories and verify the entries are alphabetically grouped by their category.

## FR-025

**Development lifecycle**

- [ ] Open the lifecycle section and verify its stages and linked learning topics.

## FR-026

**Tutorial lesson outline**

- [ ] Open Python from the reference catalogue and select a lesson; verify content matches its selected outline entry.

## FR-027

**Readable learning content**

- [ ] Open representative Markdown content containing each supported format and verify its display.

## FR-028

**Reference lesson progress**

- [ ] Complete a reference lesson and reload; verify reference progress increases while academic coursebook progress does not.

## FR-029

**Reference lesson notes**

- [ ] Save a reference lesson note and reopen it; verify it appears under reference notes rather than coursebook notes.

## FR-030

**Registration**

- [ ] Register a test user; confirm the account is created and protected access remains unavailable pending verification and approval.

## FR-031

**Email verification**

- [ ] Use an unverified test account and verify protected data is denied; confirm email before owner approval.

## FR-032

**Sign in and sign out**

- [ ] Sign in with valid credentials, then sign out; verify private UI and data are no longer available in that session.

## FR-033

**Password recovery**

- [ ] Request recovery for a test user, open an allowed recovery redirect, set a new password and verify sign-in.

## FR-034

**Optional TOTP enrolment**

- [ ] Enrol a factor using a test authenticator; submit a valid code and verify the factor is verified.

## FR-035

**MFA challenge**

- [ ] Sign in using password only; private data is denied until a valid second-factor challenge succeeds.

## FR-036

**Authenticator management**

- [ ] Enrol a second test factor and verify available factor management actions; test invalid codes and safe removal.

## FR-037

**Pending membership**

- [ ] Register a new test account and verify its membership row has pending status.

## FR-038

**Member listing and filtering**

- [ ] Sign in as the MFA-verified owner and use each status filter; only appropriate entries appear.

## FR-039

**Approve verified applicants**

- [ ] Attempt approval before email verification and confirm denial; verify email, approve and confirm private access.

## FR-040

**Membership status management**

- [ ] Change a test member status and verify protected API access reflects the new state; reactivate to restore eligible access.

## FR-041

**Administrative audit records**

- [ ] Change a test membership status and inspect the audit row for actor, target, previous state, new state and timestamp.

## FR-042

**Private dashboard**

- [ ] Check guest, pending and suspended accounts including direct hash navigation; verify dashboard data is unavailable. Approved eligible member sees dashboard.

## FR-043

**Six dashboard views**

- [ ] Click all six tabs; confirm the respective view appears and only the active view is rendered.

## FR-044

**Overall academic progress**

- [ ] Use fixtures with active, archived and reference completions; verify only active coursebook completions enter numerator and denominator.

## FR-045

**Individual course progress**

- [ ] Save completion in one part; verify the corresponding part and course totals change correctly.

## FR-046

**Reference progress summary**

- [ ] Complete a reference lesson and verify the reference summary changes without altering coursebook totals.

## FR-047

**Assessment history**

- [ ] Submit a subject exam and verify it appears in history; take a coursebook quiz and verify it does not appear as a saved result.

## FR-048

**Favorites**

- [ ] Toggle a favorite on a supported resource; reload and verify it appears in saved items; remove it and verify disappearance.

## FR-049

**Bookmarks**

- [ ] Bookmark an eligible resource, reload and verify the bookmark links back to the same target; remove it.

## FR-050

**Personal notes collection**

- [ ] Save a note in each supported category and verify the notes appear in their corresponding groups.

## FR-051

**Recently visited resources**

- [ ] Open eligible resources as a test member, then open Activity and verify recent targets and timestamps.

## FR-052

**Study-day tracking**

- [ ] Open several eligible resources on the same day and verify one study-day record for that member and day.

## FR-053

**Study streak and weekly activity**

- [ ] Provide a known set of study dates including a gap; verify streak and each of the seven displayed days.

## FR-054

**Practice assessments**

- [ ] Answer a known practice set and verify score matches correct selections without saving an exam record.

## FR-055

**Saved subject exams**

- [ ] Submit known answers; verify a score from 0 to 6 and an attempt in the member's history.

## FR-056

**Learning paths**

- [ ] Open Learning paths and follow an available resource link to the corresponding tutorial.

## FR-057

**Web playground**

- [ ] Enter simple HTML, style and JavaScript and run; verify the preview updates inside an isolated iframe.

## FR-058

**Original curriculum access**

- [ ] Open the original curriculum, read a lesson and verify existing authorized progress and notes remain accessible.

## NFR-001

**Per-user isolation**

- [ ] With two test accounts, attempt to read and modify each other's progress, notes, saves and exams directly through the API; all unauthorized attempts fail.

## NFR-002

**Approval enforcement**

- [ ] Using pending, rejected, suspended and anonymous identities, attempt protected reads and writes through the API; all are denied.

## NFR-003

**Mandatory owner MFA**

- [ ] Use owner AAL1 token to call list and status RPCs and protected data APIs; verify denial; AAL2 permits authorized calls.

## NFR-004

**No privilege escalation**

- [ ] Attempt direct membership updates and owner RPC calls with ordinary member credentials; verify denial.

## NFR-005

**MFA enforcement in database**

- [ ] Compare API access using AAL1 and AAL2 tokens for an approved member with a verified factor; AAL1 denied, AAL2 permitted.

## NFR-006

**Credential hygiene**

- [ ] Inspect staged files, Git history and production bundle; verify no secrets and that only public Supabase configuration is included.

## NFR-007

**Input and data integrity**

- [ ] Attempt invalid status, score outside permitted range and oversized note in test database; verify rejection.

## NFR-008

**Playground isolation**

- [ ] Inspect iframe sandbox flags; run harmless origin-access test and confirm parent DOM/storage cannot be accessed. Infinite-loop protection is not guaranteed.

## NFR-009

**Session handling**

- [ ] Inspect browser storage; verify authentication uses sessionStorage and sign-out clears access. Do not assume closing restored or duplicated tabs revokes server tokens.

## NFR-010

**Responsive layout**

- [ ] At proposed 360, 768 and 1440 px widths, test Home, reader and dashboard; no unintended horizontal scrolling except contained code/table regions.

## NFR-011

**Keyboard and semantic access**

- [ ] Test Tab, Shift+Tab, Enter and Space for navigation, quiz and reader controls; verify focus visibility and meaningful image alternatives.

## NFR-012

**On-demand content**

- [ ] Inspect network requests on Home and when opening a lesson; verify lesson payload is requested only when needed.

## NFR-013

**Persistent records**

- [ ] Save test records, sign out, sign in again and verify the same records; repeat on a second browser.

## NFR-014

**Content integrity**

- [ ] Run npm run test:content and npm test; both complete without failures.

## NFR-015

**Stable learning identifiers**

- [ ] Compare old/new progress indexes for removed or renamed active keys; require documented migration for any intentional removal.

## NFR-016

**Reproducible installation**

- [ ] On clean Node 24 installation run npm ci, npm test and npm run build successfully.

## NFR-017

**Static deployment**

- [ ] Run the workflow; check successful deployment and navigate deployed home, course, tutorial and authentication redirects.

## NFR-018

**Free-tier operation**

- [ ] Inspect current GitHub and Supabase billing/usage before release; verify no paid resources are required for expected usage.

## NFR-019

**Dependency review**

- [ ] Run npm audit, record findings, resolve or explicitly accept remaining risks before stable release.

## NFR-020

**Requirements traceability**

- [ ] Run the requirements importer preview; verify unique IDs and one acceptance criterion per item; review issue evidence before closure.
