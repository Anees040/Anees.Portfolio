<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Copper Atelier: approved portfolio foundation

Read `PRODUCT.md`, `docs/DESIGN_SYSTEM.md`, `docs/PROJECT_STATUS.md`, and `docs/CONTENT_SOURCES.md` before changing this project. The user's master implementation prompt fixes the direction; do not propose a new brand or reuse old portfolio repositories.

### Phase boundary

- Phase 1 is complete. The owner explicitly authorized Phase 2 on 2026-11-12: character architecture, hero choreography, interactive workspace, advanced motion, navigation and project-preview polish.
- The owner explicitly authorized the complete Phase 3 immersive redesign on 2026-11-16. The current scope includes the particle portrait, deeper workshop, four evidence-based case studies, engineering workbook, Build Trail, Concurrency Lab and expanded profile. Stop after Phase 3 verification and report; later phases require explicit approval.
- Do not deploy, publish or build the AI service. Detailed case studies are now authorized, but every factual statement needs owner-approved context or source evidence. Character generation remains excluded; the private reference photograph must not be published.
- Never delete existing user files without permission. The initial files are preserved in the local, ignored `docs/workspace-snapshot/phase-1-start/` directory.
- Do not reintroduce the pre-existing starter components, old utility styling, or starter SVG assets into the portfolio. Unused local starter components remain ignored; the unreferenced public starter SVGs were removed during repository cleanup.

### Stack and structure

- Next.js App Router, TypeScript strict mode, Tailwind CSS 4, CSS variables, Motion for React, Lucide React, and `next/font`.
- Read installed Next.js documentation under `node_modules/next/dist/docs/` for the APIs being changed; do not assume an older Next version.
- New portfolio components live in `components/portfolio/`; content lives in `lib/portfolio-content.ts`.
- Keep content and layout server-rendered. Client boundaries belong to navigation state and motion wrappers. Pass server-rendered children into motion wrappers.
- `app/tokens.css` is the token authority; `app/portfolio.css` holds the shared styling. Tailwind's theme maps semantic roles to the same variables.
- Motion remains the default. Add no unnecessary dependencies or Lenis. Phase 3 authorizes the bounded Canvas 2D portrait particle engine, not unrelated particle decoration. GSAP or genuine Three.js/R3F requires a documented technical justification.
- Evaluate React Bits through the connected registry; install only if its performance, accessibility and visual behavior fit. Selected advanced effects are now authorized in Phase 2.

### Brand rules

- Preserve all eight exact primitives: Alabaster `#F4F0E8`, Graphite `#252421`, Copper `#A85D3F`, Antique Gold `#C29A55`, Dusty Clay `#D7B9A5`, Espresso `#302B27`, Linen `#E7E0D5`, Mushroom `#746D64`.
- Accessible derived variants are `#A2573A` for small copper text/button fill and `#716A61` for supporting text. Their measured contrast and lightness-only derivation are documented. Never change the approved primitives to hide a failing contrast pair.
- Use semantic color tokens in components. No new brand colors without a documented purpose. Real application screenshots may retain their product colors.
- Instrument Serif normal/italic for display; DM Sans for body and UI; IBM Plex Mono for actual technology metadata. Use optimized fonts and fluid `clamp()` sizes.
- Editorial whitespace, restrained accent, original MA monogram, precise flat geometric artwork. No neon, rainbow/blue/purple/green gradients, glow, particles, custom cursor, or random stock imagery.

### Content truth

- Public GitHub: `https://github.com/Anees040`. Consult FitPilot, sukoon, EduVerse only as relevant factual sources; never consult old portfolio repositories.
- SportLynk is private and in development. On 2026-12-25, the owner confirmed the technology stack in `knowledge/ask-anees/sportlynk.md` is accurate and approved for public use; treat it as owner-confirmed, not independently source-verified. No production launch, users, customers, downloads, metrics, or individual contribution details have been verified.
- Email: `muhammadanees0511@gmail.com`, explicitly approved for public use.
- Keep planned and built functionality distinct. Do not infer employment, certificates, degree completion, dates, impact metrics, or personal contribution details.
- The owner approved `public/assets/character/anees-character-primary.png` and `anees-character-sheet.png` during Phase 2 completion. Their optimized derivatives are registered in `lib/character-assets.ts`; preserve originals and keep the private reference photograph unpublished. Use the architectural fallback when a scene has no valid asset. Independent facial states require matching aligned assets.
- Ask Anees is currently a planned-feature note with direct email fallback. Future AI must use verified content and a server-side API; never expose secrets in browser code.

