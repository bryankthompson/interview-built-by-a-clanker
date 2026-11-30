import { test, expect } from "@playwright/test";
import { signUp, cartBadge, uniqueTag } from "./helpers";

test("F47: a user who signs in after another sees only their own cart", async ({ page }) => {
  await signUp(page);
  await page.goto("/personas/p-001");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await expect(cartBadge(page)).toHaveText("1");

  // Sign out and sign up as B without a reload, so the query cache survives
  await page.getByText("Sign out").click();
  await page.locator('nav a[href="/register"]').click();
  const tag = uniqueTag();
  await page.fill("#username", `b${tag}`);
  await page.fill("#email", `b${tag}@test.dev`);
  await page.fill("#password", "secret123");
  await page.click('button[type="submit"]');
  await expect(page.getByText("Sign out")).toBeVisible();

  await expect(cartBadge(page)).toHaveCount(0);
  await page.locator('nav a[href="/cart"]').click();
  await expect(page.getByText("Your cart is empty")).toBeVisible();
});
