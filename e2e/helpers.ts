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
