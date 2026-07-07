import { test, expect } from "./fixtures";

test.describe("Cookie consent", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
  });

  test("cookie banner is visible on first visit", async ({ page }) => {
    const banner = page.getByRole("button", { name: "Accetta", exact: true });
    await expect(banner).toBeVisible();
  });

  test("accepting cookies hides banner and loads map iframe", async ({
    page,
  }) => {
    const acceptButton = page.getByRole("button", {
      name: "Accetta",
      exact: true,
    });
    await acceptButton.click();
    await expect(acceptButton).not.toBeVisible();

    await page.evaluate(() =>
      document.getElementById("contactUs")?.scrollIntoView()
    );
    await page.waitForTimeout(1000);
    const iframe = page.locator('iframe[title="Google Maps - Rifugio Monti Pallidi"]');
    await expect(iframe).toBeAttached({ timeout: 5000 });
  });

  test("rejecting cookies hides banner and shows map placeholder", async ({
    page,
  }) => {
    const rejectButton = page.getByRole("button", {
      name: /rifiut/i,
    });
    await rejectButton.click();
    await expect(rejectButton).not.toBeVisible();

    await page.evaluate(() =>
      document.getElementById("contactUs")?.scrollIntoView()
    );
    await page.waitForTimeout(500);
    const iframe = page.locator('iframe[title="Google Maps - Rifugio Monti Pallidi"]');
    await expect(iframe).not.toBeAttached();
  });

  test("cookie settings in footer resets consent", async ({ page }) => {
    const acceptButton = page.getByRole("button", {
      name: "Accetta",
      exact: true,
    });
    await acceptButton.click();
    await expect(acceptButton).not.toBeVisible();

    await page.evaluate(() =>
      document.querySelector("footer")?.scrollIntoView()
    );
    await page.waitForTimeout(500);
    const cookieSettings = page.locator("footer button", {
      hasText: /cookie/i,
    });
    await cookieSettings.click();

    const bannerAfterReset = page.getByRole("button", {
      name: "Accetta",
      exact: true,
    });
    await expect(bannerAfterReset).toBeVisible();
  });
});
