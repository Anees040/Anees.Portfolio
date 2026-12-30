import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";
import { journeySteps } from "../lib/profile-content";
import { expectJourneySteps, journeyPinSpacer, journeyScene, journeySection, journeyStepPositions, loadJourney, seekJourney } from "./journey-helpers";

test.use({ screenshot: "off", video: "off", trace: "off" });

test("four truthful steps render in order inside an animated journey scene", async ({ page }) => {
  await loadJourney(page);
  const section = journeySection(page);
  await expect(section.getByRole("heading", { level: 3 })).toContainText("From fundamentals to");
  await expectJourneySteps(page);
  for (const [index, step] of journeySteps.entries()) {
    await expect(section.locator("[data-journey-panel]").nth(index).locator("span").first()).toHaveText(step.number);
  }
  await expect(journeyScene(page)).toHaveAttribute("data-scene-mode", "pinned");
  await expect(journeyPinSpacer(page)).toHaveCount(1);
  const source = await readFile("components/portfolio/journey-thread.tsx", "utf8");
  expect(source).not.toMatch(/addEventListener\(["'](?:wheel|touchmove|touchstart)|preventDefault\(/);
  expect(await readFile("components/portfolio/engineering.tsx", "utf8")).toContain("<JourneyThread />");
});

test("desktop scrolling draws the route, advances the active milestone and reverses deterministically", async ({ page }) => {
  await loadJourney(page, 1440, 1000);
  const scene = journeyScene(page);
  await expect(scene).toHaveAttribute("data-scene-mode", "pinned");
  await expect(scene).toHaveAttribute("data-journey-layout", "staged");
  const read = () => scene.evaluate(element => {
    const root = element as HTMLElement;
    const route = root.querySelector<SVGPathElement>("[data-journey-route]")!;
    const dot = root.querySelector<SVGCircleElement>("[data-journey-dot]")!;
    return {
      progress: Number(root.dataset.journeyProgress),
      step: root.dataset.journeyStep,
      index: Number(root.dataset.journeyIndex),
      dashoffset: parseFloat(getComputedStyle(route).strokeDashoffset),
      dotX: Number(dot.getAttribute("cx")),
      current: Array.from(root.querySelectorAll<HTMLElement>("[data-journey-navigation] a")).findIndex(link => link.getAttribute("aria-current") === "step"),
      readout: root.querySelector("[data-journey-readout]")?.textContent,
      panels: Array.from(root.querySelectorAll<HTMLElement>("[data-journey-panel]")).map(panel => ({
        id: panel.dataset.journeyPanel, current: panel.dataset.journeyCurrent, visible: panel.dataset.journeyVisible,
        hidden: panel.getAttribute("aria-hidden"), inert: panel.inert, visibility: getComputedStyle(panel).visibility, opacity: Number(getComputedStyle(panel).opacity),
      })),
    };
  });
  await seekJourney(page, 0);
  const start = await read();
  expect(start.progress).toBeCloseTo(0, 2);
  expect(start.dashoffset).toBeCloseTo(1, 1);
  expect(start.step).toBe(journeySteps[0].id);
  expect(start.index).toBe(0);
  expect(start.current).toBe(0);
  expect(start.readout).toBe("01 / 04");
  expect(start.panels[0].current).toBe("true");
  expect(start.panels[0].hidden).toBeNull();
  expect(start.panels[0].visibility).toBe("visible");
  expect(start.panels[0].opacity).toBe(1);
  expect(start.panels.slice(1).every(panel => panel.current === "false" && panel.visible === "false" && panel.hidden === "true" && panel.inert && panel.visibility === "hidden")).toBe(true);

  const samples = [0.02, 0.3, 0.55, 0.8, 0.98];
  const states = [];
  for (const progress of samples) { await seekJourney(page, progress); states.push(await read()); }
  expect(states.map(state => state.step)).toEqual([journeySteps[0].id, journeySteps[1].id, journeySteps[2].id, journeySteps[3].id, journeySteps[3].id]);
  expect(states.map(state => state.index)).toEqual([0, 1, 2, 3, 3]);
  expect(states.map(state => state.current)).toEqual([0, 1, 2, 3, 3]);
  expect(states.map(state => state.readout)).toEqual(["01 / 04", "02 / 04", "03 / 04", "04 / 04", "04 / 04"]);
  expect(states[4].dashoffset).toBeCloseTo(0.02, 2);
  for (let index = 1; index < states.length; index++) {
    expect(states[index].dashoffset).toBeLessThan(states[index - 1].dashoffset);
    expect(states[index].dotX).toBeGreaterThan(states[index - 1].dotX);
  }
  for (const state of states) {
    const current = state.panels.filter(panel => panel.current === "true");
    expect(current).toHaveLength(1);
    expect(current[0].id).toBe(state.step);
    expect(current[0].hidden).toBeNull();
    expect(current[0].inert).toBe(false);
    expect(current[0].visibility).toBe("visible");
    expect(current[0].opacity).toBe(1);
  }

  await seekJourney(page, 0.3);
  const reverse = await read();
  expect(reverse.step).toBe(states[1].step);
  expect(reverse.index).toBe(states[1].index);
  expect(reverse.current).toBe(states[1].current);
  expect(reverse.dashoffset).toBeCloseTo(states[1].dashoffset, 2);
  expect(Math.abs(reverse.dotX - states[1].dotX)).toBeLessThan(0.5);
  await seekJourney(page, 0);
  const rewind = await read();
  expect(rewind.step).toBe(start.step);
  expect(rewind.dashoffset).toBeCloseTo(start.dashoffset, 2);

  await seekJourney(page, 1.2);
  expect(await journeySection(page).evaluate(element => getComputedStyle(element).position)).not.toBe("fixed");
});

test("direct #journey resolves without motion and keeps the surrounding engineering anchors real", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await loadJourney(page, 1440, 1000, "#journey");
  await expect(journeySection(page)).toBeFocused();
  await expect(journeySection(page)).toBeInViewport();
  expect(await journeySection(page).evaluate(element => element.getBoundingClientRect().top)).toBeGreaterThanOrEqual(-1);
  await expect(journeyScene(page)).toHaveAttribute("data-scene-mode", "static");
  await expect(journeyScene(page)).toHaveAttribute("data-journey-layout", "stacked");
  await expect(journeyPinSpacer(page)).toHaveCount(0);
  for (const id of ["engineering", "journey", "building", "playground", "quality", "more-projects"]) await expect(page.locator(`#${id}`)).toHaveCount(1);
});

test("milestone hashes and keyboard activation resolve to the matching scene progress", async ({ page }) => {
  await loadJourney(page, 1440, 1000, `#journey-${journeySteps[3].id}`);
  const scene = journeyScene(page);
  await expect(scene).toHaveAttribute("data-scene-mode", "pinned");
  await expect(page.locator(`#journey-${journeySteps[3].id}`)).toBeFocused();
  await expect(scene).toHaveAttribute("data-journey-step", journeySteps[3].id);
  await expect.poll(async () => Number(await scene.getAttribute("data-journey-progress"))).toBeCloseTo(journeyStepPositions[3], 2);
  await expect(page.locator(`#journey-${journeySteps[3].id}`)).toBeInViewport();

  const link = journeySection(page).locator("[data-journey-navigation] a").nth(1);
  await link.focus();
  await expect(link).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`#journey-${journeySteps[1].id}$`));
  await expect(page.locator(`#journey-${journeySteps[1].id}`)).toBeFocused();
  await expect(scene).toHaveAttribute("data-journey-step", journeySteps[1].id);
  await expect.poll(async () => Number(await scene.getAttribute("data-journey-progress"))).toBeCloseTo(journeyStepPositions[1], 2);
});

