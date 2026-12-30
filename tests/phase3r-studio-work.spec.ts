import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { flagshipProjects } from "../lib/flagship-projects";
import { profile } from "../lib/portfolio-content";
import { profileContent } from "../lib/profile-content";
import { chooseWork, expectStackedWork, loadWork, seekWork, workIds, workProgress, workScene } from "./work-helpers";

test.use({ screenshot: "off", video: "off", trace: "off" });

test("About follows the hero with a concise first-person introduction and verified facts", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await loadWork(page);
  const about = page.locator("#about");
  await expect(about.getByRole("heading", { level: 2 })).toContainText("A developer who cares");
  await expect(about).toContainText(profileContent.introduction);
  await expect(about).toContainText(profileContent.philosophy);
  await expect(about).toContainText(profileContent.practice);
  await expect(about.locator("dl > div")).toHaveCount(4);
  await expect(about).toContainText(profileContent.education.description);
  await expect(about).toContainText(profileContent.education.institution);
  await expect(about).toContainText(profileContent.education.dates!);
  await expect(about).toContainText(profileContent.building);
  await expect(about).toContainText("CodeAlpha Flutter App Development Internship");
  await expect(about).toContainText("Open to Flutter, backend and QA automation opportunities.");
  await expect(about.getByRole("radio")).toHaveCount(0);
  await expect(about.locator("input, select, fieldset")).toHaveCount(0);
  await expect(about.locator("img, [data-about-working], [data-about-image]")).toHaveCount(0);
  await expect(about.locator('a[href$=".pdf"], a[href*="linkedin.com"]')).toHaveCount(0);
  expect(await about.evaluate(element => element.closest("[data-scroll-scene]") === null)).toBe(true);
  expect(await page.locator('main [id="home"], main [id="about"], main [id="work"], main [id="engineering"], main [id="evidence"], #contact').evaluateAll(elements => elements.map(element => element.id))).toEqual(["home", "about", "work", "engineering", "evidence", "contact"]);
  await expect(page.locator("#education")).toHaveCount(1);
  await expect(page.locator("#evidence #education")).toContainText("COMSATS University Islamabad");
  await expect(page.locator("[data-work-inspector], .digital-atelier, .journey-track")).toHaveCount(0);
  await expect(page.locator("[data-work-panel]")).toHaveCount(4);
});

test("About starts complete and stays static across live motion preference changes", async ({ page }) => {
  await loadWork(page);
  const targets = page.locator("#about [data-about-copy], #about [data-about-facts]");
  await expect(targets).toHaveCount(2);
  for (const target of await targets.all()) {
    await expect(target).toHaveCSS("opacity", "1");
    await expect(target).toHaveCSS("transform", "none");
    expect(await target.evaluate(element => element.getAnimations({ subtree: true }).length)).toBe(0);
  }
  await page.locator("#about").scrollIntoViewIfNeeded();
  for (const target of await targets.all()) await expect(target).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const target of await targets.all()) { await expect(target).toHaveCSS("transform", "none"); await expect(target).toHaveCSS("opacity", "1"); }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const target of await targets.all()) await expect(target).toHaveCSS("transform", "none");
  expect(await page.locator("#about").evaluate(element => element.closest(".pin-spacer") === null)).toBe(true);
});

test("an unavailable Hero photograph retains About text, facts and Contact actions", async ({ page }) => {
  await page.route("**/assets/profile/photo.png", route => route.abort());
  await loadWork(page);
  await page.locator("#about").scrollIntoViewIfNeeded();
  await expect(page.locator("#home .character-fallback")).toBeVisible();
  await expect(page.locator("#about img")).toHaveCount(0);
  await expect(page.locator("#about [data-about-copy]")).toBeVisible();
  await expect(page.locator("#about [data-about-facts]")).toBeVisible();
  await expect(page.locator("#about dl > div")).toHaveCount(4);
  await expect(page.locator("#about")).toContainText(profileContent.introduction);
  await expect(page.locator("#contact").getByRole("link", { name: "Write to Anees" })).toHaveAttribute("href", `mailto:${profile.email}`);
});

