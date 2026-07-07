import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  // Full-page screenshots of the long single-page site are heavy; the 5s default
  // expect timeout is too tight when several projects capture in parallel.
  expect: {
    timeout: 15000,
  },
  use: {
    baseURL: "http://localhost:3100",
    trace: "on-first-retry",
    // Freeze the autoplay carousel (and any reduced-motion-aware UI) so full-page
    // screenshots are deterministic.
    contextOptions: { reducedMotion: "reduce" },
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1920, height: 1080 } },
    },
    {
      name: "laptop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 720 } },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 5"] },
    },
    // Cross-engine blind-spot coverage: these projects render only the @xbrowser-tagged
    // visual tests (the <picture> image system + contact-form controls), where WebKit/Firefox
    // can diverge from Chromium. Firefox is desktop-only (Playwright's mobile-Firefox emulation
    // is weak); iOS Safari (WebKit mobile) covers the mobile hero art-direction + form controls.
    {
      name: "desktop-firefox",
      use: { ...devices["Desktop Firefox"] },
      grep: /@xbrowser/,
    },
    {
      name: "desktop-webkit",
      use: { ...devices["Desktop Safari"] },
      grep: /@xbrowser/,
    },
    {
      name: "mobile-safari",
      use: { ...devices["iPhone 13"] },
      grep: /@xbrowser/,
    },
    // Functional (non-visual) tests on the other engines — assertion-based, no snapshots to
    // maintain, so they run the full functional suite to catch engine-specific behaviour bugs.
    // `testIgnore` keeps the visual suite out (its cross-engine coverage is the @xbrowser subset
    // above); the mobile gating in those specs keys on device `isMobile`, so iOS behaves correctly.
    {
      name: "firefox-functional",
      use: { ...devices["Desktop Firefox"] },
      testIgnore: /visual\.spec\.ts/,
    },
    {
      name: "webkit-functional",
      use: { ...devices["Desktop Safari"] },
      testIgnore: /visual\.spec\.ts/,
    },
    {
      name: "mobile-safari-functional",
      use: { ...devices["iPhone 13"] },
      testIgnore: /visual\.spec\.ts/,
    },
  ],
  webServer: {
    command: "npx serve out -l 3100",
    port: 3100,
    reuseExistingServer: !process.env.CI,
  },
});