for (const width of [320, 375, 390, 414, 768, 1024, 1280, 1440, 1920]) {
  test(`journey remains readable without overflow at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await loadJourney(page, width, 1000);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await expectJourneySteps(page);
    await expect(journeyScene(page)).toHaveAttribute("data-scene-mode", "static");
    await expect(journeyScene(page)).toHaveAttribute("data-journey-layout", "stacked");
    await expect(journeyPinSpacer(page)).toHaveCount(0);
    for (const step of await journeySection(page).locator("[data-journey-panel]").all()) {
      await step.scrollIntoViewIfNeeded();
      await expect(step.getByRole("heading", { level: 4 })).toBeVisible();
      await expect(step.locator("p")).toBeVisible();
      const box = (await step.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(-1);
      expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
    }
  });
}

test("mobile follows the journey in normal flow and reverses with native scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#journey", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const scene = journeyScene(page);
  await expect(scene).toHaveAttribute("data-scene-mode", /^(scrolling|static)$/, { timeout: 10000 });
  await expect(scene).toHaveAttribute("data-journey-layout", "stacked");
  await expect(journeyPinSpacer(page)).toHaveCount(0);
  const read = () => scene.evaluate(element => {
    const root = element as HTMLElement;
    const route = root.querySelector<SVGPathElement>("[data-journey-route]")!;
    return { progress: Number(root.dataset.journeyProgress), step: root.dataset.journeyStep, index: Number(root.dataset.journeyIndex), dash: parseFloat(getComputedStyle(route).strokeDashoffset) };
  });
  const start = await read();
  expect(start.progress).toBeLessThan(0.1);
  expect(start.step).toBe(journeySteps[0].id);
  for (let step = 0; step < 3; step++) { await page.evaluate(() => scrollBy({ top: 150, behavior: "instant" })); await page.waitForTimeout(150); }
  const middle = await read();
  expect(middle.progress).toBeGreaterThan(start.progress + 0.25);
  expect(middle.dash).toBeLessThan(start.dash - 0.25);
  expect(middle.index).toBeGreaterThan(0);
  for (let step = 0; step < 3; step++) { await page.evaluate(() => scrollBy({ top: 150, behavior: "instant" })); await page.waitForTimeout(150); }
  const end = await read();
  expect(end.progress).toBeGreaterThan(middle.progress);
  expect(end.step).toBe(journeySteps[3].id);
  expect(end.index).toBe(3);
  expect(end.progress).toBeGreaterThan(0.85);
  await page.evaluate(() => scrollBy({ top: -600, behavior: "instant" }));
  await page.waitForTimeout(300);
  const back = await read();
  expect(back.progress).toBeLessThan(end.progress);
  expect(back.index).toBeLessThan(end.index);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test("doubled text keeps the journey readable and falls back to normal flow at 1440px", async ({ page }) => {
  await loadJourney(page, 1440, 1000);
  const scene = journeyScene(page);
  await expect(scene).toHaveAttribute("data-scene-mode", "pinned");
  await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
  await expect(scene).toHaveAttribute("data-journey-layout", "stacked", { timeout: 5000 });
  await expect(scene).toHaveAttribute("data-scene-mode", /^(scrolling|static)$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  const clipped = await journeySection(page).locator("h3, h4, p, li").evaluateAll(elements => elements.filter(element => element.checkVisibility()).filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.textContent));
  expect(clipped).toEqual([]);
  await expectJourneySteps(page);
  const panels = journeySection(page).locator("[data-journey-panel]");
  for (const panel of await panels.all()) {
    await expect(panel).toBeVisible();
    await expect(panel).not.toHaveAttribute("aria-hidden", "true");
    expect(await panel.evaluate(element => (element as HTMLElement).inert)).toBe(false);
  }
  const tops = await panels.evaluateAll(elements => elements.map(element => element.getBoundingClientRect().top));
  expect(tops.every((top, index) => !index || top > tops[index - 1])).toBe(true);
});

for (const width of [390, 1440]) {
  test(`doubled text keeps the journey readable at ${width}px under reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await loadJourney(page, width, 1000);
    await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const clipped = await journeySection(page).locator("h3, h4, p, li").evaluateAll(elements => elements.filter(element => element.checkVisibility()).filter(element => element.scrollWidth > element.clientWidth + 1).map(element => element.textContent));
    expect(clipped).toEqual([]);
    await expect(journeySection(page).locator("[data-journey-panel]")).toHaveCount(journeySteps.length);
  });
}