for (const project of flagshipProjects) {
  test(`${project.name} scene keeps its role, status, highlights and one case-study destination`, async ({ page }) => {
    await loadWork(page);
    await chooseWork(page, project.slug);
    const panel = page.locator(`#${project.slug}`);
    await expect(panel.getByRole("heading", { level: 3 })).toHaveText(project.name);
    await expect(panel).toContainText(project.kind);
    await expect(panel).toContainText(project.ownership);
    await expect(panel).toContainText(project.description);
    await expect(panel).toContainText(project.status);
    await expect(panel).toContainText(project.statusDetail);
    for (const technology of project.technologies) await expect(panel.locator('[aria-label="Technologies"]')).toContainText(technology);
    for (const highlight of project.highlights) await expect(panel.locator('[aria-label$="engineering highlights"]')).toContainText(highlight);
    await expect(panel.locator("[data-work-case-link]")).toHaveAttribute("href", `/work/${project.slug}`);
    await expect(panel.locator("a[href]")).toHaveCount(1);
    if (project.slug === "sportlynk") {
      const images = panel.locator("[data-work-screens] img");
      await expect(images).toHaveCount(3);
      for (const image of await images.all()) {
        await expect.poll(() => image.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
        await expect(image).toHaveCSS("object-fit", "contain");
      }
      await expect(panel).toContainText("Genuine SportLynk screens");
      await expect(panel).toContainText("Private repository");
    } else {
      const images = panel.locator("[data-work-screens] img");
      await expect(images).toHaveCount(3);
      for (const image of await images.all()) {
        await expect.poll(() => image.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
        await expect(image).toHaveCSS("filter", "none");
        expect(await image.evaluate((image: HTMLImageElement) => {
          const natural = Number(image.getAttribute("width")) / Number(image.getAttribute("height"));
          const bounds = image.getBoundingClientRect();
          const active = image.closest("[data-screen-slot='active']") !== null;
          return Math.abs((active ? bounds.width / bounds.height : image.offsetWidth / image.offsetHeight) - natural);
        })).toBeLessThan(0.01);
      }
      await expect(panel.locator("[data-work-screens]")).toContainText(`Genuine ${project.name} application screens.`);
    }
  });
}

test("one measured finite pin has four reading holds, distinct planes and deterministic forward/reverse states", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await loadWork(page);
  await expect(workScene(page)).toHaveAttribute("data-scene-mode", "pinned");
  const distance = await workScene(page).evaluate(element => {
    const scene = element as HTMLElement;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const header = document.querySelector<HTMLElement>(".site-header")!.offsetHeight;
    return (Number(scene.dataset.sceneEnd) - Number(scene.dataset.sceneStart)) / (innerHeight - header - rem * 2);
  });
  expect(distance).toBeGreaterThan(2);
  expect(distance).toBeLessThanOrEqual(2.7 + 0.001);
  const planes = await page.locator("[data-work-plane]").evaluateAll(elements => elements.map(element => getComputedStyle(element).backgroundColor));
  expect(new Set(planes).size).toBe(4);
  for (let index = 0; index < workIds.length; index++) {
    await seekWork(page, workProgress[index]);
    await expect(workScene(page)).toHaveAttribute("data-work-project", workIds[index]);
    await expect(page.locator("[data-work-panel][aria-hidden='true']")).toHaveCount(3);
    await expect(page.locator(`#${workIds[index]} [data-work-case-link]`)).toBeInViewport({ ratio: 1 });
    await expect(page.locator(`[data-work-project-navigation] a[href="#${workIds[index]}"]`)).toHaveAttribute("aria-current", "location");
  }
  const transforms = () => page.locator("[data-work-plane], [data-work-screens], [data-work-title]").evaluateAll(elements => elements.map(element => `${getComputedStyle(element).transform}|${getComputedStyle(element).opacity}`));
  await seekWork(page, 0.2);
  const transition = await transforms();
  const ratio = await page.locator("#fitpilot").evaluate(element => {
    const plane = element.querySelector<HTMLElement>("[data-work-plane]")!, screens = element.querySelector<HTMLElement>("[data-work-screens]")!;
    return (new DOMMatrix(getComputedStyle(screens).transform).m42 / screens.offsetHeight) / (new DOMMatrix(getComputedStyle(plane).transform).m42 / plane.offsetHeight);
  });
  expect(ratio).toBeCloseTo(0.7, 2);
  await seekWork(page, 0.92); await seekWork(page, 0.2);
  expect(await transforms()).toEqual(transition);
  await seekWork(page, 0.36); await seekWork(page, 0.08);
  await expect(workScene(page)).toHaveAttribute("data-work-project", "sportlynk");
  await seekWork(page, 1.2);
  await expect(page.locator("[data-work-stage]")).not.toHaveCSS("position", "fixed");
  await expect(page.locator("#more-projects-heading")).toBeInViewport();
  await page.locator("#engineering-heading").scrollIntoViewIfNeeded();
  await expect(page.locator("#engineering-heading")).toBeInViewport();
  expect(errors).toEqual([]);
});

test("project text and authentic screen labels keep contrast across all three scene transitions", async ({ page }) => {
  await loadWork(page);
  for (const progress of [0.23, 0.51, 0.79]) {
    await seekWork(page, progress);
    const scan = await new AxeBuilder({ page }).include("#work").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(scan.violations.map(violation => ({ id: violation.id, targets: violation.nodes.map(node => node.target) }))).toEqual([]);
    await expect(page.locator("[data-work-panel][data-work-current='true'] [data-work-screens]")).toHaveCSS("opacity", "1");
  }
});

for (const slug of workIds) {
  test(`direct #${slug} resolves and focuses the real project in the shared scene`, async ({ page }) => {
    await loadWork(page, 1440, 900, `#${slug}`);
    await expect(page.locator(`#${slug}`)).toBeFocused();
    await expect(workScene(page)).toHaveAttribute("data-work-project", slug);
    await expect(page.locator(`#${slug} [data-work-case-link]`)).toBeInViewport({ ratio: 1 });
    await page.reload();
    await expect(page.locator(`#${slug}`)).toBeFocused();
    await expect(workScene(page)).toHaveAttribute("data-work-project", slug);
  });
}

for (const slug of ["work", "workspace"]) {
  test(`legacy #${slug} remains a real usable public destination`, async ({ page }) => {
    await loadWork(page, 1440, 900, `#${slug}`);
    await expect(page.locator(`#${slug}`)).toBeFocused();
    await expect(page.locator(`[data-work-project-navigation] a`).first()).toBeInViewport();
  });
}

test("native project links and browser back/forward restore chapter, progress and focus", async ({ page }) => {
  await loadWork(page);
  await chooseWork(page, "fitpilot");
  await chooseWork(page, "eduverse");
  await page.goBack();
  await expect(page).toHaveURL(/#fitpilot$/);
  await expect(page.locator("#fitpilot")).toBeFocused();
  await expect(workScene(page)).toHaveAttribute("data-work-project", "fitpilot");
  await page.goForward();
  await expect(page).toHaveURL(/#eduverse$/);
  await expect(page.locator("#eduverse")).toBeFocused();
  await expect(workScene(page)).toHaveAttribute("data-work-project", "eduverse");
});

for (const viewport of [{ width: 1024, height: 600, mode: "static" }, { width: 1280, height: 720, mode: "static" }, { width: 1440, height: 900, mode: "pinned" }]) {
  test(`complete scene fit at ${viewport.width}x${viewport.height} selects ${viewport.mode}`, async ({ page }) => {
    await loadWork(page, viewport.width, viewport.height);
    await expect(workScene(page)).toHaveAttribute("data-scene-mode", viewport.mode);
    if (viewport.mode === "static") await expectStackedWork(page);
    for (const slug of workIds) {
      await chooseWork(page, slug);
      await expect(page.locator(`#${slug} h3`)).toBeInViewport();
      if (viewport.mode === "static") await page.locator(`#${slug} [data-work-case-link]`).evaluate(element => element.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" }));
      await expect(page.locator(`#${slug} [data-work-case-link]`)).toBeInViewport({ ratio: 1 });
    }
  });
}

for (const width of [320, 390, 768]) {
  test(`stacked mobile work at ${width}px has four complete chapters and native scrolling`, async ({ page }) => {
    await loadWork(page, width, 844);
    await expectStackedWork(page);
    for (const slug of workIds) await chooseWork(page, slug);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && scrollX === 0)).toBe(true);
    const before = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 250);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before + 100);
  });
}

