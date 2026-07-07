"use client";

import { useTranslations } from "next-intl";

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="headline-medium text-on-surface mb-3">{heading}</h2>
      {children}
    </section>
  );
}

export function PrivacyPolicyContent() {
  const t = useTranslations("privacyPolicy");

  return (
    <article className="text-on-surface">
      <h1 className="display-small mb-2">{t("title")}</h1>
      <p className="text-on-surface-variant text-sm mb-8">{t("lastUpdated")}</p>

      <Section heading={t("dataController.heading")}>
        <p>{t("dataController.text")}</p>
      </Section>

      <Section heading={t("dataCollected.heading")}>
        <p className="mb-3">{t("dataCollected.intro")}</p>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li>{t("dataCollected.contactForm")}</li>
          <li>{t("dataCollected.cookies")}</li>
          <li>{t("dataCollected.thirdParty")}</li>
        </ul>
      </Section>

      <Section heading={t("legalBasis.heading")}>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li>{t("legalBasis.consent")}</li>
          <li>{t("legalBasis.legitimateInterest")}</li>
          <li>{t("legalBasis.contract")}</li>
        </ul>
      </Section>

      <Section heading={t("dataProcessors.heading")}>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li>{t("dataProcessors.aws")}</li>
          <li>{t("dataProcessors.google")}</li>
          <li>{t("dataProcessors.iperbooking")}</li>
        </ul>
      </Section>

      <Section heading={t("dataRetention.heading")}>
        <p>{t("dataRetention.text")}</p>
      </Section>

      <Section heading={t("rights.heading")}>
        <p className="mb-3">{t("rights.intro")}</p>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li>{t("rights.access")}</li>
          <li>{t("rights.rectification")}</li>
          <li>{t("rights.erasure")}</li>
          <li>{t("rights.restriction")}</li>
          <li>{t("rights.portability")}</li>
          <li>{t("rights.objection")}</li>
          <li>{t("rights.withdrawConsent")}</li>
          <li>{t("rights.complaint")}</li>
        </ul>
        <p className="mt-4 font-medium">{t("rights.contact")}</p>
      </Section>

      <Section heading={t("internationalTransfers.heading")}>
        <p>{t("internationalTransfers.text")}</p>
      </Section>

      <Section heading={t("changes.heading")}>
        <p>{t("changes.text")}</p>
      </Section>
    </article>
  );
}
