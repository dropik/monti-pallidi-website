"use client";

import { useTranslations } from "next-intl";
import { FaEnvelope, FaPhone, FaLocationDot, FaFacebook } from "react-icons/fa6";
import { Button } from "@/components/ui/Button";
import { useConsent } from "@/contexts/ConsentContext";
import { Link } from "@/i18n/navigation";
import { cdn } from "@/lib/image";

const partners = [
  { id: "fassa", title: "Val di Fassa", href: "https://www.fassa.com/", image: `${cdn}/images/val_di_fassa.png`, width: 58, height: 80 },
  { id: "trentino", title: "Trentino", href: "https://www.visittrentino.info/", image: `${cdn}/images/trentino.png`, width: 121, height: 40 },
  { id: "superski", title: "Dolomiti Superski", href: "https://www.dolomitisuperski.com/", image: `${cdn}/images/dolomiti_superski.png`, width: 150, height: 38 },
];

const partners2 = [
  { id: "vfd", title: "Via Ferrata Dolomites", href: "https://via-ferrata-dolomites.com/", image: `${cdn}/images/vfd.png`, width: 183, height: 30 },
  { id: "ssd", title: "Ski Safari Dolomites", href: "https://ski-safari-dolomites.com/", image: `${cdn}/images/ssd.png`, width: 183, height: 30 },
  { id: "dd", title: "Discovery Dolomites", href: "https://www.discoverydolomites.com/", image: `${cdn}/images/dd.png`, width: 183, height: 30 },
];

export function Footer() {
  const t = useTranslations("footer");
  const { reset } = useConsent();

  const linkClass = "text-inverse-on-surface no-underline hover:underline opacity-70 hover:opacity-100 transition-opacity";

  return (
    <footer className="section-base justify-center bg-inverse-surface px-8 py-12 lg:px-16">
      <div className="flex flex-col items-center gap-10 w-full max-w-[900px]">
        {/* Top: Contacts + Legal */}
        <div className="flex flex-col items-center gap-8 w-full lg:flex-row lg:justify-between lg:items-start">
          {/* Column 1: Gnomo + Contact Info */}
          <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-start lg:gap-6">
            <div
              className="w-[100px] h-[81px] shrink-0 bg-[url('/images/gnomo.svg')] bg-contain bg-no-repeat bg-center brightness-0 invert opacity-80"
            />
            <div className="flex flex-col items-center gap-2 lg:items-start">
              <a href="mailto:rifugio@montipallidi.it" className={`flex items-center gap-2 label-large ${linkClass}`}>
                <FaEnvelope className="text-sm shrink-0" />
                <span>rifugio@montipallidi.it</span>
              </a>
              <a href="tel:+390462602288" className={`flex items-center gap-2 label-large ${linkClass}`}>
                <FaPhone className="text-sm shrink-0" />
                <span>+39 0462 602288</span>
              </a>
              <span className="flex items-center gap-2 text-inverse-on-surface opacity-60 label-medium select-text">
                <FaLocationDot className="text-sm shrink-0" />
                <span>{t("address")}</span>
              </span>
            </div>
          </div>

          {/* Column 2: Legal Links */}
          <div className="flex flex-col items-center gap-2 lg:items-end">
            <Link href="/privacy-policy" className={`label-medium ${linkClass}`}>
              {t("privacyPolicy")}
            </Link>
            <button
              type="button"
              onClick={reset}
              className="label-medium text-inverse-on-surface bg-transparent border-none cursor-pointer p-0 opacity-70 hover:opacity-100 hover:underline transition-opacity"
            >
              {t("cookieSettings")}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-inverse-on-surface/10" />

        {/* Bottom: Partners + Copyright */}
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-wrap justify-center items-center gap-10 lg:gap-16">
            {partners.map((p) => (
              <a
                key={p.id}
                className="block bg-contain bg-no-repeat bg-center"
                title={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundImage: `url('${p.image}')`,
                  width: p.width,
                  height: p.height,
                }}
              />
            ))}
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-14 opacity-70">
            {partners2.map((p) => (
              <a
                key={p.id}
                className="block bg-contain bg-no-repeat bg-center"
                title={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundImage: `url('${p.image}')`,
                  width: p.width,
                  height: p.height,
                }}
              />
            ))}
          </div>
          <div className="flex items-center justify-center gap-4 w-full">
            <span className="label-medium text-inverse-on-surface opacity-50">
              &copy; {new Date().getFullYear()} Rifugio Monti Pallidi
            </span>
            <Button variant="icon" colorScheme="dark-primary" icon={<FaFacebook />} href="https://www.facebook.com/rifugiomontipallidi/" target="_blank" title="Facebook" />
          </div>
        </div>
      </div>
    </footer>
  );
}