test("touch-capable desktop never pins or hides project chapters", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, hasTouch: true });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle" });
  await expectStackedWork(page);
  await page.locator("#about").scrollIntoViewIfNeeded();
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  for (const target of await page.locator("#about [data-about-copy], #about [data-about-facts]").all()) {
    await expect(target).toHaveCSS("transform", "none");
    expect(await target.evaluate(element => element.getAnimations().length)).toBe(0);
  }
  const panels = page.locator("[data-work-panel]");
  await expect(panels).toHaveCount(4);
  expect(await panels.evaluateAll(elements => elements.every(element => element.checkVisibility()))).toBe(true);
  for (const project of flagshipProjects) await expect(page.locator(`#${project.slug} [data-work-case-link]`)).toBeAttached();
  await context.close();
});

test("live reduced motion retains the selected real chapter, reading position and full static content", async ({ page }) => {
  await loadWork(page);
  await chooseWork(page, "sukoon");
  const before = await page.locator("#sukoon").evaluate(element => element.getBoundingClientRect().top);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expectStackedWork(page);
  await expect(page.locator("#sukoon")).toBeFocused();
  await expect.poll(() => page.locator("#sukoon").evaluate((element, baseline) => Math.abs(element.getBoundingClientRect().top - baseline), before)).toBeLessThan(3);
  for (const target of await page.locator("[data-work-plane], [data-work-screens], [data-work-title]").all()) await expect(target).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(workScene(page)).toHaveAttribute("data-scene-mode", "pinned");
  await chooseWork(page, "sukoon");
  await expect(page.locator("[data-scroll-scene='selected-work']")).toHaveCount(1);
});

