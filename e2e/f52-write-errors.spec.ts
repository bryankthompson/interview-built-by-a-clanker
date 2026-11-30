import { test, expect, type Page } from "@playwright/test";
import { signUp, favButton } from "./helpers";

const fail = (page: Page, method: string, path: RegExp) =>
  page.route(
    (url) => url.port === "3001" && path.test(url.pathname),
    (route) =>
      route.request().method() === method
        ? route.fulfill({ status: 500, contentType: "application/json", body: '{"error":"Server said no"}' })
        : route.fallback(),
  );

test("F52: a failed Add to Cart on the persona page shows an error", async ({ page }) => {
  await signUp(page);
  await fail(page, "POST", /^\/cart$/);
  await page.goto("/personas/p-001");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await expect(page.getByRole("alert")).toHaveText("Server said no");
});

test("F52: a failed quantity change in the cart shows an error", async ({ page }) => {
  await signUp(page);
  await page.goto("/personas/p-001");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await expect(page.locator('nav a[href="/cart"] span')).toHaveText("1");
  await fail(page, "PUT", /^\/cart\/.+/);
  await page.locator('nav a[href="/cart"]').click();
  await page.getByRole("button", { name: "+" }).click();
  await expect(page.getByRole("alert")).toHaveText("Server said no");
});

test("F52: a failed remove on the favorites page shows an error", async ({ page }) => {
  await signUp(page);
  await page.goto("/personas/p-001");
  const saved = page.waitForResponse((r) => r.url().endsWith("/favorites") && r.request().method() === "POST");
  await favButton(page).click();
  expect((await saved).ok()).toBe(true);
  await fail(page, "DELETE", /^\/favorites\/.+/);
  await page.goto("/favorites");
  await page.getByTitle("Remove from favorites").click();
  await expect(page.getByRole("alert")).toHaveText("Server said no");
});
