import { randomUUID } from "node:crypto";
import { expect, type Page } from "@playwright/test";

// Unique across parallel workers (each worker loads this module fresh).
export const uniqueTag = () => randomUUID().replace(/-/g, "").slice(0, 12);

export async function signUp(page: Page) {
  const tag = uniqueTag();
  await page.goto("/register");
  await page.fill("#username", `e2e${tag}`);
  await page.fill("#email", `e2e${tag}@test.dev`);
  await page.fill("#password", "secret123");
  await page.click('button[type="submit"]');
  await expect(page.getByText("Sign out")).toBeVisible();
}

export const cards = (page: Page) => page.locator('main a[href^="/personas/"]');
export const cartBadge = (page: Page) => page.locator('nav a[href="/cart"] span');
export const favButton = (page: Page) => page.locator("button:has(svg.w-6)");

// Card texts once the grid has settled on a narrowed, non-empty result.
// Loading skeletons are not cards, so a count of 0 means "still loading", not "filtered".
export async function filteredCardTexts(page: Page, total: number) {
  await expect(async () => {
    const n = await cards(page).count();
    expect(n).toBeGreaterThan(0);
    expect(n).toBeLessThan(total);
  }).toPass({ timeout: 5000 });
  return cards(page).allInnerTexts();
}
