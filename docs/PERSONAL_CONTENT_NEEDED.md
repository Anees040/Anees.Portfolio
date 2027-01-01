# Personal content still needed

## Redesign inputs — 27 December 2026

The 27 December redesign stops for owner review with these inputs outstanding. Nothing below blocks the current build; every affected slot is hidden or omitted rather than filled with placeholder content.

| Input | What is needed | Current behaviour |
| --- | --- | --- |
| Four role-specific CV PDFs | `reference/cv-source/flutter-developer.pdf`, `backend-developer.pdf`, `qa-automation.pdf`, `full-stack-developer.pdf` (folder is now Git-ignored and was empty/absent in this checkout) | Not read; CV-derived figures rely on the owner brief and the earlier single-CV review |
| Public CV approval and file choice | Approve which tailored PDF(s) may be published, confirm redaction of the phone number and LinkedIn URL found in the existing PDF, and say whether the tracked `public/files/Muhammad-Anees-CV.pdf` should be replaced or removed from Git tracking | `profileContent.resume` stays unset; Hero and Contact Download CV actions stay hidden; the tracked PDF is not linked anywhere |
| CV selector UI | After the four PDFs are reviewed: a compact single "Download CV" action with a small menu of the three tailored versions (Flutter, Backend, QA Automation). No three large buttons and no career-selection section | Not built yet; requires the approved public files first |
| LinkedIn URL | Exact public profile URL | `profileContent.linkedin` unset; Contact hides the LinkedIn link |
| Demo or APK links | Only if a real, working destination exists for FitPilot, Sukoon, EduVerse or SportLynk | No secondary demo/APK actions are rendered; each flagship has one case-study link |
| SportLynk repository visibility | Confirm whether `Anees040/SportLynk` returns to private or stays public for continued source access | Genuine screenshots are now imported and shown; no GitHub link/button is rendered on the portfolio, so the site does not depend on repository visibility |
| Production domain and SEO | Confirm the production domain for `NEXT_PUBLIC_SITE_URL`, canonical URL, Open Graph image URL, sitemap and robots | Metadata includes a branded OG card at `public/brand/og-card.png` but references no absolute URL, canonical, sitemap or robots until the domain is set |
| Certificates | Verified records and optional images, issuing organisation, issue/expiry dates and verification URLs | `#certificates` keeps the deliberate empty state “Credentials are being added. Professional certifications — coming soon.” |

The existing `public/files/Muhammad-Anees-CV.pdf` is tracked in the baseline commit `347ad4a` (303,368 bytes), contrary to the "untracked" wording in the 26 December note below. Removing it from tracking or history needs explicit owner approval and is not done here.

## CV review and security remediation — 26 December 2026

**CV (private, not yet linked).** A local `public/files/Muhammad-Anees-CV.pdf` (two pages, 303,368 bytes, untracked) is present. Its text was extracted and reviewed privately; no CV content is reproduced here or anywhere in the repository. It states the BS Software Engineering program at COMSATS University Islamabad (expected 2027) and the CodeAlpha Flutter App Development internship (virtual, task-based, July–August 2026) with the Flashcard Quiz task. Before `profileContent.resume` is set and the Hero/Contact Download CV actions appear, the owner must:

- approve public distribution of the CV;
- review the personal phone number and LinkedIn URL that the PDF contains (no CNIC, signature or residential address was detected);
- confirm or remove the "500+ automated tests" claim and the GitHub Actions / CI-CD claim, neither of which is independently evidenced by the reviewed projects;
- note that the CV does not mention the Cypress, Selenium or pytest suites now featured on the site, and was written before the three-direction career focus existed.

A single CV is assumed; role-specific variants are not created. Until approval, `profileContent.resume` stays unset and neither the Hero nor Contact renders a download action. The PDF itself is not published by any link.

**Security remediation for reviewed repositories (owner action).** While inspecting the public repositories on 25 December 2026 the following exposures were found. No credential values were copied into the portfolio, documentation or reports; the owner should rotate or remove them in the repositories:

- `Anees040/Cypress_Automation`: hardcoded demo credentials in `cypress/e2e/signin.cy.js` (lines 17, 24), `cypress/e2e/signup.cy.js` (line 20) and `cypress/fixtures/credentials.json`; committed focused specs `it.only` in `cypress/e2e/cart.cy.js` (line 32), `cypress/e2e/signin.cy.js` (line 29) and `cypress/e2e/signup.cy.js` (line 12).
- `Anees040/selenium-savvy-admin-tests`: hardcoded admin password in `test_savvy.py` (line 17).

Phase 6 update, 23 November 2026: approved current information is organized in 13 editable files under `knowledge/ask-anees/`. Fuller biography, academic results/dates/coursework, actual internship tasks, project/team contribution details, verified certificates, resume and LinkedIn remain owner inputs. Approve each addition for public use, replace obsolete unavailable-status sentences, run `npm run ask-anees:index`, then redeploy the Worker. Availability shortcuts derive from the indexed documents so newly verified details can be incorporated without changing the assistant architecture. See `ASK_ANEES_SETUP.md`.

Phase 5 update, 22 November 2026: the user will provide internship and individual team-task details later. Existing approved case-study roles are reused without expanding responsibilities. No final approved CV, LinkedIn URL, education dates/results or credentials are registered. `#certificates` now has the expressly requested compact empty state. Add an approved record to `credentials` in `lib/profile-content.ts` and its real image/document under `public`; the renderer already supports issuer, issue/optional expiry date, optional ID/description and verification URL. No sample cards ship.