test("live motion, reduced-motion and forced-colour changes settle the journey immediately", async ({ page }) => {
  await loadJourney(page, 1440, 1000);
  const scene = journeyScene(page);
  await expect(scene).toHaveAttribute("data-scene-mode", "pinned");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(scene).toHaveAttribute("data-scene-mode", "static");
  await expect(scene).toHaveAttribute("data-journey-layout", "stacked");
  await expect(journeyPinSpacer(page)).toHaveCount(0);
  for (const panel of await journeySection(page).locator("[data-journey-panel]").all()) {
    await expect(panel).toBeVisible();
    await expect(panel).toHaveCSS("transform", "none");
    await expect(panel).toHaveCSS("opacity", "1");
  }
  await expect(journeySection(page).locator("[data-journey-route]")).toHaveCSS("stroke-dashoffset", "0px");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(scene).toHaveAttribute("data-scene-mode", "pinned");
  await expect(journeyPinSpacer(page)).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: "no-preference", forcedColors: "active" });
  await expect(scene).toHaveAttribute("data-scene-mode", "static");
  for (const panel of await journeySection(page).locator("[data-journey-panel]").all()) await expect(panel).toBeVisible();
});

test("touch-capable desktop keeps the journey in normal flow", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, hasTouch: true });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3100/#journey", { waitUntil: "networkidle" });
    await expectJourneySteps(page);
    await expect(journeyPinSpacer(page)).toHaveCount(0);
    await expect(journeyScene(page)).toHaveAttribute("data-journey-layout", "stacked");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  } finally { await context.close(); }
});

test("without JavaScript every journey step remains available", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3100/#journey", { waitUntil: "networkidle" });
    for (const step of journeySteps) await expect(page.locator(`[data-journey-panel="${step.id}"]`)).toContainText(step.title);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  } finally { await context.close(); }
});

for (const width of [390, 1440]) {
  test(`journey names, structure and contrast remain accessible at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await loadJourney(page, width, 1000);
    const scan = await new AxeBuilder({ page }).include("#journey").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(scan.violations.map(violation => ({ id: violation.id, targets: violation.nodes.map(node => node.target) }))).toEqual([]);
  });
}

test("the journey registers one shared scroll scene and trigger", async ({ page }) => {
  await loadJourney(page, 1440, 1000);
  const runtime = page.locator('.scroll-scene-provider[data-scroll-runtime="ready"]');
  await expect(runtime).toHaveAttribute("data-scroll-scenes", process.env.PORTFOLIO_SCENE_FIXTURE === "1" ? "3" : "2");
  await expect(runtime).toHaveAttribute("data-scroll-triggers", process.env.PORTFOLIO_SCENE_FIXTURE === "1" ? "3" : "2");
  await expect(page.locator('[data-scroll-scene="selected-work"]')).toHaveAttribute("data-scene-mode", "pinned");
  await expect(page.locator('[data-scroll-scene="follow-the-thread"]')).toHaveAttribute("data-scene-mode", "pinned");
  await expect(journeySection(page)).toHaveCount(1);
});
