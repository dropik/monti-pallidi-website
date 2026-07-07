import { test, expect } from "./fixtures";

const roomNames = [
  "Camera matrimoniale/doppia",
  "Camera matrimoniale/doppia economy",
  "Camera tripla “Panoramica”",
  "Camera tripla “Alpina”",
  "Camera quadrupla “Famigliare”",
];

test.describe("Room cards", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await page.evaluate(() =>
      document.getElementById("rooms")?.scrollIntoView()
    );
    await page.waitForTimeout(500);
  });

  test("all 5 room cards are rendered", async ({ page }) => {
    for (const name of roomNames) {
      await expect(page.getByText(name).first()).toBeAttached();
    }
  });

  test("clicking a room card expands it", async ({ page }) => {
    const firstCard = page.locator("#rooms [class*='rounded-xl'][class*='cursor-pointer']").first();
    await firstCard.click();
    await page.waitForTimeout(800);

    await expect(firstCard).toHaveClass(/card-expand/);
  });

  test("go-back button collapses expanded card", async ({ page }) => {
    const firstCard = page.locator("#rooms [class*='rounded-xl'][class*='cursor-pointer']").first();
    await firstCard.click();
    await page.waitForTimeout(1000);

    await expect(firstCard).toHaveClass(/card-expanded/);

    const goBack = firstCard.locator(".card-go-back button");
    await goBack.click();
    await page.waitForTimeout(1200);

    await expect(firstCard).not.toHaveClass(/card-expanded/);
  });
});