Current visual correction: Hero alone renders the confirmed original public photograph. About renders the unchanged biography, facts and actions without an image. The previously approved static working illustration and its dormant registration were removed at the owner's request on 2027-01-01. Independently authored workspace/hand/head/lamp layers and approved game atlas remain separate art tasks. Exact shared-canvas requirements are in `phase3r/ASSET_INVENTORY.md`. The earlier two-portrait note below is historical.

Historical update on 20 November 2026. The owner supplied and explicitly approved a public identity photograph and a separate static working illustration. Hero and About used the unchanged photograph registered in `profileContent.photograph`; About's labeled supporting illustration was not a second identity photograph. Both illustration copies were removed on 2027-01-01 at the owner's request. The older private reference remains unpublished. Resume, LinkedIn, dates, personal contribution details and private SportLynk implementation evidence still require owner input.

Phase 3 continues without these items. Nothing below is represented by public lorem ipsum, a fake link, an empty case-study section or an invented claim. Current profile data is in `lib/profile-content.ts`; project stories are in `lib/case-studies.ts`.

## Profile and contact

| Owner input | What to provide | Placement and data field |
| --- | --- | --- |
| Full education details | Exact degree/program name, campus, current status and dates; say whether any qualification is completed | About → Education; `profileContent.education`. Only student identity and COMSATS University Islamabad appear now. |
| Resume | A finished public PDF, accurate dates and the filename to publish | About/contact resume action via `profileContent.resume`. No nonexistent download is linked. |
| LinkedIn | Exact public profile URL | About/contact professional links via `profileContent.linkedin`. No guessed handle is used. |
| Personal introduction and interests | Preferred wording, personal interests you actually want public, and any location/availability you approve | About introduction and profile details; `introduction`, `interests`, `philosophy`, `direction`. Existing copy stays grounded in the supplied student/project context. |
| Current learning | Specific topics, courses or experiments, with evidence if you want completion claims | About → Currently exploring, Engineering workbook and evidence notes; `learning` and `engineeringAreas`. AI is currently represented as exploration, not expertise. |
| Career goals | Types of work or opportunities sought; any availability statement you approve | About → Where I'm heading and Contact invitation; `direction`. No employment history is inferred. |
| Internships/work | Organization, actual role, dates, responsibilities and any evidence you may publish | A verified About/Journey expansion. Until supplied, the Build Trail remains academic/personal chapters, not work experience. |
| Certifications, competitions and achievements | Exact title, issuer/event, date, result and verification URL | `#certificates` supports approved credentials; its current empty state is intentional. Awards and other achievements stay omitted until verified. |

## Journey

`JourneyChapter` supports a stable `id`, title, category label, body, linked project artifacts, destination and optional `period`. Dates are omitted until confirmed. Supply:

- Education start/current dates and any graduation status you want stated.
- The real order and dates of early development, mobile work, first significant projects and current focus.
- A short personal account of what changed in each chapter; repository code alone does not establish your personal learning chronology.
- Any additional genuine milestone and a project, screenshot or document that supports it.

Dates belong beside each chapter's category, not in a fabricated career timeline. The scroll marker is geometric; it is not a walking character.

## Project stories

| Project | Owner input needed | Where it appears |
| --- | --- | --- |
| SportLynk | Approved FYP problem statement; intended users; current implemented-vs-planned checklist; contribution/team scope; stack and architecture evidence; approved screenshots; real challenges, decisions and learning; current assessment status | `/work/sportlynk`: implementation, gallery if supplied, source-based architecture, decisions and outcomes. The current study is deliberately conceptual and has no invented stack or product screens. |
| FitPilot | Your actual role/contribution, motivation in your own words, personally experienced trade-offs/challenges, test/device/release evidence and any genuine outcome | `/work/fitpilot`: optional role, first-person contribution/learning narrative and verified outcomes. Existing engineering takeaways are clearly labeled source observations. |
| Sukoon | Your contribution/role, confirmation of what "completed" means, release/device verification evidence and personal lessons | `/work/sukoon`: status detail, contribution and outcomes. Completed personal project is not equated with a store release. |
| EduVerse | Your contribution/role, intended deployment, implemented/roadmap confirmation, cross-role testing and personal learning | `/work/eduverse`: contribution, challenges and outcomes. Study rooms and push delivery remain roadmap work. |
| Any quantified outcome | Original measurement, method, date, environment and permission to publish | Only the matching outcome/evidence section. No usage, downloads, revenue, accuracy, performance or contribution metrics are inferred. |

Repository screenshots contain their own application numbers; those are not Anees's portfolio impact metrics.

## Additional artwork

Current identity and working artwork inputs are resolved. The newly supplied photograph and supporting PNG remain whole, static assets; independent face, finger or body motion is not authorized. The following older aligned-frame guidance is retained for legacy assets, not a requirement for this refinement.

No new artwork is required for the shipped hero portrait and two whole workspace poses. For independent facial/typing/greeting animation, supply genuinely aligned transparent frames following `public/images/character/README.md`: matching 800×1200 hero or 480×480 workspace canvases, fixed face scale/anchor/crop, consistent light and camera, accurate alpha and explicit approval. No fake blink, skeleton rig, generated likeness or walk cycle is substituted.

For cleaner hero edges, an original transparent export of the approved primary illustration would improve the checkerboard-removal derivative. Preserve both approved originals when adding it.
