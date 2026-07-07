import { test, expect, Page } from "./fixtures";

const DIFF = { maxDiffPixelRatio: 0.01 };

async function dismissCookies(page: Page) {
  const btn = page.getByRole("button", { name: /rifiut/i });
  if (await btn.isVisible()) await btn.click();
  await page.waitForTimeout(300);
}

async function acceptCookies(page: Page) {
  const btn = page.getByRole("button", { name: "Accetta", exact: true });
  if (await btn.isVisible()) await btn.click();
  await page.waitForTimeout(300);
}

async function hideFixedHeader(page: Page) {
  await page.addStyleTag({ content: "header { display: none !important; }" });
}

// ---------- Full page ----------

test.describe("Visual: full page", () => {
  test("home page - desktop", async ({ page }) => {
    test.skip(test.info().project.name === "mobile", "desktop/laptop only");
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000);
    await expect(page).toHaveScreenshot("home-desktop.png", DIFF);
  });

  test("home page - mobile", async ({ page }) => {
    test.skip(test.info().project.name !== "mobile", "mobile only");
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000);
    await expect(page).toHaveScreenshot("home-mobile.png", DIFF);
  });

  test("privacy policy page", async ({ page }) => {
    await page.goto("/it/privacy-policy");
    await page.waitForLoadState("networkidle");
    await dismissCookies(page);
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot("privacy-policy.png", {
      ...DIFF,
      fullPage: true,
    });
  });
});

// ---------- Header states ----------

test.describe("Visual: header", () => {
  test("initial state (top of page, no banner)", async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await dismissCookies(page);
    await expect(page).toHaveScreenshot("header-initial.png", {
      ...DIFF,
      clip: { x: 0, y: 0, width: page.viewportSize()!.width, height: 200 },
    });
  });

  test("shrinked state (scrolled down)", async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await dismissCookies(page);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    // Full viewport screenshot captures the fixed header as rendered
    await expect(page).toHaveScreenshot("header-shrinked.png", DIFF);
  });

  test("mobile menu open", async ({ page }) => {
    test.skip(test.info().project.name !== "mobile", "mobile only");
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await dismissCookies(page);
    const hamburger = page.locator("header button").last();
    await hamburger.click();
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot("mobile-menu-open.png", DIFF);
  });

  test("language dropdown open", async ({ page }) => {
    test.skip(test.info().project.name === "mobile", "desktop/laptop only");
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await dismissCookies(page);
    const langButton = page.locator("header button", { hasText: "Italiano" });
    await langButton.click();
    await page.waitForTimeout(300);
    await expect(page).toHaveScreenshot("header-lang-dropdown.png", {
      ...DIFF,
      clip: { x: 0, y: 0, width: page.viewportSize()!.width, height: 300 },
    });
  });
});

// ---------- Cookie banner ----------

test.describe("Visual: cookie banner", () => {
  test("cookie banner visible", async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(500);
    await expect(page).toHaveScreenshot("cookie-banner-visible.png", DIFF);
  });
});

// ---------- Sections ----------

test.describe("Visual: sections", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await dismissCookies(page);
    await hideFixedHeader(page);
  });

  // The @xbrowser tag marks the engine-divergent blind spots — the <picture>/object-cover
  // image system and the contact-form controls — that also run in Firefox, WebKit and iOS
  // Safari (see the grep'd projects in playwright.config.ts). The tag doesn't affect the
  // snapshot filename, only the per-project suffix, so the Chromium baselines are unchanged.
  test("main section", { tag: "@xbrowser" }, async ({ page }) => {
    await expect(page.locator("#main")).toHaveScreenshot("section-main.png", DIFF);
  });

  test("rooms section", { tag: "@xbrowser" }, async ({ page }) => {
    await expect(page.locator("#rooms")).toHaveScreenshot("section-rooms.png", {
      maxDiffPixelRatio: 0.05,
    });
  });

  test("restaurant section", { tag: "@xbrowser" }, async ({ page }) => {
    await expect(page.locator("#restaurant")).toHaveScreenshot("section-restaurant.png", DIFF);
  });

  test("rifugio section", { tag: "@xbrowser" }, async ({ page }) => {
    await expect(page.locator("#rifugio")).toHaveScreenshot("section-rifugio.png", DIFF);
  });

  test("shuttle section", { tag: "@xbrowser" }, async ({ page }) => {
    await expect(page.locator("#shuttle")).toHaveScreenshot("section-shuttle.png", DIFF);
  });

  test("activities section", { tag: "@xbrowser" }, async ({ page }) => {
    await expect(page.locator("#activities")).toHaveScreenshot("section-activities.png", DIFF);
  });

  test("seasons section - summer", { tag: "@xbrowser" }, async ({ page }) => {
    await expect(page.locator("#seasons")).toHaveScreenshot("section-seasons-summer.png", DIFF);
  });

  test("contact section (cookies rejected - map placeholder)", { tag: "@xbrowser" }, async ({
    page,
  }) => {
    await expect(page.locator("#contactUs")).toHaveScreenshot("section-contact-no-map.png", DIFF);
  });

  test("footer", async ({ page }) => {
    await expect(page.locator("footer")).toHaveScreenshot("section-footer.png", DIFF);
  });
});

