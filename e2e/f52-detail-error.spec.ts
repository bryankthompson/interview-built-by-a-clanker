import { test, expect } from "@playwright/test";

test("F52: a server error on the persona page is not reported as 'not found'", async ({ page }) => {
  await page.route(
    (url) => url.port === "3001" && url.pathname === "/personas/p-001",
    (route) => route.fulfill({ status: 500, contentType: "application/json", body: '{"error":"boom"}' }),
  );
  await page.goto("/personas/p-001");
  await expect(page.getByText("Couldn't load this persona")).toBeVisible({ timeout: 8000 });
  await expect(page.getByText("Persona not found")).toHaveCount(0);
});

test("F52: an unknown persona id still says 'not found'", async ({ page }) => {
  await page.goto("/personas/p-does-not-exist");
  await expect(page.getByText("Persona not found")).toBeVisible({ timeout: 8000 });
});
