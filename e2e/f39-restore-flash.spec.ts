import { test, expect } from "@playwright/test";
import { signUp } from "./helpers";

for (const [path, signedOutText] of [
  ["/cart", "Sign in to view your cart"],
  ["/favorites", "Sign in"],
  ["/checkout", "Sign in"],
] as const) {
  test(`F39: a signed-in reload of ${path} shows loading, not the sign-in prompt, while the session restores`, async ({ page }) => {
    await signUp(page);
    let release!: () => void;
    const held = new Promise<void>((r) => (release = r));
    await page.route("**/auth/me", async (route) => {
      await held;
      await route.continue();
    });
    await page.goto(path);
    await expect(page.locator("main .animate-pulse").first()).toBeVisible({ timeout: 3000 });
    expect(await page.locator("main").getByText(signedOutText).count()).toBe(0);
    release();
  });
}
