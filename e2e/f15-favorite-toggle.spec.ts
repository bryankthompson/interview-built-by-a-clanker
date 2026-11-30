import { test, expect } from "@playwright/test";
import { signUp, favButton } from "./helpers";

test("F15: clicking the heart on an unfavorited persona favorites it, and a second click unfavorites", async ({ page }) => {
  await signUp(page);
  await page.goto("/personas/p-001");
  const heart = favButton(page).locator("svg");
  await expect(heart).toHaveAttribute("fill", "none");
  await favButton(page).click();
  await expect(heart).toHaveAttribute("fill", "currentColor");
  await favButton(page).click();
  await expect(heart).toHaveAttribute("fill", "none");
});
