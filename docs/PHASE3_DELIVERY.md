# Muhammad Anees — Phase 3 / 3R delivery

## Owner-directed artwork cleanup — 1 January 2027

The owner requested removal of the previously approved 1402×1122 working illustration. Its root upload, public copy, and unused `aboutCharacterAssets` registration are removed. About already rendered no illustration; its no-image regression remains, while the image-specific byte assertion was removed. The root photograph and live Hero asset are unchanged. Dated implementation descriptions below record the earlier artwork state.

## Visual upgrade delivery — 27 December 2026

**Implemented and verified; owner review pending.** Later same-day work supersedes the static path strip and flat work previews described in the redesign section below. Nothing was committed, pushed, deployed or published; Ask Anees internals, the Hero, case studies, project content and Concurrency Lab are untouched.

### What changed

- **3D project showcase:** new `components/portfolio/project-showcase-visual.tsx` (`ProjectVisual`, `SportLynkPreview`) wired into `selected-work.tsx` and `case-study.tsx`; layered CSS-3D stage, phone frames, screen tabs, technical rails and interactive SportLynk concept layers in `about-work.module.css`; scroll-driven `--work-turn` / `--work-depth` / `--work-lift` and fine-pointer tilt in `project-journey.tsx`.
- **Animated Follow the Thread:** new `components/portfolio/journey-thread.tsx` + `journey-thread.module.css` (second `SceneBoundary`, pinned desktop SVG route, mobile vertical route, static fallbacks), mounted in `engineering.tsx`; `scene-boundary.tsx` accepts optional `rootId` and `tabIndex`.
- **Shared runtime:** `lib/scroll-scene-runtime.ts` forces pinned progress for direct anchor hashes and restores active pinned progress or reading position after refresh; `[data-scroll-scene] { overflow-anchor: none; }` in `app/portfolio.css`.
- **Tests:** new `tests/journey.spec.ts` + `tests/journey-helpers.ts`; updated `phase3.spec.ts`, `phase3-finalization.spec.ts`, `phase3-hardening.spec.ts`, `phase3r-studio-work.spec.ts`, `phase5.spec.ts`, `scroll-scenes.spec.ts` for the animated journey scene, 3D-transformed screen aspect checks (layout box for rotated side screens, projected box for the active screen) and three registered scenes. No assertion was removed to obtain a pass.

### Verification (final code)

- `npm run lint`, `npm run typecheck`, `npm run build` pass (Next 16.4.6, Cache Components, no fixture).
- Focused Playwright runs on the production server (`127.0.0.1:3100`, local Chrome): `journey.spec.ts` 23/23; `phase3r-studio-work.spec.ts` 32/32; `scroll-scenes.spec.ts` 12 passed / 21 build-gated fixture skips; `phase3.spec.ts` + `phase3-finalization.spec.ts` + `phase3-hardening.spec.ts` + `phase5.spec.ts` 81/81. The full 320-case suite was not rerun after this visual upgrade; the focused runs cover the changed scenes, shared runtime and affected regression specs.
- Browser probe on the final build: 2 scenes / 2 triggers; Selected Work and Follow the Thread pinned at 1440x900; 0 console/page errors; 0 horizontal overflow at 390x844; pointer tilt measured (x 2.25deg, y 3.84deg); FitPilot screen switch and SportLynk concept-layer switch verified; journey route `stroke-dashoffset` 0.98 -> 0.02 across progress 0.02 -> 0.98 with correct steps and reverse; mobile work static, journey scrolling; reduced motion static with all transforms `none`.
- Visual inspection of fresh desktop (four scenes, transition frames, journey start/middle/end), mobile (FitPilot, journey top/end) and reduced-motion captures; desktop recording (33 s) checked frame by frame.

### Review artefacts (outside the repository)

`C:\Users\Anees\AppData\Local\Temp\anees-3d-thread-review-2026-12-27\` — `desktop-showcase-and-thread.webm` (1440x900 screen recording of scrolling through all four 3D project scenes and Follow the Thread) plus desktop, mobile, transition, reduced-motion screenshots and `metrics.json`.

### Limits

Local headless Chrome only; no physical phone/tablet, Safari/WebKit, Firefox or screen-reader session. CSS 3D only (no WebGL); no new dependency. The 21 build-gated fixture skips require `PORTFOLIO_SCENE_FIXTURE=1`.

## Redesign delivery — 27 December 2026

**Implemented and verified; owner review pending.** The 27 December redesign supersedes the 26 December homepage structure (career-focus selector, secondary card grid, SectionTravel watermarks, separate Always Building/Playground and Build Trail/Thread). Earlier sections below remain historical.

### What changed

- **Homepage:** Hero → About → Selected Work (pinned four-scene stage on desktop, stacked chapters otherwise, then More Projects) → Engineering (five themes, static four-step path strip, booking-race demo, Quality Engineering) → Evidence → Contact.
- **Selected Work:** `lib/flagship-projects.ts` (new) drives four scenes — SportLynk, FitPilot, Sukoon, EduVerse. `selected-work.tsx`, `project-journey.tsx` and `about-work.module.css` implement the stage, the "01 / 04" step indicator, scene switching with `inert`/`aria-hidden`, and the stacked fallback. FitPilot's dark backdrop is visibility-gated in stage mode so it cannot cover the preceding scene.
- **More Projects:** `lib/additional-projects.ts` + `additional-projects.tsx` + `.module.css` — 11 entries in three groups, one repository link each.
- **Engineering / quality / path / demo:** `engineering.tsx` + `engineering.module.css` (new), `quality-engineering.tsx` + `.module.css`, `lib/profile-content.ts` (experience, journey, engineering themes, quality capabilities). `ConcurrencyLab` is reused unchanged inside Engineering.
- **Evidence / contact:** `evidence.tsx` + `evidence.module.css` (new), `certificates.tsx` (stylesheet import), `contact.tsx`, `ask-anees-link.tsx` (new, dispatches the existing `ask-anees:open` event). Duplicate GitHub link removed.
- **Hero / shell:** `hero.tsx`, `character-scene.tsx`, `site-header.tsx`, `lib/portfolio-content.ts` — positioning sentence, `#work` anchors, "Booking race demo" mobile link, Evidence nav item, mobile menu closed state before hydration.
- **Case studies:** `app/work/[slug]/loading.tsx` (non-heading status fallback + noscript reveal), `case-story.css` (two contrast fixes).
- **Portrait reliability:** `image-atomizer.tsx` — performance gate now uses a 30-frame window, trimmed worst frame and the 16ms 60 Hz frame budget, and settles finished interactions before judging.
- **Tests:** updated stale expectations in `phase2*.spec.ts`, `phase3*.spec.ts`, `phase3r-*.spec.ts`, `phase5.spec.ts`, `portfolio.spec.ts`, `portrait-refinement.spec.ts`, `scroll-scenes.spec.ts`, `hero-ambient.spec.ts`; added `journey.spec.ts` + `journey-helpers.ts`; removed `phase3r-thread.spec.ts` + `thread-helpers.ts` (Thread scene removed).
- **Privacy / docs:** `.gitignore` adds `/reference/cv-source/`; `DESIGN_SYSTEM.md`, `CONTENT_SOURCES.md`, `PERSONAL_CONTENT_NEEDED.md`, `BUILD_LOG.md`, `PROJECT_STATUS.md` and this file record the current state.

