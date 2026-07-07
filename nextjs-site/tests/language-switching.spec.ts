import { test, expect } from "./fixtures";

const locales = [
  { code: "de", label: "Deutsch" },
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
];

test.describe("Language switching", () => {
  test.beforeEach(({ }) => {
    test.skip(!!test.info().project.use.isMobile, "lang dropdown hidden on mobile");
  });
  test("language dropdown opens and closes on click", async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");

    const langButton = page.locator("header button", { hasText: "Italiano" });
    const dropdown = page.locator("header ul");

    await expect(dropdown).not.toBeVisible();
    await langButton.click();
    await expect(dropdown).toBeVisible();
    await langButton.click();
    await expect(dropdown).not.toBeVisible();
  });

  for (const locale of locales) {
    test(`switching to ${locale.label} navigates correctly`, async ({
      page,
    }) => {
      await page.goto("/it");
      await page.waitForLoadState("networkidle");

      const langButton = page.locator("header button", {
        hasText: "Italiano",
      });
      await langButton.click();

      const localeLink = page.locator("header ul a", {
        hasText: locale.label,
      });
      await localeLink.click();

      await page.waitForURL(`**/${locale.code}`);
      await expect(page.locator("html")).toHaveAttribute("lang", locale.code);
    });
  }

  test("Italian link exists in language dropdown from other locale", async ({
    page,
  }) => {
    await page.goto("/en");
    await page.waitForLoadState("networkidle");

    const langButton = page.locator("header button", { hasText: "English" });
    await langButton.click();

    const itLink = page.locator("header ul a", { hasText: "Italiano" });
    await expect(itLink).toBeVisible();
    // Link href is /it or / depending on next-intl default locale handling
    const href = await itLink.getAttribute("href");
    expect(href === "/it" || href === "/").toBeTruthy();
  });
});