for (const width of [320, 1440]) {
  test(`doubled root text at ${width}px keeps biography and all project content unclipped`, async ({ page }) => {
    await loadWork(page, width, 1000);
    await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
    await expectStackedWork(page);
    const description = page.locator("#fitpilot [data-work-copy] p").filter({ hasText: flagshipProjects[1].description });
    expect(await description.evaluate(element => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThan(28);
    const clipped = await page.locator("#about h2, #about p, #about dd, #work h2, #work h3, #work h4, #work p, #work li, #work a").evaluateAll(elements => elements.filter(element => element.checkVisibility() && element.scrollWidth > element.clientWidth + 1).map(element => element.textContent));
    expect(clipped).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test("no-JS About and all project anchors, scenes and case links remain usable", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3100/");
  await expect(page.locator("#about")).toContainText(profileContent.education.institution);
  await expect(page.locator("[data-work-panel]")).toHaveCount(4);
  for (const slug of workIds) {
    await page.locator(`[data-work-project-navigation] a[href="#${slug}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${slug}$`));
    await expect(page.locator(`#${slug} h3`)).toBeInViewport();
    await expect(page.locator(`#${slug} [data-work-case-link]`)).toHaveAttribute("href", `/work/${slug}`);
  }
  await page.locator("#fitpilot [data-work-case-link]").click();
  await expect(page).toHaveURL(/\/work\/fitpilot$/);
  await context.close();
});

test("keyboard navigation and tab order never focus hidden content", async ({ page }) => {
  await loadWork(page);
  const nav = page.locator("[data-work-project-navigation]");
  await nav.locator("a").first().focus();
  for (let index = 0; index < 3; index++) await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "EduVerse", exact: true })).toBeFocused();
  await page.keyboard.press("Enter"); await expect(page.locator("#eduverse")).toBeFocused();
  await expect(page.locator("#work").getByRole("radio")).toHaveCount(0);
  for (let index = 0; index < 6; index++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => document.activeElement?.closest('[aria-hidden="true"], [inert]') === null)).toBe(true);
    expect(await page.evaluate(() => document.activeElement?.checkVisibility())).toBe(true);
  }
});

