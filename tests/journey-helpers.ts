import { expect, type Page } from "@playwright/test";
import { journeySteps } from "../lib/profile-content";

export const journeyIds = journeySteps.map(step => step.id);
export const journeySection = (page: Page) => page.locator("#journey");
export const journeyScene = (page: Page) => page.locator('[data-scroll-scene="follow-the-thread"]');
export const journeyStepPositions = [0.10, 0.34, 0.60, 0.86] as const;
export const journeyPinSpacer = (page: Page) => page.locator(".pin-spacer").filter({ has: journeySection(page) });

export async function loadJourney(page: Page, width = 1440, height = 1000, hash = "") {
  await page.addInitScript(() => { Object.defineProperty(navigator, "maxTouchPoints", { value: 0 }); });
  await page.setViewportSize({ width, height });
  await page.goto(`/${hash}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await expect(journeyScene(page)).toHaveAttribute("data-scene-mode", /^(pinned|scrolling|static)$/, { timeout: 10000 });
}

export async function seekJourney(page: Page, progress: number) {
  await expect(journeyScene(page)).toHaveAttribute("data-scene-mode", "pinned");
  await journeyScene(page).evaluate((element, value) => {
    const scene = element as HTMLElement;
    const start = Number(scene.dataset.sceneStart), end = Number(scene.dataset.sceneEnd);
    scrollTo({ top: start + (end - start) * value, behavior: "instant" });
  }, progress);
  if (progress >= 0 && progress <= 1) {
    await expect.poll(async () => Number(await journeyScene(page).getAttribute("data-journey-progress"))).toBeCloseTo(progress, 2);
  }
}

export async function expectJourneySteps(page: Page) {
  const steps = journeySection(page).locator("[data-journey-panel]");
  await expect(steps).toHaveCount(journeySteps.length);
  for (const [index, step] of journeySteps.entries()) {
    const item = steps.nth(index);
    await expect(item).toHaveAttribute("data-journey-panel", step.id);
    await expect(item.locator("h4")).toHaveText(step.title);
    await expect(item).toContainText(step.body);
  }
}
