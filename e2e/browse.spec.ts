import { test, expect, type Page } from "@playwright/test";
import { cards, filteredCardTexts } from "./helpers";

async function cardPrices(page: Page) {
  const texts = await cards(page).allInnerTexts();
  return texts.map((t) => Number(/\$(\d+\.\d{2})\/mo/.exec(t)![1]));
}

test.describe("browse: search, specialty, sort", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(cards(page)).toHaveCount(15);
  });

  test("search narrows the list and writes q to the URL", async ({ page }) => {
    await page.getByPlaceholder(/Search personas/).fill("security");
    await expect(page).toHaveURL(/q=security/);
    await filteredCardTexts(page, 15);
  });

  test("specialty filter keeps only that specialty", async ({ page }) => {
    await page.getByRole("button", { name: "Design", exact: true }).click();
    await expect(page).toHaveURL(/specialty=Design/);
    // The seed has exactly two Design personas: Pixel Perfect Priya and A11y Alex.
    await expect(cards(page)).toHaveCount(2);
    const hrefs = await cards(page).evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs.sort()).toEqual(["/personas/p-004", "/personas/p-009"]);
  });

  for (const [value, dir] of [["price-asc", 1], ["price-desc", -1]] as const) {
    test(`sort ${value} orders card prices`, async ({ page }) => {
      await page.locator("select").selectOption(value);
      await expect(page).toHaveURL(new RegExp(`sort=${value}`));
      await expect(async () => {
        const prices = await cardPrices(page);
        expect(prices).toHaveLength(15);
        const sorted = [...prices].sort((a, b) => dir * (a - b));
        expect(prices).toEqual(sorted);
      }).toPass({ timeout: 5000 });
    });
  }
});
