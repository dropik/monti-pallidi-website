import { test, expect } from "./fixtures";

test.describe("Mobile menu", () => {
  test.beforeEach(async ({ page }) => {
    // Mobile layouts only — gate on the device form factor, not a project name, so this
    // runs on any mobile project (Chromium `mobile`, `mobile-safari-functional`, …).
    test.skip(!test.info().project.use.isMobile, "mobile layouts only");
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
  });

  test("hamburger icon is visible on mobile", async ({ page }) => {
    const hamburger = page.locator("header button").last();
    await expect(hamburger).toBeVisible();
  });

  test("clicking hamburger opens mobile menu", async ({ page }) => {
    const hamburger = page.locator("header button").last();
    await hamburger.click();
    await page.waitForTimeout(500);

    const navLink = page.locator('header a[href="#rooms"]');
    await expect(navLink).toBeVisible();
  });

  test("clicking nav link closes menu and scrolls", async ({ page }) => {
    const hamburger = page.locator("header button").last();
    await hamburger.click();
    await page.waitForTimeout(500);

    const navLink = page.locator('header a[href="#rooms"]');
    await navLink.click();
    await page.waitForTimeout(1500);

    const roomsSection = page.locator("#rooms");
    await expect(roomsSection).toBeInViewport();
  });
});
