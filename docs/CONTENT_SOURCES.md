# Verified content and asset sources

## Redesign claim basis — 27 December 2026

The redesign rewrote homepage copy, added `lib/flagship-projects.ts` and `lib/additional-projects.ts`, and moved journey, engineering-theme and quality-capability data into `lib/profile-content.ts`. Claim sources and boundaries for that work:

- **Owner brief:** the four flagship descriptions, ownership lines, technology lists, the positioning sentence, the three job directions, the 95-screen / 306-endpoint-declaration SportLynk figures, 34 screens / 500+ tests across 65 files for FitPilot, 197 tests for Sukoon, and six platforms / 54 screens / 38 services / 11-module admin console / 89 fixed defects for EduVerse come from the owner's 27 December brief.
- **Earlier CV review:** the 26 December CV review (recorded in `PERSONAL_CONTENT_NEEDED.md` and `BUILD_LOG.md`) covered a single two-page CV. The four role-specific PDFs named in the brief (`flutter-developer.pdf`, `backend-developer.pdf`, `qa-automation.pdf`, `full-stack-developer.pdf`) were **not present** in `reference/cv-source/` in this checkout, so no fresh PDF read occurred and `reference/cv-source/` is now Git-ignored. The owner brief and the earlier review are the basis for CV-derived numbers; they are labelled "CV documents …" in the interface and are not independently re-verified here.
- **Repository review (25 December 2026):** the twelve public repositories were read at source level before the earlier revamp. The redesign reuses those findings: Smart Campus (Jest/Supertest against `mongodb-memory-server`), Cypress Automation (six specs, `cy.intercept` mocks/spies), Selenium Savvy Admin Tests (eight pytest functions, explicit waits), AST LabMid (15 tests), Savvy Admin Panel (seven Cypress specs including visual regression), FitPilot (65 Dart test files, GitHub Actions workflow with `flutter analyze` and `flutter test`), Sukoon (18 Dart test files). No pass rate or coverage percentage is claimed, and no hardcoded test credential is reproduced; the Cypress excerpt is adapted and omits credentials and mock bodies.
- **Not registered:** `profileContent.resume`, `profileContent.linkedin`, and any demo/APK URL. The Hero/Contact Download CV actions stay hidden. `public/files/Muhammad-Anees-CV.pdf` (tracked in baseline commit `347ad4a`, 303,368 bytes; prior review found a phone number and LinkedIn URL inside) remains unlinked and must be approved, redacted or removed from tracking by the owner.
- **Assets:** SportLynk now uses seven genuine application screens retrieved from the owner's temporarily public repository (see “SportLynk screenshots — 29 December 2026”); the labelled conceptual court remains only as image-failure fallback. FitPilot, Sukoon and EduVerse use the existing genuine repository screens in `public/projects/`. The About desk illustration is not rendered and both copies were removed on 2027-01-01 at the owner's request. The approved portrait in the Hero is unchanged and the private reference photograph remains unpublished.
- **Additional projects:** the 11 entries in `lib/additional-projects.ts` are the repositories already reviewed on 25 December, regrouped into Backend & APIs (Smart Campus Service Request API, CareSchedule, DevInterview), Additional Flutter apps (Weather Forecast PK, Flashcard Quiz App) and Test automation & coursework (Cypress Automation, Selenium Savvy Admin Tests, Savvy Admin Panel, AST LabMid Automation, Selenium LabTask, simple-flask-app). `codealpha_FitnessTrackerApp` is still excluded as a FitPilot duplicate.

## Additional repository review — 25 December 2026

Twelve public GitHub repositories were cloned to a temporary directory outside the repository and read at source level on 25 December 2026 before any were added to the portfolio. README claims were not published without source inspection. The curated set is **7 main projects** in `lib/additional-projects.ts` plus **4 supporting coursework projects** in its compact secondary list, which keeps the featured portfolio at 7–10 meaningful projects per the revamp brief. `codealpha_FitnessTrackerApp` was inspected and rejected: its scope duplicates FitPilot, so it is not presented as a separate project.

