"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import { FaPaperPlane, FaLocationDot } from "react-icons/fa6";
import { Button } from "@/components/ui/Button";
import { Snackbar } from "@/components/ui/Snackbar";
import { useConsent } from "@/contexts/ConsentContext";
import { Link } from "@/i18n/navigation";

type FormStatus = "idle" | "sending" | "sent";

declare global {
  interface Window {
    onTurnstileLoad?: () => void;
    onTurnstileSuccess?: (token: string) => void;
    onTurnstileExpired?: () => void;
    onTurnstileError?: () => void;
    turnstile?: {
      render: (element: HTMLElement, options: Record<string, unknown>) => string;
      reset: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const EMAIL_API_URL = process.env.NEXT_PUBLIC_EMAIL_API_URL || "";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 200;
const MAX_EMAIL_LENGTH = 254;
const MAX_BODY_LENGTH = 5000;

export function ContactSection() {
  const t = useTranslations("contactUs");
  const tc = useTranslations("consent");
  const locale = useLocale();
  const { consent, accept } = useConsent();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const recaptchaRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;

    // Turnstile's explicit render() expects callback *functions*, not the global-name
    // strings reCAPTCHA accepted. We still mirror them onto window so the e2e tests can
    // inject a token via window.onTurnstileSuccess(...).
    const onSuccess = (token: string) => setRecaptchaToken(token);
    const onExpired = () => setRecaptchaToken("");
    const onError = () => setRecaptchaToken("");
    window.onTurnstileSuccess = onSuccess;
    window.onTurnstileExpired = onExpired;
    window.onTurnstileError = onError;

    window.onTurnstileLoad = () => {
      if (recaptchaRef.current && window.turnstile && widgetIdRef.current === null) {
        const container = document.createElement("div");
        recaptchaRef.current.innerHTML = "";
        recaptchaRef.current.appendChild(container);
        widgetIdRef.current = window.turnstile.render(container, {
          sitekey: TURNSTILE_SITE_KEY,
          callback: onSuccess,
          "expired-callback": onExpired,
          "error-callback": onError,
          language: locale,
        });
      }
    };

    if (!document.querySelector('script[src*="turnstile/v0/api.js"]')) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoad&render=explicit";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    } else if (window.turnstile && recaptchaRef.current && widgetIdRef.current === null) {
      window.onTurnstileLoad();
    }

    return () => {
      widgetIdRef.current = null;
    };
  }, [locale]);

  const isEmailValid = email.trim() !== "" && EMAIL_REGEX.test(email.trim());
  const canSend =
    status === "idle" &&
    name.trim() !== "" &&
    name.trim().length <= MAX_NAME_LENGTH &&
    isEmailValid &&
    email.trim().length <= MAX_EMAIL_LENGTH &&
    body.trim() !== "" &&
    body.trim().length <= MAX_BODY_LENGTH &&
    privacyConsent &&
    recaptchaToken !== "";

  const handleSend = useCallback(async () => {
    if (!canSend) return;
    setStatus("sending");

    try {
      const response = await fetch(`${EMAIL_API_URL}/email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, body, recaptchaToken }),
      });

      if (response.ok) {
        setStatus("sent");
      } else {
        console.error("Email send failed:", await response.text());
        setStatus("idle");
        setSnackbarVisible(true);
      }
    } catch (error) {
      console.error("Email send error:", error);
      setStatus("idle");
      setSnackbarVisible(true);
    } finally {
      setRecaptchaToken("");
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
      }
    }
  }, [canSend, name, email, body, recaptchaToken]);

  const inputClass =
    "h-14 shrink-0 bg-transparent rounded border border-outline px-4 py-2 text-on-surface text-base leading-6 tracking-[0.5px] outline-none placeholder:text-on-surface-variant hover:border-on-surface focus:border-2 focus:border-primary";

  return (
    <section
      id="contactUs"
      className="section-base justify-center bg-surface-container-low transition-colors duration-200"
    >
      <div className="content-wrapper px-4 pt-8 mobile-container lg:px-8 lg:pt-16 lg:max-w-[1500px]">
        <h2 className="display-small text-on-surface text-left mb-4">
          {t("title")}
        </h2>
        <p className="text-on-surface max-w-[38rem]">{t("description")}</p>

        <div className="flex flex-col gap-2 pt-16 pb-24 lg:flex-row lg:pt-24">
          {/* Map */}
          <div className="rounded-xl overflow-hidden shadow-[0px_1px_3px_1px_rgba(0,0,0,0.15),0px_1px_2px_0px_rgba(0,0,0,0.30)] w-full h-[calc(100vw-2rem)] max-h-[400px] lg:w-[600px] lg:h-[450px] lg:max-h-none">
            {consent === "accepted" ? (
              <iframe
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                sandbox="allow-scripts allow-same-origin allow-popups"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps - Rifugio Monti Pallidi"
                src={`https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}&q=Rifugio+Monti+Pallidi`}
              />
            ) : (
              <div className="w-full h-full bg-surface-container flex flex-col items-center justify-center gap-4 px-6 text-center">
                <FaLocationDot className="text-4xl text-on-surface-variant" />
                <p className="text-on-surface-variant text-sm">
                  {tc("mapAddress")}
                </p>
                <Button variant="filled" onClick={accept}>
                  {tc("mapLoadButton")}
                </Button>
              </div>
            )}
          </div>

          {/* Form */}
          <div className="flex flex-1 justify-center">
            {status === "sent" ? (
              <div className="flex-1 pt-12 flex flex-col items-center justify-center max-w-[30rem] lg:pl-16 lg:pt-0">
                <p className="text-on-surface text-center headline-medium">
                  {t("sentSuccessfully")}
                </p>
              </div>
            ) : (
              <div className="flex-1 pt-12 flex flex-col max-w-[30rem] gap-2 lg:pl-16 lg:pt-0">
                <h3 className="headline-medium mb-2 mt-0 text-on-surface">
                  {t("subTitle")}
                </h3>
                <input
                  type="text"
                  placeholder={t("name")}
                  className={inputClass}
                  value={name}
                  maxLength={MAX_NAME_LENGTH}
                  onChange={(e) => setName(e.target.value)}
                  disabled={status === "sending"}
                />
                <input
                  type="email"
                  placeholder={t("email")}
                  className={inputClass}
                  value={email}
                  maxLength={MAX_EMAIL_LENGTH}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "sending"}
                />
                <textarea
                  rows={5}
                  placeholder={t("request")}
                  className="h-full bg-transparent rounded border border-outline px-4 py-2 text-on-surface text-base leading-6 tracking-[0.5px] outline-none resize-none placeholder:text-on-surface-variant hover:border-on-surface focus:border-2 focus:border-primary font-sans"
                  value={body}
                  maxLength={MAX_BODY_LENGTH}
                  onChange={(e) => setBody(e.target.value)}
                  disabled={status === "sending"}
                />
                {/* Privacy consent */}
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={privacyConsent}
                    onChange={(e) => setPrivacyConsent(e.target.checked)}
                    disabled={status === "sending"}
                    className="mt-0.5 w-4 h-4 shrink-0 accent-primary cursor-pointer"
                  />
                  <span className="text-on-surface-variant text-xs leading-4 tracking-[0.4px]">
                    {t.rich("privacyConsent", {
                      privacyLink: (chunks) => (
                        <Link href="/privacy-policy" className="text-primary underline" target="_blank">
                          {chunks}
                        </Link>
                      ),
                    })}
                  </span>
                </label>
                {/* Turnstile */}
                <div ref={recaptchaRef} className="shrink-0" />
                <Button
                  variant="filled"
                  icon={<FaPaperPlane />}
                  disabled={!canSend}
                  onClick={handleSend}
                  className="shrink-0"
                >
                  {t("send")}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Snackbar
        message={t("sendError")}
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
      />
    </section>
  );
}
