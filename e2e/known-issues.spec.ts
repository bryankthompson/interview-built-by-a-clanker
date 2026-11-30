// Known low-impact issues (parked lows). Each asserts the CORRECT behavior and is
// marked test.fail() while the bug stands; remove the marker once it is fixed.
import { test, expect } from "@playwright/test";
import { signUp, uniqueTag } from "./helpers";

test("F19: the cart minus button is disabled at quantity 1", async ({ page }) => {
  test.fail();
  await signUp(page);
  await page.goto("/personas/p-001");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await page.locator('nav a[href="/cart"]').click();
  await expect(page.getByRole("button", { name: "-" })).toBeDisabled({ timeout: 3000 });
});

test("F38/F42: a browser-valid but server-rejected email shows a readable error", async ({ page }) => {
  test.fail();
  await page.goto("/register");
  await page.fill("#username", `u${uniqueTag()}`);
  await page.fill("#email", "a@b");
  await page.fill("#password", "secret123");
  await page.click('button[type="submit"]');
  const error = page.locator("p.text-red-600");
  await expect(error).toBeVisible();
  await expect(error).not.toHaveText("[object Object]", { timeout: 3000 });
});

test("F16: a signed-out persona page does not request /favorites", async ({ page }) => {
  test.fail();
  const favoriteCalls: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes(":3001/favorites") && r.method() === "GET") favoriteCalls.push(r.url());
  });
  await page.goto("/personas/p-001");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForLoadState("networkidle");
  expect(favoriteCalls).toEqual([]);
});
