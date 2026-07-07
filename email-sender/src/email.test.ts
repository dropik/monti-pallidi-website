import { test } from "node:test";
import assert from "node:assert/strict";
import { createHandler, type MailMessage } from "./email.js";

process.env.SMTP_FROM = "sender@example.com";
process.env.SMTP_TO = "dest@example.com";

const validPayload = {
  name: "Mario Rossi",
  email: "mario@example.com",
  body: "Vorrei prenotare una camera.",
  recaptchaToken: "tok",
};

// Builds a handler with faked side effects and records what they receive.
function makeHarness({
  recaptchaSuccess = true,
  smtpError = null as Error | null,
} = {}) {
  const sent: MailMessage[] = [];
  const fetchCalls: { url: string; options: RequestInit }[] = [];

  const fetchFn = async (url: RequestInfo | URL, options?: RequestInit) => {
    fetchCalls.push({ url: url.toString(), options: options! });
    return { json: async () => ({ success: recaptchaSuccess }) } as Response;
  };

  const sendEmail = async (msg: MailMessage) => {
    if (smtpError) throw smtpError;
    sent.push(msg);
  };

  const getSecret = async () => "test-secret";

  return {
    handler: createHandler({ fetchFn, sendEmail, getSecret }),
    sent,
    fetchCalls,
  };
}

function event(payload: unknown) {
  return {
    body:
      typeof payload === "string" ? payload : JSON.stringify(payload),
  };
}

test("valid submission returns 200 and sends one email with the right fields", async () => {
  const { handler, sent } = makeHarness();
  const res = await handler(event(validPayload));

  assert.equal(res.statusCode, 200);
  assert.equal(res.body, "Mail sent!");
  assert.equal(sent.length, 1);

  const m = sent[0];
  assert.equal(m.from, "Contact Form <sender@example.com>");
  assert.equal(m.to, "dest@example.com");
  assert.equal(m.replyTo, "mario@example.com");
  assert.equal(m.subject, "Nuova richiesta da Mario Rossi");
  // HTML should contain the visitor name and a mailto link for their address.
  assert.ok(m.html.includes("Mario Rossi"), "name in HTML body");
  assert.ok(m.html.includes("mario@example.com"), "email in HTML body");
});

test("escapes HTML in name and body so markup cannot be injected", async () => {
  const { handler, sent } = makeHarness();
  const res = await handler(
    event({ ...validPayload, name: '<script>"&\'', body: "1 < 2 & 3 > 0" })
  );

  assert.equal(res.statusCode, 200);
  const html = sent[0].html;
  // React encodes these — the literal tag must never appear in the output.
  assert.ok(!html.includes("<script>"), "injected markup must not appear in the email HTML");
});

test("invalid Turnstile token returns 400 and does not send an email", async () => {
  const { handler, sent } = makeHarness({ recaptchaSuccess: false });
  const res = await handler(event(validPayload));

  assert.equal(res.statusCode, 400);
  assert.equal(res.body, "Turnstile validation failed!");
  assert.equal(sent.length, 0);
});

const invalidCases: [string, unknown, string][] = [
  ["non-string name", { ...validPayload, name: 123 }, "Invalid field types."],
  ["non-string email", { ...validPayload, email: null }, "Invalid field types."],
  ["non-string body", { ...validPayload, body: {} }, "Invalid field types."],
  ["non-string token", { ...validPayload, recaptchaToken: 5 }, "Invalid field types."],
  ["empty name", { ...validPayload, name: "   " }, "Missing required fields."],
  ["empty email", { ...validPayload, email: "" }, "Missing required fields."],
  ["empty body", { ...validPayload, body: "  " }, "Missing required fields."],
  ["empty token", { ...validPayload, recaptchaToken: "" }, "Missing required fields."],
  ["name too long", { ...validPayload, name: "a".repeat(201) }, "Name is too long."],
  ["email too long", { ...validPayload, email: `${"a".repeat(250)}@x.com` }, "Email is too long."],
  ["body too long", { ...validPayload, body: "a".repeat(5001) }, "Message is too long."],
  ["token too long", { ...validPayload, recaptchaToken: "a".repeat(2049) }, "Invalid Turnstile token."],
  ["bad email format", { ...validPayload, email: "not-an-email" }, "Invalid email format."],
  ["email with newline", { ...validPayload, email: "a@b.com\nx" }, "Invalid email format."],
];

for (const [label, payload, expected] of invalidCases) {
  test(`validation: ${label} -> 400 "${expected}"`, async () => {
    const { handler, sent } = makeHarness();
    const res = await handler(event(payload));

    assert.equal(res.statusCode, 400);
    assert.equal(res.body, expected);
    assert.equal(sent.length, 0, "no email on validation failure");
  });
}

test("Turnstile verification posts secret and response to Cloudflare siteverify", async () => {
  const { handler, fetchCalls } = makeHarness();
  await handler(event(validPayload));

  assert.equal(fetchCalls.length, 1);
  const call = fetchCalls[0];
  assert.equal(call.url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
  assert.equal(call.options.method, "POST");
  assert.equal(
    (call.options.body as URLSearchParams).get("secret"),
    "test-secret"
  );
  assert.equal(
    (call.options.body as URLSearchParams).get("response"),
    "tok"
  );
});

test("malformed JSON body -> 400", async () => {
  const { handler, sent } = makeHarness();
  const res = await handler(event("{not json"));

  assert.equal(res.statusCode, 400);
  assert.equal(res.body, "Error occurred during sending an email.");
  assert.equal(sent.length, 0);
});

test("missing event body -> 400 invalid field types", async () => {
  const { handler } = makeHarness();
  const res = await handler({});

  assert.equal(res.statusCode, 400);
  assert.equal(res.body, "Invalid field types.");
});

test("SMTP failure is caught and returns 400", async () => {
  const { handler } = makeHarness({ smtpError: new Error("SMTP unavailable") });
  const res = await handler(event(validPayload));

  assert.equal(res.statusCode, 400);
  assert.equal(res.body, "Error occurred during sending an email.");
});
