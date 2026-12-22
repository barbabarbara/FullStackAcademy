# FullStack Academy — UX prototype

**Application baseline:** `1.0.0-rc.8.7`  
**Design page:** RC8.7 · Product prototype  
**Scope:** Desktop interaction design; representative light and dark states.

## Open the design

| Entry point | Link |
|---|---|
| Interactive prototype · public website | [Open prototype](https://www.figma.com/proto/MUHzITXpPXHHDE8EoQwh5n/FullStack-Academy?page-id=83%3A1805&node-id=83-1806&starting-point-node-id=83%3A1806) |
| Approved-member homepage | [Open member flow](https://www.figma.com/proto/MUHzITXpPXHHDE8EoQwh5n/FullStack-Academy?page-id=83%3A1805&node-id=83-1893&starting-point-node-id=83%3A1893) |
| Personal study workspace | [Open dashboard flow](https://www.figma.com/proto/MUHzITXpPXHHDE8EoQwh5n/FullStack-Academy?page-id=83%3A1805&node-id=85-2&starting-point-node-id=85%3A2) |
| Dark appearance | [Open dark preview](https://www.figma.com/proto/MUHzITXpPXHHDE8EoQwh5n/FullStack-Academy?page-id=83%3A1805&node-id=87-1944&starting-point-node-id=87%3A1944) |
| Editable Figma page | [Open design](https://www.figma.com/design/MUHzITXpPXHHDE8EoQwh5n/FullStack-Academy?node-id=83-1805) |

## Design principles

- Home is a consistent public discovery page. Its account controls change with membership, not its featured course, topic or tutorial sections.
- Courses are academic coursebooks. Topics organize reference material by subject. Tutorials offer a searchable reference library.
- The private dashboard organizes personal learning records into six views: Overview, My courses, My tutorials, My library, Assessments and Activity.
- The coursebook reader supports structured study, illustrations, focus reading, knowledge checks and independent practice.
- Practice checks are not saved grades; actual protected records depend on approval, authentication and applicable MFA.

## Representative flows and requirements

The identifiers below refer to the [requirements register](../requirements/README.md). See the [acceptance criteria](../requirements/acceptance-criteria.md) for executable verification steps.

| Flow | Design frames | Related requirements |
|---|---|---|
| Discover learning material | Home · Guest; Home · Approved member | FR-001–FR-003 |
| Theme preview | Home · Guest · Dark; Home · Approved member · Dark; Dashboard · Overview · Dark | FR-004 |
| Browse academic courses | Courses · Catalogue; DevOps · Contents; Python · Coursebook | FR-006–FR-007 |
| Read and practise | DevOps · What is DevOps?; Delivery lifecycle; Focus reading; Knowledge check; Feedback; Practice checklist checked | FR-008–FR-013 |
| Browse subjects and references | Topics · Register; Frontend expanded; Tutorials · Library; Search; Python reference | FR-017–FR-026 |
| Preview account access | Account · Sign in; Account · Approved member | FR-032, FR-042 |
| Resume and track academic studies | Dashboard · Overview; My courses; DevOps progress by part | FR-016, FR-043–FR-045 |
| Reference progress | Dashboard · My tutorials | FR-046 |
| Personal resources | Dashboard · My library | FR-048–FR-050 |
| Review exam results | Dashboard · Assessments | FR-047, FR-055 |
| Review study activity | Dashboard · Activity | FR-051–FR-053 |

## Review the prototype

1. Start on the guest homepage; compare its navigation with the approved-member homepage.
2. Open Courses and DevOps. Inspect the 13 chapters and 76 active lessons. Open one of the representative illustrated lessons.
3. Hide the outline, inspect a practice checklist and select an answer in the example knowledge check.
4. Open Topics, expand Frontend, then inspect the Tutorials library and representative Python reader.
5. Simulate approved sign-in. Explore all six dashboard tabs and DevOps progress by part.
6. Compare the representative light and dark states.

## Validation and boundaries

The Figma page contains 39 desktop frames. A structural audit found 330 valid navigation destinations and no invalid destinations. Selected Home, dashboard and course reader frames were visually inspected. This is a representative clickable prototype, not an exhaustive implementation or a manual test of every connection. Progress, account information and exam results are fictional examples. Search, theme and practice interactions are simulated with selected states; authentication, persistence, full responsive coverage, accessibility and security require testing in the actual application.

The original light Home photograph and logo are reused. The Tutorials hero illustration could not be uploaded because the Figma asset upload endpoint was unreachable. The dark Home preview uses the existing light photograph until the original dark photograph is transferred. Source assets are `public/images/library-hero.webp` and `public/images/home-dark.webp`. Some technology icons and secondary controls are simplified. Not every course or tutorial has a separate reader frame.

## Repository organization

Keep this document under `docs/design/figma-prototype.md`. Link to it and the prototype from the root `README.md`. Store selected actual design exports under `docs/design/screenshots/` if needed. Keep the editable design in Figma; a binary `.fig` export is optional and is not required for normal GitHub review. Set the Figma sharing permissions to the intended audience before sharing the repository link publicly.
