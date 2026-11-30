import { test, expect } from "@playwright/test";
import { cards } from "./helpers";

test("F14: choosing a tier filter refetches the persona list", async ({ page }) => {
  await page.goto("/");
  await expect(cards(page).first()).toBeVisible();
  const all = await cards(page).count();
  await page.getByRole("button", { name: "Enterprise", exact: true }).click();
  await expect(page).toHaveURL(/tier=Enterprise/);
  await expect(cards(page)).not.toHaveCount(all);
  for (const text of await cards(page).allInnerTexts()) expect(text).toContain("Enterprise");
});
