import { test, expect } from "./fixtures";

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
  });

  test("header nav links scroll to correct sections", async ({ page, browserName }) => {
    test.skip(!!test.info().project.use.isMobile, "nav links hidden on mobile");
    // Scroll down first to make header shrink and nav links visible
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);

    const sections = ["rooms", "restaurant", "rifugio", "activities"];
    for (const id of sections) {
      const navLink = page.locator(`header a[href="#${id}"]`);
      await navLink.click();
      await page.waitForTimeout(1000);
      const section = page.locator(`#${id}`);
      await expect(section).toBeInViewport({ timeout: 3000 });
    }
  });

  test("logo links to home", async ({ page }) => {
    const logo = page.locator('header a[title="Monti Pallidi"]');
    await expect(logo).toHaveAttribute("href", "/");
  });

  test("book now button has correct external href", async ({ page }) => {
    const link = page.locator("header a", { hasText: "Prenota ora" });
    await expect(link).toHaveAttribute("href", /secure\.iperbooking\.net/);
    await expect(link).toHaveAttribute("target", "_blank");
  });

  test("header shrinks when scrolling past main section", async ({ page }) => {
    const header = page.locator("header");
    // Scroll well past the hero so the header enters its opaque "shrinked" state. A large
    // target reliably reaches the bottom across engines (the browser clamps it).
    await page.evaluate(() => window.scrollTo(0, 1_000_000));
    // Retry until the background settles — the state flips via a scroll handler + React
    // re-render + a 0.2s transition, which a one-shot read can race under CI load.
    await expect(header).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });

  test("header hides when scrolling down from top", async ({ page }) => {
    const header = page.locator("header");
    await page.evaluate(() => window.scrollTo(0, 200));
    // `top` becomes negative (header slides up) once the scroll handler runs; retry rather
    // than reading once after a fixed wait.
    await expect(header).toHaveCSS("top", /^-/);
  });
});
