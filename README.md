# Muhammad Anees — Personal Developer Portfolio

Phase 6 adds Ask Anees through a separate authenticated Cloudflare Workers AI service and a drawer matching the existing portfolio. The portrait, case studies, Engineering, Follow the Thread, Build Circuit, Concurrency Lab, evidence, certificates and contact remain. Next.js 16.4.6 App Router, TypeScript, Tailwind CSS 4, Motion, the shared GSAP foundation, Lucide and approved typography support this personal portfolio. Manual review belongs to the owner; nothing is deployed.

## Run locally

```sh
npm install
npm run dev
```

Development runs at `http://localhost:3200`, leaving port 3000 available for SportLynk's backend. Production preview and browser tests use port 3100.

The root homepage `/` is the cinematic Concept Story. The previous `/concept` URL is a 307 redirect to `/` (hash fragments such as `/concept#work` carry over to `/#work`). Both `http://localhost:3200/` (recommended) and `http://127.0.0.1:3200/` are supported development origins, along with IPv6 loopback. `npm run dev` runs `scripts/dev.mjs`: it pins port 3200, prints the canonical URL, and if port 3200 is occupied it reports the listening process instead of silently starting on another port.

For a production preview:

```sh
npm run build
npm run start -- --port 3100
```

A first build needs Google Fonts access/cache. next/font then serves fonts locally. The portfolio renders without AI configuration. Ask Anees requires only a server-side Worker URL and application secret, with no paid inference API key. The checked-in Worker index currently contains 13 approved documents, 42 chunks and 1024-dimensional BGE-M3 vectors. Follow [the Cloudflare and Vercel setup guide](docs/ASK_ANEES_SETUP.md) to configure and deploy the separate services. The assertion fixture below uses an optional build/server flag; use the same value in both environments. Ordinary previews omit it or set it to `0`.

If this GitHub repository is connected to Vercel and `master` is the production branch, pushing to `master` normally starts a Vercel build/deployment. `.env.local` is not uploaded: configure `ASK_ANEES_WORKER_URL` and `ASK_ANEES_WORKER_SECRET` in Vercel's server-side project environment settings, then redeploy. Vercel does not deploy the Cloudflare Worker; Worker code, secrets and index must be deployed/configured separately with Wrangler.

`npm run ask-anees:index -- --dry-run` checks the 13 approved knowledge documents without inference. `npm run ask-anees:index` builds the static index through the authenticated BGE-M3 endpoint. `npm run test:ask` runs focused mock/backend and production-browser checks. `npm run ask-anees:worker:check` bundles the Worker locally without deployment. No model weights are downloaded.

## Checks

```powershell
$env:PORTFOLIO_SCENE_FIXTURE = "1"
$env:CAPTURE_VISUALS = "0"
npm run lint
npm run typecheck
npm run build
npm run start -- --hostname 127.0.0.1 --port 3100
```

In a second PowerShell terminal, run the full assertion-only suite:

```powershell
$env:PORTFOLIO_SCENE_FIXTURE = "1"
$env:CAPTURE_VISUALS = "0"
npm run test:e2e -- --reporter=list --trace=off --output=.phase3r-assertion-results
```

The historical Phase 1-5 browser suites target the retired Copper Atelier homepage. They were not migrated or run for the homepage promotion; focused verification is recorded in `docs/BUILD_LOG.md`.

Browser checks use installed Google Chrome and the production build on port 3100. The fixture flag must match at build, server startup and test invocation; otherwise the reference cases are absent or hydration can mismatch. The separately started server avoids an observed Windows owned-server teardown stall. Screenshots, video and traces stay disabled. Assertion output is disposable; preserve existing historical QA evidence. Rebuild without the fixture for the ordinary portfolio preview.

## Project map

- `app/`: route, layout, shared CSS, and design tokens.
- `components/portfolio/`: new portfolio components; content remains server-rendered around small interactive boundaries.
- `lib/portfolio-content.ts`: typed personal and project content.
- `lib/case-studies.ts`: source-reviewed stories; `app/work/[slug]/page.tsx` generates four routes.
- `lib/profile-content.ts`: profile, engineering evidence and date-optional chapters.
- `components/portfolio/concept-story.tsx`, `concept-story.module.css`: the cinematic homepage rendered at `/`, with automated hero particles, scene choreography and legacy `/#...` anchor aliases.
- `lib/particle-engine.ts`, `lib/particle-worker.ts`, `lib/hero-ambient.ts`: retained legacy renderer utilities imported by existing regression tests; no longer mounted on the homepage.
- `lib/scroll-scene-contract.ts`, `lib/scroll-scene-runtime.ts`: shared fit, readiness, refresh, progress and native hash coordination.
- `components/portfolio/about-work.module.css`: scoped About/Work styling, including text-relative stacked layouts.
- `scripts/dev.mjs`: development launcher that enforces port 3200 and reports conflicts.
- `public/projects/`: authentic screenshots from Anees's software repositories.
- `docs/DESIGN_SYSTEM.md`: approved design and measured contrast.
- `DESIGN.md` and `.impeccable/design.json`: extracted visual system and machine-readable design documentation.
- `docs/CONTENT_SOURCES.md`: factual sources and asset provenance.
- `docs/BUILD_LOG.md`: implementation and verification record.
- `docs/PROJECT_STATUS.md`: phase gates and limitations.
- `docs/PHASE1_REVIEW.md`: historical foundation report.
- `docs/PHASE2_REVIEW.md`: historical initial implementation review.
- `docs/PHASE2_DELIVERY.md`: historical Phase 2 report.
- `docs/PHASE3_DELIVERY.md`: current verification and coverage limits, with earlier delivery evidence retained as history.
- `docs/PHASE3_FINALIZATION.md`: historical four-experience finalization; not visual approval of the subsequent redesign.
- `docs/PERSONAL_CONTENT_NEEDED.md`: owner inputs/placement.
- `docs/THIRD_PARTY_NOTICES.md`: licensing research/non-reuse.
- `lib/character-assets.ts` and `public/images/character/README.md`: owner-supplied artwork contract.
- `AGENTS.md`: durable instructions for future development.

Current closeout and implementation results are recorded in `docs/BUILD_LOG.md`, `docs/PROJECT_STATUS.md` and `docs/PHASE3_DELIVERY.md`. The retained suites cover all nine widths, all five routes, doubled root text, native controls, hash/history navigation, reduced motion, touch emulation and no-JS content. Existing captures and review verdicts are historical, not approval of the new About/Work composition. Chrome emulation is not physical-device or screen-reader certification. No visual captures are generated for this assignment.

SportLynk is private/in development; its case explains approved product direction without invented stack, screens or backend completion. Other studies use genuine repositories/screenshots. Public photo/resume/LinkedIn and detailed dated history are not registered; clean optional fields are ready. Independent facial/typing/walking needs aligned artwork. No AI backend, copied reference code or publication.

Existing unused starter components/assets remain preserved. The initial versions of changed files are saved locally in the ignored `docs/workspace-snapshot/phase-1-start/` directory.
