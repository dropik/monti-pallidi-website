import { test as base, expect } from "@playwright/test";

// Turnstile (unlike the old consent-gated reCAPTCHA) loads unconditionally on every
// page render — it's part of ContactSection, which is present on every route of this
// single-page site. Block its network calls globally so the suite doesn't depend on
// live third-party network and stays deterministic; tests that specifically exercise
// the widget inject a fake token via `window.onTurnstileSuccess` instead.
export const test = base.extend({
  // Playwright's fixture callback is conventionally named `use`, but that trips
  // eslint-plugin-react-hooks' rules-of-hooks heuristic (any identifier starting with
  // "use" is assumed to be a React Hook) — renamed to `runTest` to avoid the false
  // positive.
  page: async ({ page }, runTest) => {
    await page.route("**/challenges.cloudflare.com/**", (route) => route.abort());
    await runTest(page);
  },
});

export { expect };
export type { Page } from "@playwright/test";