### Verification

- `npm run lint` pass; `npm run typecheck` pass; `npm run build` pass (Next 16.4.6, Cache Components, no fixture).
- `npm run test:e2e` (production build on `127.0.0.1:3100`, local Chrome): **299 passed / 0 failed / 21 skipped** (320 cases, 12.5 minutes; the 21 skips are the existing build-gated fixture cases).
- Targeted reruns on the final code: `phase3-finalization.spec.ts` + `phase3r-hero.spec.ts` + `portrait-refinement.spec.ts` **69/69**; worker-error recovery test **5/5**; case-gallery test **2/2**.
- Fresh browser probe (`%TEMP%\anees-final-probe.cjs`): axe **0 violations** at 1440×1000 and 390×844 and at seven work-stage progress points (0.08, 0.22, 0.36, 0.50, 0.64, 0.78, 0.92); **0 horizontal document overflow** at 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440 and 1920; 0 console/page errors; reduced motion → static/stacked, 0 pins, 4 visible panels, 0 canvas; no-JS → one `h1`, 4 visible chapters; keyboard focus → 2px copper outline on skip link and nav links; 200% root text at 320 and 1440 has no document overflow (only the intentional horizontal scrollers — the mobile screen strip and the focusable code excerpt — exceed their own boxes).

### Review artefacts (outside the repository)

