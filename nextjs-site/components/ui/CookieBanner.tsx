"use client";

import { useTranslations } from "next-intl";
import { useConsent } from "@/contexts/ConsentContext";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";

export function CookieBanner() {
  const t = useTranslations("cookieBanner");
  const { consent, accept, reject } = useConsent();

  if (consent !== null) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[10000] flex justify-center p-4"
      style={{ transitionTimingFunction: "var(--ease-emphasized-decelerate)" }}
    >
      <div className="bg-inverse-surface text-inverse-on-surface rounded-2xl px-6 py-5 shadow-[0px_3px_5px_-1px_rgba(0,0,0,0.2),0px_6px_10px_0px_rgba(0,0,0,0.14),0px_1px_18px_0px_rgba(0,0,0,0.12)] max-w-[600px] w-full">
        <p className="text-sm tracking-[0.25px] leading-5 mb-4">
          {t("description")}{" "}
          <Link
            href="/privacy-policy"
            className="text-inverse-primary underline"
          >
            {t("privacyLink")}
          </Link>
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="outlined" colorScheme="inverse-primary" onClick={reject}>
            {t("reject")}
          </Button>
          <Button variant="filled" colorScheme="inverse-primary" onClick={accept}>
            {t("accept")}
          </Button>
        </div>
      </div>
    </div>
  );
}