| Repository | Portfolio entry | Status label | Evidence actually reviewed | Public claim boundary |
| --- | --- | --- | --- | --- |
| `smart-campus-api-SP23-BSE-030` | Smart Campus Service Request API (main) | Academic lab project | Express/Mongoose models, JWT middleware, role checks, one-step request lifecycle helpers, status/category filters and pagination, Jest + Supertest tests against `mongodb-memory-server` | Academic lab API; no deployment, users or production claims |
| `CareSchedule` | CareSchedule (main) | Public prototype | Express controllers/routes, Mongoose models, JWT auth, role-gated admin access, React client | Public prototype; no live deployment or user claims |
| `DevInterview` | DevInterview (main) | In development | Flutter/Riverpod client, Node/Express/PostgreSQL routes, five Flutter unit tests for fluency, gym, mock and readiness logic; project document notes manual on-device voice testing and deployment | In development; transcription and scoring integrations described as service boundaries, not verified production behavior |
| `weather-forecast-pk` | Weather Forecast PK (main) | Personal project | Flutter/Dart, Provider, Dio OpenWeatherMap client, saved cities and theme, repository `screenshots/` | Personal project; screenshots are the repository's own app captures |
| `codealpha_FlashcardQuizApp` | Flashcard Quiz App (main) | Internship task | Flutter/Provider, SharedPreferences decks, study mode, widget tests, repository `screenshots/` | CodeAlpha virtual internship task (July–August 2026, per CV); no completion certificate claim |
| `Cypress_Automation` | Cypress Automation (main) | Academic lab project | Cypress specs for auth, search, filters and cart; inline `cy.intercept` mocks/spies, fixtures and assertions | Academic lab suite; no pass rate or coverage percentage published |
| `selenium-savvy-admin-tests` | Selenium Savvy Admin Tests (main) | Academic lab project | Python/pytest + Selenium helpers, explicit waits, login and validation, student/class/fee workflows, eight test functions including cleanup logout | Academic lab suite; no pass rate published |
| `Savvy-AdminPanel` | Savvy Admin Panel (supporting) | Supporting full-stack coursework | Next.js + Firebase admin panel | Supporting entry only; no production claim |
| `AST_LabMid_Automation` | AST LabMid Automation (supporting) | Academic lab project | Selenium WebDriver + pytest, explicit waits, alerts, windows, file upload and dynamic loading; 15 tests | Supporting entry only |
| `Selenium_LabTask` | Selenium LabTask (supporting) | Academic lab project | README documents Puppeteer (Node.js); repository also contains Java + Selenium | Described as Puppeteer and Java/Selenium, matching the mixed repository |
| `simple-flask-app` | simple-flask-app (supporting) | Supporting DevOps coursework | Flask app, Dockerfile, Jenkins Multibranch Pipeline; test stage is a curl smoke check | Supporting entry only; no production deployment claim |

