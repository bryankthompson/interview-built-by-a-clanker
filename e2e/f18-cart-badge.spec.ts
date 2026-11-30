import { test, expect } from "@playwright/test";
import { signUp, cartBadge } from "./helpers";

test("F18: the nav cart badge updates after Add to Cart", async ({ page }) => {
  await signUp(page);
  await page.goto("/personas/p-001");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await expect(cartBadge(page)).toHaveText("1");
});
