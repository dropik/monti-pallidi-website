import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Row,
  Column,
  Heading,
  Text,
  Link,
  Hr,
} from "@react-email/components";

interface EmailTemplateProps {
  name: string;
  email: string;
  body: string;
  // Pre-formatted, localized submission time (e.g. "7 luglio 2026, 14:32").
  sentAt: string;
}

// Brand palette mirrored from the website's design tokens (app/globals.css).
const colors = {
  brand: "#A43944",
  onBrand: "#ffffff",
  // Warm paper band for the header, so the email doesn't read as an alert.
  header: "#EFEAE3",
  onHeader: "#3D3535",
  pill: "#FFDADA",
  surface: "#FFFFFF",
  surfaceCard: "#FEF1F0",
  footer: "#F8EBEA",
  page: "#F8EBEA",
  onSurface: "#201A1A",
  onSurfaceVariant: "#524343",
  outline: "#857373",
  border: "#ECE0DF",
};

// First letters of the first two words, e.g. "Mario Rossi" -> "MR".
function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");
}

// React escapes interpolated values automatically — no manual escapeHtml needed.
export function EmailTemplate({ name, email, body, sentAt }: EmailTemplateProps) {
  return (
    <Html lang="it">
      <Head />
      <Preview>{`Nuova richiesta da ${name}`}</Preview>
      <Body
        style={{
          backgroundColor: colors.page,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          margin: 0,
          padding: "24px 0",
        }}
      >
        <Container
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            backgroundColor: colors.surface,
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          {/* Brand header */}
          <Section
            style={{
              backgroundColor: colors.header,
              padding: "26px 32px",
              textAlign: "center",
            }}
          >
            <Text
              style={{
                margin: 0,
                color: colors.onHeader,
                fontSize: "15px",
                fontWeight: "bold",
                letterSpacing: "3px",
              }}
            >
              RIFUGIO MONTI PALLIDI
            </Text>
          </Section>

          {/* Title */}
          <Section style={{ padding: "32px 32px 8px" }}>
            <Text
              style={{
                display: "inline-block",
                backgroundColor: colors.pill,
                color: colors.brand,
                fontSize: "12px",
                fontWeight: "bold",
                padding: "4px 12px",
                borderRadius: "20px",
                margin: "0 0 16px",
              }}
            >
              Nuova richiesta dal sito
            </Text>
            <Heading
              as="h1"
              style={{
                fontWeight: "normal",
                fontSize: "24px",
                lineHeight: "32px",
                color: colors.onSurface,
                margin: "0 0 6px",
              }}
            >
              Hai ricevuto una nuova richiesta
            </Heading>
            <Text
              style={{
                fontSize: "14px",
                lineHeight: "20px",
                color: colors.onSurfaceVariant,
                margin: 0,
              }}
            >
              Inviata tramite il modulo di contatto del sito.
            </Text>
          </Section>

          {/* Sender card */}
          <Section style={{ padding: "20px 32px" }}>
            <Section
              style={{
                backgroundColor: colors.surfaceCard,
                borderRadius: "12px",
                padding: "16px 20px",
              }}
            >
              <Row>
                <Column style={{ width: "44px", verticalAlign: "middle" }}>
                  <Text
                    style={{
                      width: "44px",
                      height: "44px",
                      lineHeight: "44px",
                      textAlign: "center",
                      borderRadius: "50%",
                      backgroundColor: colors.brand,
                      color: colors.onBrand,
                      fontSize: "16px",
                      fontWeight: "bold",
                      margin: 0,
                    }}
                  >
                    {initials(name)}
                  </Text>
                </Column>
                <Column style={{ paddingLeft: "12px", verticalAlign: "middle" }}>
                  <Text
                    style={{
                      fontSize: "16px",
                      fontWeight: "bold",
                      color: colors.onSurface,
                      margin: 0,
                    }}
                  >
                    {name}
                  </Text>
                  <Link
                    href={`mailto:${email}`}
                    style={{
                      fontSize: "14px",
                      color: colors.brand,
                      textDecoration: "none",
                    }}
                  >
                    {email}
                  </Link>
                </Column>
              </Row>
              <Hr
                style={{
                  borderColor: colors.border,
                  margin: "14px 0 12px",
                }}
              />
              <Text
                style={{
                  fontSize: "13px",
                  color: colors.onSurfaceVariant,
                  margin: 0,
                }}
              >
                Ricevuta il {sentAt}
              </Text>
            </Section>
          </Section>

          {/* Message */}
          <Section style={{ padding: "4px 32px 24px" }}>
            <Text
              style={{
                fontSize: "12px",
                fontWeight: "bold",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
                color: colors.outline,
                margin: "0 0 10px",
              }}
            >
              Messaggio
            </Text>
            <Section
              style={{
                borderLeft: `3px solid ${colors.brand}`,
                paddingLeft: "16px",
              }}
            >
              <Text
                style={{
                  fontSize: "15px",
                  lineHeight: "26px",
                  color: colors.onSurface,
                  whiteSpace: "pre-line",
                  margin: 0,
                }}
              >
                {body}
              </Text>
            </Section>
          </Section>

          {/* Reply hint — the message's reply-to is the visitor, so replying
              to this email reaches them directly (a real, threaded reply). */}
          <Section style={{ padding: "0 32px 32px" }}>
            <Section
              style={{
                backgroundColor: colors.surfaceCard,
                borderRadius: "8px",
                padding: "12px 16px",
              }}
            >
              <Text
                style={{
                  fontSize: "13px",
                  lineHeight: "20px",
                  color: colors.onSurfaceVariant,
                  margin: 0,
                }}
              >
                Rispondi direttamente a questa email per scrivere a {name}.
              </Text>
            </Section>
          </Section>

          {/* Footer */}
          <Section
            style={{
              backgroundColor: colors.footer,
              padding: "20px 32px",
              textAlign: "center",
              borderTop: `1px solid ${colors.border}`,
            }}
          >
            <Text
              style={{
                fontSize: "12px",
                lineHeight: "18px",
                color: colors.outline,
                margin: 0,
              }}
            >
              Rifugio Monti Pallidi · Dolomiti
              <br />
              Email automatica generata dal modulo di contatto del sito.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
