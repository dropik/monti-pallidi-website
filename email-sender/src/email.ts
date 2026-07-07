// Testable core for the contact-form Lambda.
// Deliberately imports no AWS SDK or nodemailer: all side effects (email send,
// SSM secret read, Turnstile fetch) are injected so this can be unit-tested
// without AWS, network, or a real SMTP server.

import { render } from "@react-email/render";
import { EmailTemplate } from "./emailTemplate.js";

export interface MailMessage {
  from: string;
  to: string | undefined;
  replyTo: string;
  subject: string;
  html: string;
}

// Formats the submission time in Italian, in the hotel's local timezone,
// e.g. "7 luglio 2026, 14:32".
const sentAtFormatter = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Rome",
});

// Returns a nodemailer-compatible message object.
// async because @react-email/render is async.
// `now` is injectable so tests get a deterministic timestamp.
export async function buildMessage({
  name,
  email,
  body,
  now = new Date(),
}: {
  name: string;
  email: string;
  body: string;
  now?: Date;
}): Promise<MailMessage> {
  const html = await render(
    EmailTemplate({ name, email, body, sentAt: sentAtFormatter.format(now) })
  );

  return {
    from: `Contact Form <${process.env.SMTP_FROM}>`,
    to: process.env.SMTP_TO,
    replyTo: email,
    subject: `Nuova richiesta da ${name}`,
    html,
  };
}

export async function verifyTurnstile(
  token: string,
  {
    fetchFn,
    getSecret,
  }: {
    fetchFn: typeof fetch;
    getSecret: () => Promise<string>;
  }
): Promise<boolean> {
  const secret = await getSecret();
  const params = new URLSearchParams({ secret, response: token });

  const res = await fetchFn("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: params,
  });

  const data = (await res.json()) as { success: boolean; "error-codes"?: string[] };
  if (!data.success) {
    console.error("Turnstile verification failed, error-codes:", data["error-codes"]);
  }
  return data.success === true;
}

export interface HandlerDeps {
  fetchFn: typeof fetch;
  sendEmail: (msg: MailMessage) => Promise<unknown>;
  getSecret: () => Promise<string>;
}

interface LambdaEvent {
  body?: string;
}

interface LambdaResult {
  statusCode: number;
  body: string;
}

// Builds the Lambda handler from injected dependencies:
// - fetchFn:    used by the Turnstile verification request
// - sendEmail:  (msg) => Promise, sends the email (wraps nodemailer in production)
// - getSecret:  () => Promise<string>, resolves the Turnstile secret
export function createHandler({ fetchFn, sendEmail, getSecret }: HandlerDeps) {
  return async function handler(event: LambdaEvent): Promise<LambdaResult> {
    try {
      const { name, email, body, recaptchaToken } = JSON.parse(
        event.body || "{}"
      ) as Record<string, unknown>;

      if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof body !== "string" ||
        typeof recaptchaToken !== "string"
      ) {
        return { statusCode: 400, body: "Invalid field types." };
      }

      const trimmedName = name.trim();
      const trimmedEmail = email.trim();
      const trimmedBody = body.trim();
      const trimmedToken = recaptchaToken.trim();

      if (!trimmedName || !trimmedEmail || !trimmedBody || !trimmedToken) {
        return { statusCode: 400, body: "Missing required fields." };
      }

      if (trimmedName.length > 200) {
        return { statusCode: 400, body: "Name is too long." };
      }
      if (trimmedEmail.length > 254) {
        return { statusCode: 400, body: "Email is too long." };
      }
      if (trimmedBody.length > 5000) {
        return { statusCode: 400, body: "Message is too long." };
      }
      if (trimmedToken.length > 2048) {
        return { statusCode: 400, body: "Invalid Turnstile token." };
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (
        !emailRegex.test(trimmedEmail) ||
        /[\r\n\x00-\x1f]/.test(trimmedEmail)
      ) {
        return { statusCode: 400, body: "Invalid email format." };
      }

      const turnstileValid = await verifyTurnstile(trimmedToken, {
        fetchFn,
        getSecret,
      });
      if (!turnstileValid) {
        return { statusCode: 400, body: "Turnstile validation failed!" };
      }

      await sendEmail(
        await buildMessage({
          name: trimmedName,
          email: trimmedEmail,
          body: trimmedBody,
        })
      );

      return { statusCode: 200, body: "Mail sent!" };
    } catch (error) {
      console.error("Error sending email:", error);
      return { statusCode: 400, body: "Error occurred during sending an email." };
    }
  };
}
