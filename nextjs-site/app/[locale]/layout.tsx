import { Roboto } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { ConsentProvider } from "@/contexts/ConsentContext";
import { CookieBanner } from "@/components/ui/CookieBanner";

const roboto = Roboto({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const ogLocaleMap: Record<string, string> = {
  it: "it_IT",
  de: "de_DE",
  en: "en_GB",
  ru: "ru_RU",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Rifugio Monti Pallidi",
  url: baseUrl,
  telephone: "+39 0462 602288",
  email: "rifugio@montipallidi.it",
  image: `${baseUrl}/images/monti-pallidi-og-image.jpg`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Strada del Sella, 2",
    addressLocality: "Canazei",
    addressRegion: "TN",
    postalCode: "38032",
    addressCountry: "IT",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 46.4833,
    longitude: 11.7667,
  },
};

// Relative paths; they are resolved against `metadataBase` below, so the host is
// supplied in exactly one place (the build-time NEXT_PUBLIC_SITE_URL placeholder).
function localePath(locale: string) {
  return locale === "it" ? "/" : `/${locale}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = (await import(`../../messages/${locale}.json`)).default;
  const head = messages.head as { title: string; description: string };

  return {
    metadataBase: new URL(baseUrl),
    title: `Monti Pallidi - ${head.title}`,
    description: head.description,
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    alternates: {
      canonical: localePath(locale),
      languages: {
        "it": localePath("it"),
        "de": localePath("de"),
        "en": localePath("en"),
        "ru": localePath("ru"),
        "x-default": localePath("it"),
      },
    },
    openGraph: {
      title: `Monti Pallidi - ${head.title}`,
      description: head.description,
      url: localePath(locale),
      type: "website",
      locale: ogLocaleMap[locale] || "it_IT",
      alternateLocale: Object.entries(ogLocaleMap)
        .filter(([code]) => code !== locale)
        .map(([, ogLocale]) => ogLocale),
      images: ["/images/monti-pallidi-og-image.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: `Monti Pallidi - ${head.title}`,
      description: head.description,
      images: ["/images/monti-pallidi-og-image.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "it" | "de" | "en" | "ru")) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} className={roboto.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <ConsentProvider>
            {children}
            <CookieBanner />
          </ConsentProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
