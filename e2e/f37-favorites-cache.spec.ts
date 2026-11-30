import { test, expect } from "@playwright/test";
import { signUp, favButton } from "./helpers";

test("F37: moving between detail and favorites in-app keeps both pages working", async ({ page }) => {
  await signUp(page);
  await page.goto("/personas/p-001");
  await favButton(page).click();
  await expect(favButton(page).locator("svg")).toHaveAttribute("fill", "currentColor");

  // In-app navigation keeps the React Query cache between pages
  await page.locator('nav a[href="/favorites"]').click();
  await expect(page.getByTitle("Remove from favorites")).toHaveCount(1);

  await page.locator('main a[href="/personas/p-001"]').first().click();
  await expect(page).toHaveURL(/\/personas\/p-001/);
  await expect(favButton(page).locator("svg")).toHaveAttribute("fill", "currentColor");
});