`C:\Users\Anees\AppData\Local\Temp\anees-redesign-final-2026-12-27\` — desktop 1440×1000 (hero, about, four work holds, three mid-transitions, more projects, engineering, journey, playground, quality, evidence, contact, full page), mobile 390×844 (hero, about, four stacked chapters, sections, full page), width 320 and 1920 (hero, full page), 200% text at 320, reduced motion, no-JS, keyboard focus. No screenshot or test artefact was added to the repository.

### Limits

Local Chrome (Chromium) only; no physical phone/tablet, Safari/WebKit, Firefox or real screen-reader session. The four role-specific CV PDFs (`reference/cv-source/*.pdf`) were not present in this checkout; CV-derived figures rest on the owner brief and the earlier single-CV review. `public/files/Muhammad-Anees-CV.pdf` (tracked in baseline `347ad4a`) stays unlinked; `profileContent.resume` and `profileContent.linkedin` stay unset. No commit, push, deployment or publication was performed.

## Final corrections / Phase 5 verification — 22 November 2026

The owner's latest request supersedes historical phase gates below. Phase 5 is implemented and stops for owner review. The focused production run verified 37/38 cases; after correcting repository accessible labels to include the visible action, the final profile/accessibility/keyboard rerun passed 3/3. Lint, strict typecheck, production build and whitespace checks pass. This is targeted preservation coverage, not a new full-suite certification.

**Actual browser:** local Chrome 157.0.8103.79 (Chromium). **Viewports:** 320×568, 360×640, 375×812, 390×844, 414×896, 430×932, 768×1024, 820×1180, 1024×768, 1280×720, 1440×900, 1920×1080, 2560×1440; additionally 844×390 landscape and 1440×600 short desktop. Each size checks the wordmarks, Contact and new skills/education/evidence/credentials at default and doubled root text. Additional cases cover font swapping, reversed/held scroll, keyboard/clipboard, no-JS, accessibility, touch/vertical scroll, exact central force and return at 30/60 Hz, main/worker/worker failure, hidden/offscreen sleep and live preferences. Earlier 42 Phase 2 cases are preserved; no claim that they were all rerun here.

Inspected temporary screenshots of the changed content at 1440×900 and 390×844 and the portrait at rest and over hair/forehead/face/cheeks/beard/suit/boundary, with exact return. Elliott's actual live portfolio and supplied code informed comparison; CodePen was blocked by Cloudflare. No WebKit attempt, browser download, Safari or physical iPhone/iPad/Android testing occurred. No visual approval or real screen-reader certification is claimed. No new screenshot gallery ships.

The final CV, actual certificates and internship/additional team-contribution details remain owner inputs. The source portrait and ambient atmosphere are unchanged. No commit, push, reset, clean, deployment or Phase 6/7 work is included.

## Phase 3R-4 closeout — 20 November 2026

**Implemented and verified; manual visual approval pending.** Continued the existing local Thread implementation on `master` at owner-created commit `71ea48b`, following `82142f6`. Preserved every incoming source change, untracked upload/public asset and historical QA file. No agent, worktree, dependency installation, commit, push, deployment, reset or clean operation was performed. Earlier phase boundaries below are historical.

### Reviewed result and repairs

All five unchanged, date-free chapters render with their original destinations: **Build the foundation**, **Make the everyday useful**, **Go beneath the interface**, **Connect the whole product**, **Keep going deeper**. `#journey` and all five `#trail-*` anchors remain. FitPilot/Sukoon and EduVerse use authentic registered repository screenshots; SportLynk uses the existing explicitly conceptual product diagram. Foundation/direction use original typography, not manufactured product screens. Case-study/evidence links and caveats remain.

`TrailMotion` owns one `follow-the-thread` SceneBoundary factory through the existing GSAP timeline port. Its old Motion scroll subscription is removed. One SVG path supplies both base and copper progress paint; normalized absolute progress sets dash offset, cursor, markers, navigation and bounded plane/artifact/copy tracks. Distance is 2.8 available viewport heights. Holds are `0–.12`, `.22–.34`, `.44–.56`, `.66–.78`, `.88–1`; chapter destinations are `.06`, `.28`, `.50`, `.72`, `.94`. Active selection changes at transition midpoints, without autoplay timers. Equal native scroll positions restore equal visual states in either direction.

Actual stage/deck/navigation/CTA, header clearance, decoded images and root text determine fit. The measured 1440×900 stage is approximately 665px high, with a 490px deck. Touch, short-height, enlarged-text, reduced-motion, forced-colour, low-core and no-JS modes retain the complete vertical story and continuous static filament. Hidden staged content is inert/aria-hidden. The shared coordinator handles native hashes, history, semantic focus and final release; no wheel/touch interception or adjacent extra pin is introduced.

Closeout exposed and repaired missing CSS-module exports caused by the broad stylesheet loader, the obsolete root grid overriding the new composition, reading-position loss on live fallback, and failure-path focus/navigation cleanup. The loader exclusion is narrow to About/Thread modules, preserving Hero's existing handling. Reading anchors now retain one array identity while prioritizing the current chapter. Reduced-motion CSS settles appearance without changing geometry before the coordinator captures reading position. Expected image failure leaves the native focus listener active. Shared runtime/contract/provider/boundary source remains unchanged.

### Verification

All runs use local Chrome, one worker, assertions only, screenshots/video disabled, list reporting and tracing off. Build, server and tests use matching fixture flags; `$env:CAPTURE_VISUALS='0'` throughout. Server command: `npm.cmd run start -- --hostname 127.0.0.1 --port 3100`.

| Exact command | Actual result |
| --- | --- |
| `npm.cmd run lint` | Passed, exit 0 |
| `npm.cmd run typecheck` | Passed, exit 0 |
| `$env:PORTFOLIO_SCENE_FIXTURE='1'; $env:CAPTURE_VISUALS='0'; npm.cmd run build` | Passed, exit 0, no build warnings |
| `$env:PORTFOLIO_SCENE_FIXTURE='1'; $env:CAPTURE_VISUALS='0'; npm.cmd run test:e2e -- --reporter=list --trace=off` | **263/263 passed in 12.2 minutes**, including all 28 new Thread cases |
| `$env:PORTFOLIO_SCENE_FIXTURE='0'; $env:CAPTURE_VISUALS='0'; npm.cmd run build` | Passed, exit 0, no build warnings |
| `$env:PORTFOLIO_SCENE_FIXTURE='0'; $env:CAPTURE_VISUALS='0'; npm.cmd run test:e2e -- tests/phase3r-thread.spec.ts tests/hero-ambient.spec.ts tests/portrait-refinement.spec.ts --reporter=list --trace=off` | **60/60 passed in 2.8 minutes**, including all 28 Thread cases |
| `git diff --check` | Passed, exit 0; final documentation diff rechecked |

The preliminary development/Strict Mode regression run passed 53/54 cases, exposing a retained release assertion that sampled before GSAP's queued update. Its original negative-position requirement is preserved with polling; the corrected case passed in 7.4 seconds, then passed in the full production run. Earlier Thread checks were migrated to normalized scene progress and current semantic/artifact wrappers, not removed. Exact scene counts now include Thread: three with the reference fixture, two in shipping, zero on case routes. Duplicate/cleanup and zero-count assertions remain strict.

Coverage includes chapter truth/anchors, path/cursor/marker/navigation synchronization, stable holds, forward/reverse snapshots, every direct hash, history/focus, finite release, native touch/wheel navigation, live preferences, enlarged text, responsive/no-JS reading, image failure, hidden tab, repeated route mounting/observer disposal, Work isolation and scoped Axe checks.

### File ledger and limits

- Existing Thread implementation reviewed/retained: `components/portfolio/build-trail.tsx`, `trail-artifact.tsx`, `trail-motion.tsx`, incoming `thread-scene.module.css`.
- Closeout integration: `next.config.ts` and local Thread lifecycle/CSS repairs; no shared motion-contract changes.
- Permanent regression coverage: new `tests/phase3r-thread.spec.ts`, `thread-helpers.ts`; migrated `phase3-finalization.spec.ts`, `phase3-hardening.spec.ts`, `phase3.spec.ts`, `phase3r-studio-work.spec.ts`, `scroll-scenes.spec.ts`.
- Existing documentation: this delivery, `BUILD_LOG.md`, `PROJECT_STATUS.md`, `phase3r/PHASE_ROADMAP.md`, `MOTION_MAP.md`, `IMPLEMENTATION_ARCHITECTURE.md`, `ASSET_INVENTORY.md`.

No new visual captures or QA directories were created. Hero/About, Selected Work, Engineering, Always Building, Concurrency Lab, Evidence and Contact source remains protected. The final compiled build has the fixture disabled. No disposable scripts, intermediates or debug components were created. Reading comfort, transition composition and portfolio-wide polish still require the owner's recording review. Physical devices, Safari, Firefox and real screen-reader sessions were not tested. Shipping Hero tier checks passed their existing bounds, but observed local-load peaks of 23.1/21.8/6.5ms at emulated 8/6/4 cores are not a no-dropped-frame guarantee; no Hero performance change is included.

## Phase 3R-5 readiness — 20 November 2026

**No valid approved animation atlas; Stage C/D gameplay implementation and game testing are not started.** Inspected actual public/source uploads, preserved snapshot copies, current standing/seated images, original contact sheet, registration and provenance. Installed `sharp` confirms the 1024×1536 primary portrait, 1536×1024 contact sheet, 800×1200 idle, two 480×480 workspace derivatives and 1402×1122 flattened desk image are static images. Visual inspection confirms different crops/scales/poses rather than a consistent baseline sequence. Snapshot originals hash-match the current originals. No game frame rectangles, character pivot/baseline, durations, sequence order, anticipation/airborne/landing transitions or approved game export rights are present. Optional sequence types and study-only reference atlas JSON do not satisfy readiness.

Prepared **Build Circuit** for owner approval in the existing `phase3r/ASSET_INVENTORY.md` and roadmap: a professional warm geometric routing puzzle with three finite tasks grounded in FitPilot local persistence/sync, Sukoon versioned native boundaries and EduVerse course/quiz relationships. Proposed native path controls, explicit play/pause/restart/next, finite exactly-once evidence collection, DOM feedback, accessible motion-free/no-JS paths and original SVG signals would provide a complete game without animated human art. This is a specification, not shipped gameplay. Existing Concurrency Lab/reducer and `#playground` remain unchanged; the current Thread continue destination still leads to that lab until a separate Always Building scene is approved and integrated.

The owner's Stage B/C prompt explicitly requires approval before geometric substitution. **Stop here for that approval or delivery of a valid atlas.** No frames were invented, no flattened body part was animated, no new dependency/service/QA gallery was created, and Phase 3R-6 did not begin. The character route's exact missing exports and the alternative's task/interaction details are in the existing asset inventory.

## Hero/About visual correction — 20 November 2026

**Implemented, verified, awaiting Anees's manual recording review. Phase 3R-4 is planned only.** The local/remote commit was `a105cbc`; the incoming working tree already contained portrait/desk refinements and two root uploads. All incoming files and assets remain preserved. No agent/worktree, dependency install/fix, AI service, generated face, commit/push or deployment was performed.

### Result and asset decision

The former Alabaster rectangular matte/8px outline made Hero's portrait look mounted. Hero now owns the only identity photograph in a large elliptical composition with original orbit geometry. It uses the owner's confirmed original `/assets/profile/photo.png`: 1268×1240, unchanged bytes, original facial detail/background/colour, maximum 468 CSS pixels. There is no separate treated photograph to compare and no background-removal tool/model was installed or called. CSS and canvas use the same ellipse, scale and top offset.

The retained atomizer uses a 26% radius, smooth radial dilation and restrained tangential response rather than a tiny pale disturbance. The center remains populated; sampled colours remain intact. Exact spring reassembly, visible cloud/replay, typed arrays/packed buffer reuse, worker/main/recovery, hidden/offscreen, touch `pan-y` and live preference fallbacks remain. Capability tiers separate density from force and enforce 32,000 particles / 8 MiB internal engine allocations / 480×700 maximum sample surface. Additional source/decode/compositor accounting is documented in `DESIGN_SYSTEM.md`.

One separate warm ambient canvas sits behind all content: persistent slow drift/twinkle, at most 160/85 stars, 24 short tail samples, 1280×900/960×640 backing caps and 30/24 Hz drawing. The first comet appears within about 1.4 active seconds, then only at spaced intervals. Its single controlled rAF pauses offscreen/hidden, resets resume time, respects live reduced motion/forced colours, removes its canvas on unmount and leaves complete static SVG without JavaScript. The existing Motion Hero subscription owns coordinated field/portrait/orbit scroll planes; there is no Hero pin, additional ScrollTrigger or GSAP runtime change.

About now has one editorial story: unchanged biography/actions, the five truthful education/interests/current-project/learning/direction facts and one static intact working illustration. The repeated identity image, oversized name backdrop and redundant captions are removed from rendering; all old files remain. The 1402×1122 RGBA desk PNG is flattened. **Zero independently authored head/body/hands/laptop/lamp/object layers exist.** No fake blinking/typing/warping or copied puzzle is implemented. Future shared-canvas art requirements are in `phase3r/ASSET_INVENTORY.md`. Selected Work, Engineering, Thread implementation, Always Building, Evidence and Contact remain unchanged.

### File ledger for this correction

| Area | Files changed |
| --- | --- |
| Hero presentation/ownership | `components/portfolio/hero.tsx`, `character-scene.tsx`, `hero-cosmos.module.css`, `pointer-scene.tsx`, `image-atomizer.tsx` |
| Particle/ambient | `lib/particle-engine.ts`; new `lib/hero-ambient.ts` and `components/portfolio/hero-ambient.tsx` |
| About | `components/portfolio/about.tsx`, `about-motion.tsx`, `about-work.module.css` |
| Permanent assertions | `tests/phase2-completion.spec.ts`, `phase3.spec.ts`, `phase3r-hero.spec.ts`, `phase3r-studio-work.spec.ts`, existing untracked `portrait-refinement.spec.ts`, new `hero-ambient.spec.ts` |
| Current product/delivery | `PRODUCT.md`, `docs/BUILD_LOG.md`, `PROJECT_STATUS.md`, `PHASE3_DELIVERY.md`, `DESIGN_SYSTEM.md`, `CONTENT_SOURCES.md`, `PERSONAL_CONTENT_NEEDED.md` |
| Existing Phase 3R handoff | `docs/phase3r/PHASE_ROADMAP.md`, `MOTION_MAP.md`, `IMPLEMENTATION_ARCHITECTURE.md`, `REFERENCE_STUDY.md`, `ASSET_INVENTORY.md` |

Incoming `character-portrait.tsx`, `lib/character-assets.ts`, `lib/profile-content.ts`, image-copy registrations and original upload/public-copy bytes were preserved. There is no new generated raster, report directory, disposable script, image intermediate, debug component or abstraction/runtime layer to clean up.

### Exact verification

For fixture checks, build, serve and test with `$env:PORTFOLIO_SCENE_FIXTURE='1'` and `$env:CAPTURE_VISUALS='0'`. Production server: `npm.cmd run start -- --hostname 127.0.0.1 --port 3100`. All browser runs use local Chrome, assertions only, list reporting and tracing off.

| Command | Actual result |
| --- | --- |
| `npm.cmd run lint` | Passed, exit 0 |
| `npm.cmd run typecheck` | Passed, exit 0 |
| `npm.cmd run build` (fixture enabled) | Passed, exit 0; first sandbox attempt blocked Google Fonts and was retried with approved network access |
| `npm.cmd run test:e2e -- tests/phase3r-hero.spec.ts tests/hero-ambient.spec.ts tests/portrait-refinement.spec.ts tests/phase3r-studio-work.spec.ts --reporter=list --trace=off` | Initial 94 passed / 4 failed; implementation fixes for immediate media settling and Linen label contrast followed |
| `npm.cmd run test:e2e -- tests/hero-ambient.spec.ts tests/phase3r-studio-work.spec.ts --grep 'ambient\|capability\|Hero depth\|accessible names' --reporter=list --trace=off` | 14 passed in 38.0s |
| `npm.cmd run test:e2e -- tests/phase2.spec.ts tests/phase2-completion.spec.ts tests/hero-ambient.spec.ts --grep 'live reduced motion and visibility\|without JavaScript or WebGL\|disposes on navigation\|ambient fallback' --reporter=list --trace=off` | 5 passed in 12.3s after the final no-JS/legacy-pause correction |
| `npm.cmd run test:e2e -- --reporter=list --trace=off` | **235 passed in 8.6 minutes**, fresh matching fixture production build |
| `npm.cmd run build` with `$env:PORTFOLIO_SCENE_FIXTURE='0'` | Passed, exit 0, warning-free public build |
| `npm.cmd run test:e2e -- tests/hero-ambient.spec.ts tests/portrait-refinement.spec.ts --reporter=list --trace=off` (fixture disabled) | **32 passed in 1.0 minute**; first attempt was 31 passed / 1 failed because trigger count was sampled before Selected Work readiness; the assertion now waits for established scenes before comparing counts |
| `git diff --check` | Passed during correction; final documentation check recorded in build log |

Two earlier complete attempts were interrupted during legacy-contract integration: one before the unchanged rectangular-count expectation could reject the new ellipse; the other after finding the obsolete orbit-animation wait and unused no-JS canvas. Exact source-colour/count/return and Phase 2 pause/no-JS assertions were preserved or migrated to their verified equivalent. No failed check was skipped or weakened to accept an aggressive effect.

Final local Chrome configured-tier measurements (1440×900, forced main path, 8/6/4 emulated cores): 27,048/20,723/4,710 particles; internal buffers 3,115,632/2,386,572/951,240 bytes; average update+draw approximately 2.73/2.44/1.26ms; maximum work 7.7/7.6/2.9ms; p95 simulation intervals 16.9/16.8/16.9ms. These are one local machine's configured-tier samples, not three physical devices or displayed-FPS certification.

Follow-up public-build samples varied with local load: the 8-core main path peaked at 16.6ms in the first run and 11ms in the final run; p95 simulation intervals remained approximately 16.8–16.9ms. These results do not guarantee no dropped compositor frames on other hardware. The final readiness-wait correction changes assertion setup only; the product source is the same implementation covered by the 235-case complete run.

### Limits and next phase

The original photographed background remains visible inside the ellipse. The desk remains static until proper aligned layers are approved. Raw PNG transfer/decode cost remains; this pass prioritizes original likeness and does not claim loading/compositor improvements. Assets and preserved reference evidence were inspected directly, but this assertion-only pass produces no new screenshots, recordings, traces or galleries and does not establish manual visual approval. Physical devices, Safari, Firefox and real screen-reader sessions were not tested. The live comet article could not be retrieved; the preserved reference starfield/comet source and performance material were studied.

`phase3r/PHASE_ROADMAP.md` prepares 3R-4 around the five existing truthful chapters: one continuous filament, measured finite desktop pin, reading holds, layered authentic artifacts, absolute progress and consistent forward/reverse/hash/history/focus. Mobile/short/enlarged/reduced/no-JS remain complete vertical stories. **Stop here for Anees's review.** No 3R-4 implementation; 3R-5 still needs approved game/character art and 3R-6 remains release hardening.

## Phase 3R-2 closeout + Phase 3R-3 — 20 November 2026

**Implemented and awaiting the owner's manual review. Phase 3R-4 has not started.** Worked only in the existing `master` repository after verifying the local and current remote heads matched. No agent, worktree, branch switch, reset, user-file deletion, dependency upgrade, commit, push or deployment occurred. This current personal-portfolio record supersedes the historical branding, composition and visual verdicts below.

### Closeout and licence

All five reported portrait failures were examined individually. Three one-frame assumptions, the initial-rest draw-count assumption and the zero-initial-peak mobile assumption were obsolete after genuine cloud formation. Tests now require real displaced formation/multiple frames, exact completed assembly, drawing cessation and interaction measured against the settled baseline. Worker/main rendering, replay, touch, pointer return and worker-error recovery remain tested. The particle engine, worker and hero were not modified.

The correct matching fixture build/server/test baseline passed lint, typecheck, build and **160/160 tests in 6.1 minutes**, including all 31 foundation cases. The earlier mismatched-fixture attempt reported 116 passed / 44 failed and was corrected, not hidden. Existing licence documentation verifies the official Standard Licence redirect, permitted website/web-application/digital-interface uses and no-charge commercial use for both GSAP packages. Neither package is MIT; Standard Licence conditions still apply.

### Implemented experience

- **About:** immediately follows Hero; Linen editorial layout, approved static transparent working illustration, existing biography and fact notebook, real GitHub/email and conditional owner-supplied actions. A single opposing, token-timed entrance is unpinned; touch/reduced-motion/image-failure layouts remain complete. No face, equipment, fake typing or continuous animation was added.
- **Selected Work:** one inspector replaces the old Selected Work plus separate workspace gallery. Four real project chapters combine purpose/status, verified technology metadata, engineering context and direct case links. SportLynk remains conceptual/private/in development. FitPilot, Sukoon and EduVerse use all nine genuine project screens, without recolouring or false stack claims.
- **Perspectives:** Projects / Engineering Notes / Build Log are native radios on the same selected project, not independent galleries. Decisions, constraints, immutable source references and documented build snapshots are retained from existing case-study data. Native controls and all four project articles work without JavaScript.
- **Choreography:** one stable `SceneBoundary` factory uses the existing scoped GSAP timeline and actual stage/deck/navigation/CTA measurements. A finite pin of at most 2.7 available viewport heights contains four reading holds, distinct planes, differential screen motion and clipped titles; absolute progress reverses deterministically. The old Motion scroll subscription is gone. All seven public About/Work/workspace/project hashes and four case routes remain usable, with a clean release into unchanged Engineering.
- **Responsive/accessibility:** complete vertically stacked chapters for mobile, touch desktop, no-JS, reduced motion, enlarged text and failed-image/insufficient-fit states. Tested 1024×600 and 1280×720 use static mode; 1440×900 fits the pin. Live reduced motion, native radio arrows/tab order, real-anchor focus/history and inert inactive staged content are asserted. No wheel/touch locking or hidden focusable project panel remains.

Two focused runtime defects blocked integration and were fixed with permanent regressions: completed static geometry was left pending, and a direct downstream hash could resolve before a late upstream scene shifted its position. The shared contract/provider/boundary are unchanged. A one-line header integration fix follows real section DOM order; a narrow existing-loader exclusion preserves the new CSS module without changing other styling.

### Final verification and limits

- `npm run lint`, `npm run typecheck` and the matching fixture-enabled production build exit zero. **The full existing Playwright suite passes 198/198 in 6.5 minutes**, with no skipped or deleted cases: retained foundation coverage plus two runtime regressions and 36 new About/Work cases.
- A separate fixture-disabled shipping production build exits zero without CSS warnings; all **36 About/Work smoke cases pass in 1.1 minutes** against it. Build, server and test fixture flags matched for each run; the final compiled build has the reference fixture disabled.
- Reporting was list-only, screenshots/videos/traces were off and `CAPTURE_VISUALS=0`. No screenshot, recording, review gallery, new `.qa` directory, exported image or performance capture was generated. Corrected intermediate results are recorded in `BUILD_LOG.md`, including the 188/8 implementation run.
- The only disposable artifact was `.phase3r-assertion-results/` with the runner's small last-run file; it was removed. No temporary script, patch file, debug component or abandoned experiment was added. Existing QA evidence/assets, ignored build output and useful historical records are preserved.
- No visual approval or physical-device, Safari/Firefox, screen-reader or field-performance certification is claimed. Manual website review belongs to the owner. SportLynk implementation evidence and missing personal inputs remain limited as previously documented. No automatic advisory fix or unrelated upgrade was attempted.

### Relevant created and modified files

| Change | Permanent paths |
| --- | --- |
| Created components/styles | `components/portfolio/about-motion.tsx`, `components/portfolio/about-work.module.css` |
| Created tests/helpers | `tests/phase3r-studio-work.spec.ts`, `tests/work-helpers.ts` |
| Modified homepage/config | `app/page.tsx`, `next.config.ts` |
| Modified components | `components/portfolio/about.tsx`, `components/portfolio/selected-work.tsx`, `components/portfolio/project-journey.tsx`, `components/portfolio/workspace-scene.tsx`, `components/portfolio/workspace-interaction.tsx`, `components/portfolio/site-header.tsx` |
| Focused runtime fixes | `lib/scroll-scene-runtime.ts` |
| Retained/migrated tests | `tests/phase2-completion.spec.ts`, `tests/phase2.spec.ts`, `tests/phase3-finalization.spec.ts`, `tests/phase3-hardening.spec.ts`, `tests/phase3.spec.ts`, `tests/portfolio.spec.ts`, `tests/scroll-scenes.spec.ts` |
| Existing documentation updated | `PRODUCT.md`, `README.md`, `docs/BUILD_LOG.md`, `docs/PROJECT_STATUS.md`, `docs/DESIGN_SYSTEM.md`, `docs/PHASE3_DELIVERY.md`, `docs/THIRD_PARTY_NOTICES.md`, `docs/phase3r/LICENCE_AND_ATTRIBUTION.md`, `docs/phase3r/PHASE_ROADMAP.md` |

Hero/portrait implementation, case-study/project/profile data, project pages, tokens/global CSS and downstream sections are unchanged. Stop here for owner review; no Phase 3R-4 work is included.

## Historical finalization — 18 November 2026

The owner's finalization assignment replaced the four experiences described in the historical delivery below. Current implementation and exit gate: [PROJECT_STATUS.md](PROJECT_STATUS.md). Current rendered evidence: [finalization review gallery](../.qa/phase3-finalization/review.html). The separate historical finalization report was removed during repository cleanup; its command summary remains in `BUILD_LOG.md`.

The portrait now separates canvas visibility from simulation equilibrium, supports native-scroll-safe touch gestures and performs verified target reassembly. Follow the Thread is a bounded, reversible scroll-linked engineering archive with direct chapter anchors and complete inline fallbacks. The mounted cartoon desk is replaced by a professional Digital Atelier with four projects and three meaningful native-control views; old files/art are preserved. The contact finale provides visible email, actual clipboard feedback, verified GitHub and natural back-to-top navigation. Case studies, Selected Work, Workbook, Concurrency Lab, profile, evidence, navigation and metadata remain intact.

Current lint, typecheck and production build exit zero; the focused production suite passes 42 cases. **The complete final production suite exits zero: 102 passed in 5.9 minutes.** All 85 original cases remain represented, with intentionally obsolete desk/assistant assertions migrated to equivalent replacement coverage, plus 17 new regressions; no skipped/deleted failure cases. Current captures cover all nine widths, actual desktop/emulated-mobile recordings, enlarged text and interaction states; local measurements and corrected intermediate failures are in the finalization report. A fresh independent visual review identified two material heading/note fixes; both were scored resolved, disposition ship on refreshed evidence. No earlier verdict is reused or physical device certified. **Phase 3 is ready for a separately authorized Phase 4 within these documented limits.**

The following 16–17 November delivery is retained as history, not the current desk/portrait/trail contract.

Implemented 16–17 November 2026; final verification on 17 November (Asia/Karachi). This continues the interrupted chat's uncommitted implementation rather than replacing it. Nothing is deployed, published or committed.

## Overall status

**The Phase 3 experience is implemented and production-verified within the available approved content and artwork.** The homepage is a longer atelier narrative with a signature particle portrait, functional workbench, individual project compositions, evidence-linked engineering, reversible learning trail, one reservation experiment, fuller profile/evidence and deliberate contact conclusion. Four case-study routes are functional. SportLynk's technical story remains explicitly conceptual until its private implementation evidence is approved. Missing personal history and a public photograph are not fabricated.

Current local review: [screenshots and recording gallery](../.qa/phase3-finish/review.html). Content inputs: [PERSONAL_CONTENT_NEEDED.md](PERSONAL_CONTENT_NEEDED.md). The separate starting-state audit and historical review reports were removed during repository cleanup; their final implementation and coverage summaries remain in this delivery and `BUILD_LOG.md`.

## Experience and interactions

| Passage | Delivered experience |
| --- | --- |
| Immersive hero | Oversized Instrument Serif statement, Muhammad Anees/developer identification, broad Graphite portrait composition, actual image-derived assembly, pointer response, keyboard replay, work/About actions, SportLynk focus and workshop invitation |
| Interactive workshop | Native lamp changes the scene to Espresso; laptop opens current-project context; notebook connects a genuine FitPilot day-state decision to engineering; bug links to the booking edge case; project plaque navigates; supplied Rest/At work poses change honestly |
| Selected work | Retained native-scroll four-scene horizontal journey with larger SportLynk court concept and individual editorial FitPilot/Sukoon/EduVerse treatments, real previews, statuses and full-study links |
| Project stories | Problem/user/goals, implementation-specific feature stories, genuine galleries where available, inspectable architecture maps, choices/trade-offs, truthful outcomes, source-based takeaways and next-project navigation |
| Engineering workbook | Six native disclosures: mobile, backend/data, product thinking, architecture, problem solving and applied AI/automation. Each asks a concrete question, illustrates a relationship and links project evidence; no proficiency percentages |
| Build Trail | Original copper SVG path, geometric marker, measured active chapter, linked project artifacts and reversible native scroll. Five academic/personal-development themes with optional verified periods rather than an invented career chronology |
| Concurrency Lab | Switch approach, start, advance four events, inspect acting requests and accepted/rejected states, reset and compare. Unprotected accepts both stale reads; protected illustrates one final check/claim boundary |
| About/evidence/contact | Structured student introduction, education/interests/building/learning/direction; MA identity panel until a public photo is approved; dated source-linked repositories; strong email/GitHub contact, optional resume/LinkedIn fields and return-to-top |

Ask Anees is an honest planned-feature explanation with email fallback—not a fake chatbot, RAG service or backend form. No employment, awards, certifications, contribution graph, users, revenue, downloads or testimonials were invented.

## Particle engine

`components/portfolio/image-atomizer.tsx` adapts the approved `/images/character/desktop/anees-idle.webp` to the original reusable `lib/particle-engine.ts`; `lib/particle-worker.ts` owns the optional worker protocol.

- Samples actual portrait RGB/alpha, ignoring near-transparent pixels. A finite spring-like simulation assembles/scatters toward image targets; no unrelated starfield is rendered.
- Six Float32 structure-of-arrays buffers hold positions/targets/velocities; packed Uint32 colors/output and one ImageData allocation are reused. Squared proximity tests avoid square roots outside the pointer radius. Image sampling occurs at initialization/resize, not per frame.
- Normal sampling is bounded to width 420 / height 630, gap 3 (at most 29,400 candidates). Four-or-fewer-core devices use width 300, gap 4. Actual 1440px Chrome scene: **11,953 particles at 420×508**.
- OffscreenCanvas/Worker is attempted only for eligible fine-pointer desktop scenes with more than four reported cores. Worker/context/animation support is checked; initialization errors and the watchdog recover to main-thread Canvas 2D.
- Generation guards protect asynchronous initialization. ResizeObserver invalidates dimensions; hidden/offscreen work pauses. One loop stops at rest or the 4.5-second safety bound. Replay/pointer events restart necessary work.
- Actual image remains below the decorative `aria-hidden` canvas and is restored at rest. Mobile/touch, reduced motion, forced colors and no-JS use static imagery. Image failure uses the architectural fallback. Pointer listeners never cancel touch/scroll.
- Keyboard replay is a native button. Live preference changes dispose the renderer and immediately restore the image.

### Actual measurements

Chrome **157.0.8103.79**, 1440×1000, devicePixelRatio 1, hardwareConcurrency 8. Re-measured on 17 November 2026: three fresh contexts per path, warmed production server, no CPU/network throttling or simultaneous capture/test browser. [Raw report](../.qa/phase3-finish/particle-benchmark.json).

| Renderer | Initial simulation steps | Total update compute | Total draw compute | Maximum single-step compute, sample range |
| --- | --- | --- | --- | --- |
| Worker | 59 each | 29.1–34.6ms | 87.9–124.6ms | 8.4–20.0ms |
| Forced main thread | 59 each | 31.3–32.7ms | 95.8–99.7ms | 8.7–10.2ms |
| Simulated worker-init failure → main | 59 each | 28.5–29.8ms | 76.9–94.1ms | 6.3–12.0ms |

These are compute totals and CPU-side draw submissions, **not FPS, display frame times or Lighthouse scores**. Replay/proximity cumulative metrics are also recorded. Worker compute was not faster in this sample; its benefit is isolating repeated simulation/draw work from the page main thread, not an asserted speedup. Universal device benefit has not been established.

Regression tests count actual main-thread `putImageData` calls stopping at rest, hidden state and viewport exit—not only unchanged metric attributes. Worker replay/proximity, lower density, hidden failure recovery, offscreen resize, live reduced motion and image failure also pass their tested cases. Separate suite samples are `particle-worker.json`, `particle-main.json` and `particle-worker-failure.json`; values vary with test/capture workload.

## Case studies and source boundaries

| Route | Content / boundary |
| --- | --- |
| `/work/sportlynk` | Private flagship FYP, booking/matchmaking problem, approved product direction, conceptual player/venue/match map, shared-state questions and next steps. **No product screenshots, verified stack, completed backend strategy or release claimed.** Chapter labels/introduction explicitly distinguish concept from implementation |
| `/work/fitpilot` | Food logging/burn planning/day-state workflows, SQLite/Supabase synchronization, pure Dart engines, identity/retry/UTC trade-offs, three real screens and source-linked map |
| `/work/sukoon` | Offline prayer, native scheduling/DND, versioned Flutter/Android boundary, permission/restoration trade-offs and three real screens. Owner-confirmed completed personal project, not verified store release |
| `/work/eduverse` | Student/teacher/admin workflows, course/quiz/attempt records, Firebase **Realtime Database**, separate-write consistency trade-offs and three real screens. Study rooms/push delivery remain roadmap |

Seventeen selected files matched revision-pinned upstream bytes. Revisions, files and image origins: [CONTENT_SOURCES.md](CONTENT_SOURCES.md). Public-project tests were read, **not executed for this portfolio**. Takeaways are labeled code observations; personal contribution, first-person challenges, learning dates and outcomes need owner input.

The template omits unavailable gallery/technology/takeaway sections. Diagrams are simplified source responsibilities or explicitly conceptual relationships—not certified deployment architecture. Nine new screenshots are resized/compressed originals with XMP sources and provenance sidecars. Fifteen-raster scan: zero missing origins. Decoded RGBA hashes verify 12 sidecar-covered images retain identical dimensions/pixels. Original character sources and private photos are untouched.

Unknown `/work/:slug` returns HTTP 404 through a narrow installed-Next-compatible proxy before streaming. Next 16.4.6 docs were consulted for async params/static generation, metadata, images, server/client boundaries and proxy; no incompatible `dynamicParams` setting was added with Cache Components.

## Trail and playground

The five themes are foundation, everyday personal products, interface/data exploration, SportLynk and further learning. Stable IDs, optional periods, project associations and links are typed in `lib/profile-content.ts`. Motion `useScroll` updates path/marker without per-frame React state; ResizeObserver measures chapter starts. Upward scroll reverses it; narrow/reduced layouts provide static stacked reading. The marker is geometry, not a falsely rigged walking portrait. Dates/employment stay absent until verified.

`lib/concurrency-lab.ts` is a deterministic teaching model. It illustrates stale reads and one controlled final claim; it **does not** implement real database locks, networks, retries, cancellation or distributed transactions, and is not connected to SportLynk. Native step controls, explicit player/result text, polite announcements, reset and a no-JS written explanation preserve meaning without animation. No continuous game loop or unrelated games were added.

## Responsive and accessibility

Production Chrome covers **320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920px**. Every width also covers **200% root text on all five routes**: no page overflow, retained intrinsic heading/paragraph/summary/control text and vertical laptop-screen containment. Mobile is naturally stacked; desktop project pinning requires sufficient viewport/text-relative space. Root-text enlargement is not identical to browser zoom or real assistive-technology testing.

Visual inspection exposed a narrow laptop overflowing its aspect-ratio screen despite the first broad suite passing. A stronger regression reproduced it; the final small-space fallback removes its ratio constraint rather than hiding text. Architecture headers reflow label/index/icon without crushing technology names. Notebook width and trail links are also intrinsic fixes. The contact headline gets a full-width reading column before its action on narrow/text-relative layouts, preventing orphaned punctuation.

Keyboard/menu/anchor focus, Escape/focus restoration for native notes/galleries, lamp checkbox, touch emulation, no-JS reading/links/disclosures, RTL smoke, image fallback and initial/live reduced motion are tested. Axe checks for homepage, open menu/notes, both night-workshop widths, lab and all case routes use WCAG 2 A/AA, 2.1 AA and 2.2 AA tags. Their passing scope does not imply exhaustive WCAG certification or a real screen-reader session.

Reduced motion restores the image, removes canvas/replay/spatial pinning, completes the SVG path, clears active trail emphasis and removes request/spatial CSS transitions while preserving immediate controls. Existing duration parsing, entrance cleanup, native navigation, project lift/zoom and stacked/no-JS fallbacks remain. No wheel interception, scroll trapping, body lock, custom cursor or smooth-scroll dependency was introduced.

## Loading observations

[Six fresh-context local observations](../.qa/phase3-finish/performance.json), warmed production server, no CPU/network throttling, initial viewport, Chrome 157.0.8103.79 / devicePixelRatio 1 / 8 reported cores. Re-measured on 17 November 2026; not field or low-power-device performance.

| Width | LCP across three runs | CLS across three runs | Main-document script transfer |
| --- | --- | --- | --- |
| 1440px | 532 / 324 / 304ms | 0 / 0 / 0 | 216,828 bytes each |
| 390px | 304 / 336 / 324ms | 0 / 0 / 0 | 216,828 bytes each |

Script transfer excludes worker-context resources and is not full bundle/page weight. Main-thread long tasks ranged **50–235ms**; no jank-free load claim is made. Desktop initialized a worker portrait; mobile no particle renderer. Engine code is conditional, images reserve dimensions, loops stop offscreen/hidden/rest. Real-network/device profiling remains outside this local sample.

## Verification record

Lint, typecheck and production Next.js 16.4.6 build pass. The 17 November continuation first reproduced the incoming **83-case pass in 5.1 minutes**, then secured every case-study file/directory evidence link to its reviewed revision and added two source-boundary regressions. The final complete production suite passes **85 cases in 7.6 minutes**, retaining all **42 Phase 2 cases** plus **43 expansion cases**, including concept labels, narrow contact and immutable evidence/no-JS checks. No baseline test was deleted or weakened to make the suite pass.

| Required check | Final result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass; homepage and four generated work routes; Cache Components/Partial Prefetching retained |
| `npm run test:e2e` | 85 passed, production Chrome, one worker, 7.6 minutes |
| `git diff --check` | Pass; non-failing line-ending notices only |

The incoming run's notebook failure/hung Windows preview teardown is in the audit, not described as a success. Final tests use a separately owned production server and the existing reuse setting, allowing clean completion. Launcher NO_COLOR/FORCE_COLOR and Git CRLF conversion notices are environment notices, not application failures. `git diff --check` passes. Static detector: zero primary findings, 71 advisory type/radius comparisons against preserved Phase 1 extraction; this is not proof of visual quality.

## Independent review

Latest continuation detector result: `[]` in `.qa/phase3-finish/detector-final.json`; the earlier advisory-only result above is historical. Artifact integrity check passes: 71 gallery destinations, 50 decodable linked PNGs, no missing files or captured page errors, matching WebM byte count and successful decoded playback. Report: `.qa/phase3-finish/handoff-verification.json`. This scan supplements actual visual inspection, not replaces it.

The earlier review requested concept-led SportLynk labels, documentation, narrow contact and removal of a redundant case-exit eyebrow; those fixes remain. A historical read-only finish review returned **ship** for its bounded scope; its separate report was removed during repository cleanup. Runtime evidence was supplied to that reviewer, not independently rerun. The builder corrected two clipped lab captures to settled full-widget 1440×1400 views; no application source change was required for that capture correction.

## Review artifacts

- [Local gallery](../.qa/phase3-finish/review.html): complete desktop/mobile homepage, all four full case routes at 1440/390, nine width sheets, full-size sections and interaction states.
- [Actual recording](../.qa/phase3-finish/phase3-demo.webm): **49.516 seconds, 1440×1000, 6,082,317 bytes**, 630 captured CDP frames encoded by Chrome MediaRecorder. Newly recorded on 17 November; covers hero assembly/proximity, workspace, selected work, genuine case/gallery/architecture, engineering, forward/reverse trail, both lab approaches and contact. Metadata: [recording.json](../.qa/phase3-finish/recording.json).
- [Decoded frames](../.qa/phase3-finish/recording-frames.png), [playback verification](../.qa/phase3-finish/recording-verification.json): actual WebM decoded in Chrome, no video error, time advances; 21 sought frames inspected. Encoder configuration/capture count is not site FPS.
- [Capture results](../.qa/phase3-finish/capture-results.json), [detail results](../.qa/phase3-finish/detail-capture-results.json), [source verification](../.qa/phase3-finish/sources/verification.json), [raster hashes](../.qa/phase3-finish/raster-provenance-check.json) and local Playwright HTML report support the record.

Still captures were opened and inspected, including full-size regions—not only long-page thumbnails. Desktop full-page disables pinning through reduced motion to show every project; the recording demonstrates normal desktop motion. Physical-device, Safari/Firefox or screen-reader approval is not implied.

## Components and files

| Area | Paths |
| --- | --- |
| Routes/shell | `app/page.tsx`, `app/work/[slug]/page.tsx`, `proxy.ts` |
| Styles/tokens | `app/portfolio.css`, `app/tokens.css` |
| Portrait | `components/portfolio/image-atomizer.tsx`, `lib/particle-engine.ts`, `lib/particle-worker.ts` |
| Case stories | `components/portfolio/case-study.tsx`, `architecture-explorer.tsx`, `project-gallery.tsx`; `lib/case-studies.ts` |
| New homepage passages | `components/portfolio/engineering.tsx`, `build-trail.tsx`, `trail-motion.tsx`, `playground.tsx`, `concurrency-lab.tsx`, `evidence.tsx`; `lib/profile-content.ts`, `lib/concurrency-lab.ts` |
| Improved incumbent | `hero.tsx`, `character-scene.tsx`, `workspace-scene.tsx`, `selected-work.tsx`, `project-journey.tsx`, `about.tsx`, `contact.tsx`, `site-header.tsx`, `motion.tsx` under `components/portfolio/`; `lib/portfolio-content.ts` |
| Assets | Nine `public/projects/stories/*.webp` original-derived screens/origin sidecars; three character-origin sidecars; `public/images/character/README.md`. Source images unchanged |
| Tests | New `tests/phase3.spec.ts`, `phase3-hardening.spec.ts`, `source-evidence.spec.ts`; retained `portfolio.spec.ts`, `phase2.spec.ts`, `phase2-completion.spec.ts` |
| Documentation | `AGENTS.md`, `PRODUCT.md`, `README.md`, status/build/design/source records, direction/audit, this delivery, personal inputs and third-party notices |

No dependencies added. Motion remains primary; no paid source, GSAP, Lenis, 3D engine, copied reference source, backend form or AI service. [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) records licensing research/non-reuse.

## Remaining limits

- SportLynk needs approved screenshots, stack/completion checklist, architecture, contribution and decisions before its technical story expands beyond concept.
- Public-project contribution/motivation/lessons/outcomes, full dated education/career history, achievements and availability need owner confirmation.
- No approved public photo, resume or LinkedIn is registered. Their models/layouts are ready; no private reference or fake link is exposed.
- Independent facial/greeting/typing/walking needs aligned artwork. Only approved portrait/whole poses are used; original transparent portrait export could improve hair edges.
- Physical devices/trackpads, Safari, Firefox, real screen readers and realistic network/CPU performance were not tested. Chrome viewport/touch/root-text emulation cannot certify them.
- Worker isolation is recoverable/capability-gated, not proven universally faster. Local load long tasks are disclosed.
- Root `DESIGN.md` / `.impeccable/design.json` remain historical Phase 1 extraction. Current Phase 3 behavior is in `docs/DESIGN_SYSTEM.md`; no unsolicited tooling migration.
- Email requires a visitor mail app; no contact backend. Ask Anees AI and deployment are explicitly excluded.

Incoming work remains recoverable at `docs/workspace-snapshot/phase-3-resume-20261116-211641/` and the new `docs/workspace-snapshot/phase-3-final-20261117/` copy of all 69 incoming modified/untracked paths. Earlier review artifacts are preserved in `.qa/phase3-before-final-20261117/`; the final gallery holds current captures and measurements. No reset, new branch, commit, user-file deletion or publication occurred.