test("scene registration and its scoped measurement observer clean up on route exit and remount once", async ({ page }) => {
  await page.addInitScript(() => {
    const target = window as Window & { workObservers?: { active: number; created: number } };
    target.workObservers = { active: 0, created: 0 };
    const OriginalObserver = ResizeObserver;
    window.ResizeObserver = class extends OriginalObserver {
      ownsWork = false;
      observe(element: Element, options?: ResizeObserverOptions) {
        if (element.hasAttribute("data-work-content") && !this.ownsWork) { this.ownsWork = true; target.workObservers!.active++; target.workObservers!.created++; }
        super.observe(element, options);
      }
      disconnect() { if (this.ownsWork) { target.workObservers!.active--; this.ownsWork = false; } super.disconnect(); }
    };
  });
  await loadWork(page);
  const scenes = process.env.PORTFOLIO_SCENE_FIXTURE === "1" ? "3" : "2";
  const homeRuntime = page.locator(".scroll-scene-provider").filter({ has: workScene(page) });
  await expect(homeRuntime).toHaveAttribute("data-scroll-scenes", scenes);
  expect(await page.evaluate(() => (window as Window & { workObservers?: { active: number } }).workObservers!.active)).toBe(1);
  const refreshes = await homeRuntime.getAttribute("data-scroll-refreshes");
  for (const progress of [0.08, 0.36, 0.64, 0.92, 0.36]) await seekWork(page, progress);
  expect(await homeRuntime.getAttribute("data-scroll-refreshes")).toBe(refreshes);
  await chooseWork(page, "fitpilot");
  await page.locator("#fitpilot [data-work-case-link]").click();
  await expect(page).toHaveURL(/\/work\/fitpilot$/);
  await expect(workScene(page)).toBeHidden();
  await expect(workScene(page)).toHaveAttribute("data-scene-mode", "static");
  await expect(homeRuntime).not.toHaveAttribute("data-scroll-runtime", "ready");
  await expect(homeRuntime.locator(".pin-spacer")).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => (window as Window & { workObservers?: { active: number } }).workObservers!.active)).toBe(0);
  await page.goBack(); await expect(workScene(page)).toHaveAttribute("data-scene-mode", "pinned");
  await expect(homeRuntime).toHaveAttribute("data-scroll-scenes", scenes);
  await expect(page.locator('.scroll-scene-provider[data-scroll-runtime="ready"]')).toHaveCount(1);
  expect(await page.evaluate(() => (window as Window & { workObservers?: { active: number } }).workObservers!.active)).toBe(1);
  await expect(page.locator("[data-scroll-scene='selected-work']")).toHaveCount(1);
});

test("a failed project image leaves all four complete static chapters and useful links", async ({ page }) => {
  await page.route("**/_next/image?**", route => route.request().url().includes("fitpilot-plan") ? route.abort() : route.continue());
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(workScene(page)).toHaveAttribute("data-scene-mode", "failed", { timeout: 10000 });
  await expect(workScene(page)).toHaveAttribute("data-work-layout", "stacked");
  expect(await page.locator("[data-work-panel]").evaluateAll(elements => elements.every(element => !element.hasAttribute("aria-hidden") && !element.querySelector("[inert]")))).toBe(true);
  for (const slug of workIds) await expect(page.locator(`#${slug} [data-work-case-link]`)).toHaveAttribute("href", `/work/${slug}`);
});

for (const width of [390, 1440]) {
  test(`About and the flagship scenes retain accessible names, focus and contrast at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await loadWork(page, width, 1000);
    const scan = await new AxeBuilder({ page }).include("#about").include("#work").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(scan.violations.map(violation => ({ id: violation.id, targets: violation.nodes.map(node => node.target) }))).toEqual([]);
  });
}
