import { test, expect } from "@playwright/test";
import { cards, cartBadge, favButton, uniqueTag, filteredCardTexts } from "./helpers";

test("main flow: sign up, browse, filter, cart, favorites, checkout, logout, login", async ({ page }) => {
  const tag = uniqueTag();
  const user = { username: `walk${tag}`, email: `walk${tag}@test.dev`, password: "secret123" };

  // Sign up
  await page.goto("/register");
  await page.fill("#username", user.username);
  await page.fill("#email", user.email);
  await page.fill("#password", user.password);
  await page.click('button[type="submit"]');
  await expect(page.getByText("Sign out")).toBeVisible();

  // Browse: 15 personas, prices in dollars
  await page.goto("/");
  await expect(cards(page)).toHaveCount(15);
  await expect(cards(page).first()).toContainText(/\$\d{2}\.\d{2}\/mo/);

  // Filter by tier
  await page.getByRole("button", { name: "Enterprise", exact: true }).click();
  for (const text of await filteredCardTexts(page, 15)) expect(text).toContain("Enterprise");

  // Detail: add to cart twice, badge follows
  await page.goto("/personas/p-001");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await expect(cartBadge(page)).toHaveText("1");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await expect(cartBadge(page)).toHaveText("2");

  // Favorite, see it on /favorites, remove it there (DELETE through CORS)
  await favButton(page).click();
  await expect(favButton(page).locator("svg")).toHaveAttribute("fill", "currentColor");
  await page.goto("/favorites");
  const remove = page.getByTitle("Remove from favorites");
  await expect(remove).toHaveCount(1);
  await remove.click();
  await expect(remove).toHaveCount(0);

  // Cart: increase quantity, then remove the item (DELETE)
  await page.goto("/cart");
  await page.getByRole("button", { name: "+" }).click();
  await expect(cartBadge(page)).toHaveText("3");
  await page.getByRole("button", { name: "Remove" }).click();
  await expect(page.getByText("Your cart is empty")).toBeVisible();
  await expect(cartBadge(page)).toHaveCount(0);

  // Checkout one item
  await page.goto("/personas/p-002");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await expect(cartBadge(page)).toHaveText("1");
  await page.goto("/checkout");
  await page.fill("#name", "Walk Tester");
  await page.fill("#email", user.email);
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page.getByText("Order Confirmed!")).toBeVisible();
  await expect(cartBadge(page)).toHaveCount(0);
  await page.goto("/cart");
  await expect(page.getByText("Your cart is empty")).toBeVisible();

  // Logout survives a reload
  await page.getByText("Sign out").click();
  await page.reload();
  await expect(page.getByText("Sign in")).toBeVisible();

  // Login shows the username in the nav
  await page.goto("/login");
  await page.fill("#email", user.email);
  await page.fill("#password", user.password);
  const loginReply = page.waitForResponse((r) => r.url().endsWith("/auth/login"));
  await page.click('button[type="submit"]');
  expect((await (await loginReply).json()).user.username).toBe(user.username);
  await expect(page.locator("nav")).toContainText(user.username);
});
