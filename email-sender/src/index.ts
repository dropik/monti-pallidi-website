import { SSMClient, GetParameterCommand } from "@aws-sdk/client-ssm";
import nodemailer from "nodemailer";
import { createHandler, type MailMessage } from "./email.js";

const ssmClient = new SSMClient({});

function getSsmParam(path: string): Promise<string> {
  return ssmClient
    .send(new GetParameterCommand({ Name: path, WithDecryption: true }))
    .then((r) => r.Parameter!.Value!);
}

interface SmtpCredentials {
  host: string;
  port: string;
  user: string;
  password: string;
}

// Both SSM fetches start in parallel at module init time (during Lambda's init
// phase), so the first request handler finds them already resolved.
// Promises are self-caching: awaiting a resolved Promise is synchronous.
const secretPromise = getSsmParam(process.env.TURNSTILE_SECRET_SSM_PATH!);

const transporterPromise: Promise<nodemailer.Transporter> = getSsmParam(
  process.env.SMTP_CREDENTIALS_SSM_PATH!
)
  .then((raw) => JSON.parse(raw) as SmtpCredentials)
  .then(({ host, port, user, password }) =>
    nodemailer.createTransport({
      host,
      port: Number(port),
      // Port 465 uses implicit TLS; any other port (587, 25…) uses STARTTLS.
      secure: Number(port) === 465,
      auth: { user, pass: password },
      // Reuse the SMTP connection across warm invocations instead of
      // reconnecting on every send.
      pool: true,
    })
  );

const getSecret = () => secretPromise;
const sendEmail = async (msg: MailMessage) =>
  (await transporterPromise).sendMail(msg);

export const handler = createHandler({ fetchFn: fetch, sendEmail, getSecret });