Screenshot provenance (byte-identical copies from the repositories' own `screenshots/` directories, unmodified):

| Portfolio asset | Source | Dimensions |
| --- | --- | --- |
| `public/projects/more/weather-forecast-pk.png` | `weather-forecast-pk/screenshots/weather.png` | 397×874 |
| `public/projects/more/weather-settings.png` | `weather-forecast-pk/screenshots/settings.png` | 389×878 |
| `public/projects/more/flashcard-decks.png` | `codealpha_FlashcardQuizApp/screenshots/02_deck_list.png` | 382×864 |
| `public/projects/more/flashcard-study.png` | `codealpha_FlashcardQuizApp/screenshots/04_study_question.png` | 387×865 |

The four flagship studies (SportLynk, FitPilot, Sukoon, EduVerse) remain unchanged in status and scope. No repository was inspected for, or contributes, employment history, client work, user counts, downloads, revenue or test pass rates. No hardcoded test credentials from any reviewed repository were copied into the portfolio; the affected files are listed for owner remediation in `PERSONAL_CONTENT_NEEDED.md`.

## SportLynk technology disclosure — 25 December 2026

The owner confirmed that the exact technology stack listed in `knowledge/ask-anees/sportlynk.md` is accurate and approved for public use: Flutter; React/Vite; Node.js/Express and Socket.IO; Supabase PostgreSQL; Python/FastAPI; Cloudinary; Firebase Cloud Messaging; TextBee; and Mapbox. This is owner-confirmed information, not an independent review of the private repository. SportLynk remains in development and not launched; individual contributions, production deployment, users, customers and outcomes remain unverified.

## Phase 6 approved knowledge — 23 November 2026

The 13 allowlisted documents under `knowledge/ask-anees/` adapt the current approved profile, skill groups, case studies and the owner's explicit Phase 6 factual boundaries. Only these documents are read; the repository, agent instructions, QA materials, private notes and environment files are never ingested. The documents cover profile, education, skills, experience, four projects, engineering decisions, certificates, goals, contact and local portfolio experiences. No biography, academic results, internship tasks, credentials, private implementation or metrics were invented.

Elliott's README, ingestion, query and streaming source were read at `df9a683e9481e1b0358117d24be172796ae4619b`, along with the supplied technical article. They establish curated Markdown → recursive chunking → document/query embeddings → hybrid retrieval → bounded context → streamed generation, rather than foundation-model training. The independently written application follows those principles with Cloudflare bindings and a small static index; no source or assets were copied. Official Cloudflare model/binding/pricing/error documentation and Wrangler-generated types verify the exact model IDs, native stream use, numeric BGE output and error 3036. Live responses, dimensions and semantic calibration remain unverified until owner setup.

## Phase 5 identity and credibility — 22 November 2026

Profile additions draw from the existing approved student identity, interests and case-study narratives. Education stays “Studying Software Engineering” at COMSATS University Islamabad, without dates, grades or completion claims. Skill groups describe actual project use (Flutter/Riverpod, Dart/Kotlin, Supabase/Firebase Auth/MethodChannel, SQLite/Realtime Database and public GitHub sources); AI capture/study integrations remain exploration. Evidence reuses `caseStudies.role` and status fields: SportLynk is team/in development/not launched, FitPilot is a solo personal project, Sukoon is completed personal work with hardening, and EduVerse is an academic semester project. No additional individual team task or employment claim is inferred.

GitHub profile and exact public repository destinations Anees040/FitPilot, Anees040/sukoon and Anees040/EduVerse returned HTTP 200 in this session. Historical source-review dates remain unchanged. No repository activity or adoption metrics are published. Public/local original photo hashes still match. There is no approved CV or certificate asset; `credentials` is empty. The user explicitly deferred internship/contribution details.

## Hero/About correction provenance — 20 November 2026

The owner confirms local `photo.png` is the original and only supplied photograph. It measures 1268×1240; the public copy remains byte-identical. Only Hero renders it, inside an ellipse with its original background. No face retouch, AI call, removal model or fabricated transparency. At the time of this refinement, one 1402×1122 RGBA desk illustration supported About; its anatomy/objects were flattened, not animation layers. Both copies were later removed on 2027-01-01 at the owner's request. Earlier portraits and private references stay preserved and unused for the main identity.

About's biography, COMSATS study description, interests, SportLynk FYP status, learning and direction are existing owner-approved `profileContent`, with no new dates, employment, achievements or metrics. Source/project narratives are unchanged. Preserved Elliott reference source and performance/comet material inform composition/interaction; no reference code, imagery, palette, claims or service is copied.

## Owner-supplied identity refinement — 20 November 2026

The owner explicitly approved the root `photo.png` as the public photograph, initially intended for both Hero and About, and a separate artistic, secondary About illustration. The actual originals measured 1268×1240 RGB and 1402×1122 RGBA respectively. The byte-identical public photograph remains at `public/assets/profile/photo.png` and Hero alone renders it. Both copies of the illustration were removed on 2027-01-01 at the owner's request after the About implementation was verified to render no image. The photograph remains an original PNG without optimization, background replacement, recolouring, regenerated detail or altered facial proportions. Its supplied crop/background is preserved. Earlier private references and approved legacy illustrations remain preserved, not substituted into the identity positions. Permanent assertion coverage pins the shipping photograph's SHA-256, dimensions and response bytes; illustration measurements here are historical and no longer assertion-pinned.

## Continuation re-verification — 17 November 2026

All seventeen previously selected implementation/documentation files again matched the fixed public revisions. In addition, all fifteen distinct file-level implementation links used by the case studies were fetched and matched the local research source byte-for-byte, including FitPilot's `burn_provider.dart` and Sukoon's `prayer_service.dart`. Reports: `.qa/phase3-finish/sources/verification.json` and `.qa/phase3-finish/linked-source-verification.json`.

Case-study file and directory evidence now links to those immutable revisions instead of mutable `main`. Project overview/repository destinations still link to the living repositories. New source-model and no-JavaScript browser regressions protect this distinction. Re-verification does not establish individual contribution, device correctness, production adoption or changed project status; visible original review dates remain accurate.

Reference source/license evidence was checked again at the same revisions. No reference code or assets are incorporated; the renderer remains independently implemented. The optional legacy camel-case repository lookup returns 404 and is not treated as license evidence.

Verified on 2026-11-12. GitHub is used only for software-project evidence. No old portfolio repository was opened. README claims describe the repository; they are not independent proof of deployment, usage, test results, or personal responsibility for every feature.

| Content | Evidence | Display decision |
| --- | --- | --- |
| Name, student identity, mobile/backend/product interests | User's master brief | Use supplied introduction |
| Email | User confirmed `muhammadanees0511@gmail.com` | Working mailto links |
| SportLynk | User: venue booking and competitive matchmaking; flagship Final Year Project; currently building; private repository | In development. Its case study explains approved product direction with explicitly conceptual diagrams; no invented stack, screenshots, completed features or deployment |
| FitPilot | [README](https://github.com/Anees040/FitPilot/blob/main/README.md), [manifest](https://github.com/Anees040/FitPilot/blob/main/pubspec.yaml) | Food logging, burn plans, workout guidance; Flutter, Riverpod, Supabase; core features built |
| Sukoon | [README](https://github.com/Anees040/sukoon/blob/main/README.md), [manifest](https://github.com/Anees040/sukoon/blob/main/pubspec.yaml), user says completed | Offline prayer companion, auto-silent, tracking, Qibla; Flutter/Dart/Kotlin; completed project with ongoing verification noted |
| EduVerse | [README](https://github.com/Anees040/EduVerse/blob/main/README.md), [manifest](https://github.com/Anees040/EduVerse/blob/main/pubspec.yaml) | Flutter/Firebase LMS, courses, assessments, progress; core features built. Planned study rooms and push notifications are not claimed |
| COMSATS University Islamabad | EduVerse README, Author section, combined with user's student identity | One introductory education sentence; no graduation date, degree completion, grades, employment, or awards inferred |

## Research revision anchors

| Repository | README blob SHA | Repository tree SHA |
| --- | --- | --- |
| FitPilot | `3a7c341dd9e9b051bd6105930a05a787010222d8` | `aa5ea1d3e40ddcc507870befd7fbfb5cffc43153` |
| sukoon | `ac4099f30338d1ea4ae5d792cbad09e6e69af3c5` | `e8156556f0fdc2f3bb2e87bef541a6e625ad09ce` |
| EduVerse | `c9c2f707f3dffa5c7e9679ecf3c6a560ffb4ed9b` | `24cd6c0edd31308854c1618529c5e25b91209949` |

## Image provenance

All project screenshots come from the user's software repositories, not previous portfolio assets. Their original application colors are documentary content, not additions to the portfolio's brand palette. They are cropped in noninteractive thumbnail previews; the full source is available through the repository link.

Each shipping screenshot also embeds its exact origin and acquisition date in JPEG COM or PNG tEXt metadata. The provenance scan reports three rasters and zero missing records; no screenshot pixels were regenerated.

- `public/projects/fitpilot-today.jpg`: https://raw.githubusercontent.com/Anees040/FitPilot/main/docs/screenshots/log/today_1.jpg
- `public/projects/sukoon-home.jpeg`: https://raw.githubusercontent.com/Anees040/sukoon/main/assets/screenshots/home_screen.jpeg
- `public/projects/eduverse-home.png`: https://raw.githubusercontent.com/Anees040/EduVerse/main/docs/screenshots/student_home_dashboard.png
- Historical Hero/former workspace: original architectural vector/CSS geometry and owner-approved illustrations. The owner approved `public/assets/character/anees-character-primary.png` and `anees-character-sheet.png` during Phase 2 completion. The earlier Hero used the optimized primary cutout. Those originals and the former standing/seated derivatives remain preserved; current identity positions use the newly approved public photograph described above. No likeness or in-between frame was generated. See `public/images/character/README.md`. The MA study remains the fallback.
- SportLynk: seven genuine application screens in `public/projects/sportlynk/` (mobile home, venue booking, matchmaking, tournament overview; owner slot calendar, owner tournaments; admin overview), retrieved 29 December 2026 from `https://github.com/Anees040/SportLynk` at commit `1999fa5a55614ffabd548712c47139aabfd2c196` after verifying anonymous public access. Two additional owner-dashboard captures were excluded for privacy/claim risk; the owner name in the slot-calendar and tournaments captures was redacted with a plain patch. Images were converted to WebP at original proportions. The geometric court remains in code only as a labelled concept fallback if images fail; it is not a validated architecture diagram.
- MA monogram: original vector drawn for this portfolio.

### SportLynk screenshots — 29 December 2026

Anonymous access to `https://github.com/Anees040/SportLynk` was verified without authentication (GitHub API `private=false`, default branch `main`, commit `1999fa5a55614ffabd548712c47139aabfd2c196`). Seven assets were retrieved and converted to WebP under `public/projects/sportlynk/`. Excluded: a mobile owner-dashboard capture showing a person's name prominently and a pricing-demand dashboard capture carrying a simulation-trained claim and a browser URL overlay. Redacted: the owner name in `web-owner-slot-calendar.webp` and `web-owner-tournaments.webp`. No credentials, `.env` files, configuration or unrelated repository contents were copied, and the SportLynk repository was not modified.

## Open verification

No production launch is claimed for any project. Phase 3 now includes source-reviewed case studies, but personal contribution narratives and measured outcomes still need owner confirmation. Approved illustrations are integrated; the private photograph is not used. Independent facial states need aligned frames. Certificates and full education history remain missing owner content. Ask Anees has 13 allowlisted knowledge documents and a checked-in index of 42 BGE-M3 vectors; live Worker deployment and answer quality remain unverified.

## Phase 3 implementation review — 16 November 2026

The public revisions above were checked again during the continuation. Seventeen selected local evidence files matched their revision-pinned remote bytes, including the READMEs, manifests and implementation paths below. The local verification report is `.qa/phase3-finish/sources/verification.json`. This is a focused source review, not execution of those applications, a contribution audit or proof that every README capability works on a device.

| Project / evidence paths | Supported case-study observations | Boundary |
| --- | --- | --- |
| FitPilot: `lib/domain/engines/burn_planner.dart`, `streak_engine.dart`; `lib/data/sync/sync_service.dart`, `sync_tables.dart` | Pure Dart calculation engines; a neutral unlogged day; SQLite/Supabase synchronization, identity mapping, UTC timestamps and retry considerations | No accuracy, model quality, production release, users or personally measured performance claim |
| Sukoon: `lib/prayer/schedule_payload.dart`, `lib/native/schedule_sync.dart`; `android/app/src/main/kotlin/com/anees/sukoon/DndController.kt`; `docs/VERIFY_PLAN.md` | Versioned Flutter/native schedule contract, Android-owned timed behavior, permission and DND restoration responsibilities, documented device-verification considerations | Completed personal project is owner-confirmed; store release and full device verification are not established |
| EduVerse: `lib/services/course_service.dart`, `quiz_service.dart`; `database.rules.json` | Role-specific learning workflows; course/quiz/attempt records; Firebase **Realtime Database**, not Firestore; separate teacher/global writes and their consistency trade-off | Study rooms and push delivery remain roadmap work; no production payments, certificate validity or comprehensive security audit is asserted |
| SportLynk: approved portfolio data and Phase 3 owner brief | Flagship FYP, sports venue booking and competitive matchmaking, private/in development | Product map is conceptual. Concurrency Lab is an independent simplified teaching model, not its backend |

Technology metadata is tied to these implementation paths rather than interpreted as proficiency. Engineering takeaways are labeled source observations rather than invented first-person lessons. Optional role and additional outcome fields render only when supplied.

## Nine new case-study screenshots

Acquired on 16 November 2026 from the project repositories at the reviewed revision trees. Existing application pixels were resized without enlargement to a maximum width of 600px and compressed as WebP; they were not generated, redrawn or passed off as new application UI. Each asset embeds its source and acquisition date in XMP. Original source rasters remain in the local research checkout; originals already in this portfolio are unchanged. Exact output dimensions and byte sizes are in `.qa/phase3-research/asset-manifest.json`.

| Shipping asset under `public/projects/stories/` | Original repository path |
| --- | --- |
| `fitpilot-log.webp` | `Anees040/FitPilot/docs/screenshots/log/log_screen.jpg` |
| `fitpilot-plan.webp` | `Anees040/FitPilot/docs/screenshots/workouts/plan_1.jpg` |
| `fitpilot-programs.webp` | `Anees040/FitPilot/docs/screenshots/workouts/programs.jpg` |
| `sukoon-permissions.webp` | `Anees040/sukoon/assets/screenshots/permission_screen.jpeg` |
| `sukoon-tracker.webp` | `Anees040/sukoon/assets/screenshots/tracker_screen.jpeg` |
| `sukoon-qibla.webp` | `Anees040/sukoon/assets/screenshots/qibla_finder.jpeg` |
| `eduverse-course.webp` | `Anees040/EduVerse/docs/screenshots/student_course_detail_overview.png` |
| `eduverse-teacher.webp` | `Anees040/EduVerse/docs/screenshots/teacher_home_dashboard.png` |
| `eduverse-admin.webp` | `Anees040/EduVerse/docs/screenshots/admin_dashboard_overview.png` |

Screenshot numbers are documentary application content, not portfolio usage or impact metrics. SportLynk's genuine screens are recorded in the 29 December 2026 note above; its architecture diagram remains conceptual.

The provenance tool also produced format-compatible `.webp.json` origin sidecars for the nine gallery images and three existing character derivatives. Final scan: 15 shipping rasters, zero missing provenance. Before/after raw RGBA hashes verify all 12 affected images retain exactly the same decoded pixels and dimensions (`.qa/phase3-finish/raster-provenance-check.json`). Approved character source originals were untouched.

## Profile, journey and evidence

`lib/profile-content.ts` stores optional education periods, approved photograph, resume and LinkedIn fields separately from confirmed content. The Build Trail describes academic learning and personal-project themes, not a dated employment timeline. It has stable chapter IDs and optional periods; no employer, graduation, award or chronology is inferred. Source-linked project artifacts and repository links provide evidence without a fabricated contribution graph or GitHub metrics. Missing first-person details and their exact placement are listed in `PERSONAL_CONTENT_NEEDED.md`.

## Reference interaction research

Reviewed the supplied reference site, its source repository, Image Atomizer explanation, particle-performance article, career-journey article and mini-game article. Local research is retained under `.qa/phase3-research/` and `.qa/phase3-finish/sources/`. The reference portfolio manifest is `UNLICENSED`; no source or assets were copied. The Image Atomizer repository's correct branch/file is `trunk` / `image-atomizer.js`, reviewed at `91e4d78c11eac397ab72457378bf3006d9084d60`; its header declares MIT but no standalone LICENSE was present. This portfolio uses an independently implemented renderer and therefore incorporates none of that source. See `THIRD_PARTY_NOTICES.md` for exact license/reuse boundaries. Earlier 404 research artifacts are not license evidence.