// ---------- Winter theme (per-section) ----------
// The winter theme is a global `.winter` class that swaps the color variables.
// Captured per-section (not one full-page shot) to stay fast and deterministic, and
// only for sections where the theme is visually meaningful (a prominent primary
// element flips colour) — image/white-text sections look near-identical and are skipped.

test.describe("Visual: winter theme", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await dismissCookies(page);
    await hideFixedHeader(page);
    // Select the winter tab; `.winter` persists while it stays selected, so the
    // sections captured below all render in the winter theme.
    const winterTab = page.locator("#seasons .flex.w-full button").nth(1);
    await winterTab.scrollIntoViewIfNeeded();
    await winterTab.click();
    await page.waitForTimeout(600);
  });

  const sections: Array<{ name: string; selector: string; ratio?: number }> = [
    { name: "main", selector: "#main" },        // blue "Prenota ora" CTA
    { name: "rooms", selector: "#rooms", ratio: 0.05 }, // cooled surface + blue card dots
    { name: "seasons", selector: "#seasons" },  // winter tab + winter content
    { name: "contact", selector: "#contactUs" }, // blue button + links
  ];

  for (const { name, selector, ratio } of sections) {
    test(`${name} section (winter)`, async ({ page }) => {
      await expect(page.locator(selector)).toHaveScreenshot(`winter-section-${name}.png`, {
        maxDiffPixelRatio: ratio ?? 0.01,
      });
    });
  }
});

// ---------- Contact section with map ----------

test.describe("Visual: contact with map", () => {
  test("contact section (cookies accepted - map loaded)", async ({ page }) => {
    // The Google Maps iframe (consent-gated) is a non-deterministic external widget;
    // block its network requests so the shot is stable across machines/OSes and needs
    // no live network or real key. The map iframe still occupies its fixed CSS box,
    // which we mask below. Turnstile network calls are already blocked globally by the
    // `fixtures.ts` page fixture (its container stays empty/deterministic).
    await page.route(/maps\/embed/, (r) => r.abort());
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await acceptCookies(page);
    await hideFixedHeader(page);
    const section = page.locator("#contactUs");
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await expect(section).toHaveScreenshot("section-contact-with-map.png", {
      // Paint a solid box over the map iframe (its tiles can re-render across runs).
      mask: [section.locator("iframe")],
      maxDiffPixelRatio: 0.01,
    });
  });
});

// ---------- Interactive state changes ----------

test.describe("Visual: interactive states", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/it");
    await page.waitForLoadState("networkidle");
    await dismissCookies(page);
    await hideFixedHeader(page);
  });

  test("room card expanded", async ({ page }) => {
    const card = page
      .locator("#rooms [class*='rounded-xl'][class*='cursor-pointer']")
      .first();
    await card.scrollIntoViewIfNeeded();
    await card.click();
    await page.waitForTimeout(1000);
    await expect(page).toHaveScreenshot("room-card-expanded.png", DIFF);
  });

  test("contact form filled", async ({ page }) => {
    await page.locator('#contactUs input[type="text"]').fill("Mario Rossi");
    await page
      .locator('#contactUs input[type="email"]')
      .fill("mario@example.com");
    await page
      .locator("#contactUs textarea")
      .fill(
        "Buongiorno, vorrei prenotare una camera per il prossimo weekend."
      );
    await page.locator('#contactUs input[type="checkbox"]').check();
    await page.waitForTimeout(300);
    const section = page.locator("#contactUs");
    await expect(section).toHaveScreenshot("contact-form-filled.png", DIFF);
  });

});
