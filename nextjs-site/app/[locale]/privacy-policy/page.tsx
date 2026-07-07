import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { PrivacyPolicyContent } from "@/components/sections/PrivacyPolicyContent";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Relative paths resolved against the `metadataBase` inherited from the locale layout.
function privacyPath(locale: string) {
  return locale === "it" ? "/privacy-policy" : `/${locale}/privacy-policy`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = (await import(`../../../messages/${locale}.json`)).default;

  return {
    title: `${messages.privacyPolicy.title} - Monti Pallidi`,
    description: messages.privacyPolicy.title,
    alternates: {
      canonical: privacyPath(locale),
      languages: {
        it: privacyPath("it"),
        de: privacyPath("de"),
        en: privacyPath("en"),
        ru: privacyPath("ru"),
        "x-default": privacyPath("it"),
      },
    },
  };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header forceShrunk />
      <main className="pt-24 pb-16 px-4 lg:pt-32 lg:px-8 max-w-[900px] mx-auto">
        <PrivacyPolicyContent />
      </main>
      <Footer />
    </>
  );
}
