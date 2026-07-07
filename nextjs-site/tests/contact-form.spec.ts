import { test, expect } from "./fixtures";

test.describe("Contact form", () => {
  test.beforeEach(async ({ page }) => {
    // Turnstile network calls are blocked globally by the `fixtures.ts` page fixture.
    await page.goto("/it");
    await page.evaluate(() =>
      document.getElementById("contactUs")?.scrollIntoView()
    );
    await page.waitForTimeout(500);
  });

  test("send button is disabled when fields are empty", async ({ page }) => {
    const sendButton = page.locator("#contactUs button", { hasText: "Invia" });
    await expect(sendButton).toBeDisabled();
  });

  test("send button is disabled with invalid email", async ({ page }) => {
    await page.locator('#contactUs input[type="text"]').fill("Test User");
    await page.locator('#contactUs input[type="email"]').fill("not-an-email");
    await page.locator("#contactUs textarea").fill("Test message");

    const sendButton = page.locator("#contactUs button", { hasText: "Invia" });
    await expect(sendButton).toBeDisabled();
  });

  test("send button is disabled without privacy consent", async ({ page }) => {
    await page.locator('#contactUs input[type="text"]').fill("Test User");
    await page
      .locator('#contactUs input[type="email"]')
      .fill("test@example.com");
    await page.locator("#contactUs textarea").fill("Test message");

    const sendButton = page.locator("#contactUs button", { hasText: "Invia" });
    await expect(sendButton).toBeDisabled();
  });

  test("inputs have correct maxLength attributes", async ({ page }) => {
    await expect(
      page.locator('#contactUs input[type="text"]')
    ).toHaveAttribute("maxlength", "200");
    await expect(
      page.locator('#contactUs input[type="email"]')
    ).toHaveAttribute("maxlength", "254");
    await expect(page.locator("#contactUs textarea")).toHaveAttribute(
      "maxlength",
      "5000"
    );
  });

  test("shows success message after successful submission", async ({
    page,
  }) => {
    await page.route("**/email", (route) =>
      route.fulfill({ status: 200, body: "OK" })
    );

    await page.locator('#contactUs input[type="text"]').fill("Test User");
    await page
      .locator('#contactUs input[type="email"]')
      .fill("test@example.com");
    await page.locator("#contactUs textarea").fill("Test message body");
    await page.locator('#contactUs input[type="checkbox"]').check();

    // Inject a fake Turnstile token to enable the send button
    await page.evaluate(() => {
      window.onTurnstileSuccess?.("fake-token");
    });
    await page.waitForTimeout(300);

    const sendButton = page.locator("#contactUs button", { hasText: "Invia" });
    await expect(sendButton).toBeEnabled({ timeout: 3000 });
    await sendButton.click();

    await expect(
      page.getByText("La tua richiesta è stata mandata")
    ).toBeVisible({ timeout: 5000 });
  });

  test("shows error snackbar on failed submission", async ({ page }) => {
    await page.route("**/email", (route) =>
      route.fulfill({ status: 500, body: "Error" })
    );

    await page.locator('#contactUs input[type="text"]').fill("Test User");
    await page
      .locator('#contactUs input[type="email"]')
      .fill("test@example.com");
    await page.locator("#contactUs textarea").fill("Test message body");
    await page.locator('#contactUs input[type="checkbox"]').check();

    await page.evaluate(() => {
      window.onTurnstileSuccess?.("fake-token");
    });
    await page.waitForTimeout(300);

    const sendButton = page.locator("#contactUs button", { hasText: "Invia" });
    await expect(sendButton).toBeEnabled({ timeout: 3000 });
    await sendButton.click();

    await expect(page.getByText("Qualcosa è andato storto")).toBeVisible({
      timeout: 5000,
    });
  });
});