### Accessibility and motion

- Semantic landmarks and descending heading structure; one h1. Use links for navigation, native controls for actions, and visible keyboard focus.
- The mobile menu is a native disclosure, works without JavaScript, closes on Escape with focus restoration, and focuses anchor destinations when enhanced.
- No important content may rely on hover, animation, or client hydration to appear.
- Respect reduced motion in Motion and CSS, including preference changes during an animation. Gate hover motion to fine hover-capable pointers.
- Shared easing: `cubic-bezier(0.23, 1, 0.32, 1)`. Hero/media 600ms; hero stagger 80ms; press 150ms, release 100ms. Read these CSS tokens in Motion rather than defining another system.
- Prefer transform/opacity. Phase 2 allows bounded pointer depth and scroll-linked artwork; never distort a face. No unnecessary continuous loops, layout-triggering effects or magnetic controls. Stop transient motion when hidden; reduced-motion changes must settle it immediately.
- Verify 320, 375, 390, 414, 768, 1024, 1280, 1440, 1920px; doubled text size; keyboard navigation; no-JS; and reduced motion.

### Required checks

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run test:e2e` (production build first; uses local Chrome and port 3100)
- Inspect screenshots, not only automated assertions. Update the build log and project status with actual results and limits. Never claim an unperformed browser/device check.

### Phase 2 integration guidance

- Workspace notes use native nonmodal HTML popovers; preserve Escape, focus restoration, no-JS behavior and touch labels. Lamp state is a native checkbox, not a decorative-only toggle.
- Register owner-supplied aligned character frames in `lib/character-assets.ts`; use `public/images/character/README.md` for export guidance. No invented facial state or automatic rig.
- Current Phase 2 motion/component guidance is in `docs/DESIGN_SYSTEM.md`; root `DESIGN.md` and `.impeccable/design.json` preserve the Phase 1 extraction. Consult `docs/PHASE2_DELIVERY.md` and `docs/PHASE3_DELIVERY.md` before claiming browser or device coverage.
- The bounded `ProjectJourney` defaults to stacked server content. Desktop pinning requires sufficient physical and text-relative space. Preserve native page scrolling, project links, keyboard focus and live reduced-motion fallback; never intercept wheel/touch scrolling.
- CSS times may use `s` or `ms`; legacy unitless values mean milliseconds. Reveal cleanup must run after Motion's queued render. Cancel interrupted reveals without retaining their mid-animation styles.
- Current completion verification and asset/device limits are in `docs/PHASE2_DELIVERY.md`; earlier reviews remain historical.

### Phase 3 integration guidance

- Typed project narratives live in `lib/case-studies.ts`; the four `/work/[slug]` routes render server content. SportLynk's technology stack is owner-confirmed for public use, but its diagrams and feature completion remain conceptual unless separately evidenced.
- Profile and date-optional journey data live in `lib/profile-content.ts`. The public photograph and resume are registered; LinkedIn and other missing owner input belong in `docs/PERSONAL_CONTENT_NEEDED.md`, not visible filler.
- The original portrait engine lives in `lib/particle-engine.ts`, with optional worker rendering in `lib/particle-worker.ts` and the lifecycle adapter in `components/portfolio/image-atomizer.tsx`. Preserve static image, low-core, touch, reduced-motion, worker-failure and hidden/offscreen fallbacks.
- Native engineering/architecture disclosures and screenshot popovers work without JavaScript. The Concurrency Lab is a simplified local educational demonstration, not SportLynk's backend; its static reading alternative must remain.
- Next.js Cache Components disables `dynamicParams`. The narrow `proxy.ts` handles unknown case-study slugs before streaming so they return HTTP 404. Do not disable Cache Components just to replace this guard.
- Current Phase 3 verification and coverage limits belong in `docs/PHASE3_DELIVERY.md`. Preserve all 42 Phase 2 browser cases or their verified equivalent, plus Phase 3 regression coverage.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
