"use client";

import { useTranslations, useLocale } from "next-intl";
import { FaBookmark } from "react-icons/fa6";
import { Button } from "@/components/ui/Button";
import { cdn } from "@/lib/image";

export function MainSection() {
  const t = useTranslations();
  const locale = useLocale();
  const bookingUrl = `https://secure.iperbooking.net/be/${locale}/rifugio-monti-pallidi/`;

  return (
    <section
      id="main"
      className="section-base justify-center h-[1300px] flex-col items-center"
    >
      {/* Background */}
      <div className="bg-layer h-[1300px]">
        <picture className="absolute inset-0">
          <source media="(min-width:1024px)" srcSet={`${cdn}/images/background_main.webp`} type="image/webp" />
          <source media="(min-width:1024px)" srcSet={`${cdn}/images/background_main.jpg`} />
          <source srcSet={`${cdn}/images/background_main_mobile.webp`} type="image/webp" />
          <img
            src={`${cdn}/images/background_main_mobile.jpg`}
            alt=""
            className="h-full w-full object-cover"
            loading="eager"
          />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0,0,0,0.25)_8%,rgba(0,0,0,0.2)_33%,rgba(0,0,0,0.1)_70%,rgba(0,0,0,0.25)_90%)]" />
      </div>

      {/* Headline */}
      <div className="w-full h-auto flex flex-row justify-center pt-16 lg:h-screen lg:pt-0">
        <div className="hidden lg:block lg:flex-1" />
        <div className="flex-1 flex flex-col justify-center">
          <div className="flex flex-row justify-center">
            <h1 className="font-bold tracking-[-0.25px] text-on-primary w-auto mx-12 text-center text-5xl mt-24 lg:display-large lg:w-[30rem] lg:mx-0 lg:mr-8 lg:text-left">
              {t("mainSection.title")}
              <img
                src={`${cdn}/images/mountain.png`}
                alt="montagna"
                width={57}
                height={57}
                className="-translate-y-[2px] inline-block ml-4"
              />
            </h1>
          </div>
        </div>
      </div>

      {/* Secondary */}
      <div className="flex-grow flex flex-col justify-end px-4 pb-16 mobile-container lg:justify-center lg:px-32 lg:pb-0 lg:max-w-none">
        <div className="flex justify-center">
          <h2 className="max-w-[60rem] text-center text-on-primary title-large">
            {t("mainSection.description")}
          </h2>
        </div>
        <div className="flex justify-center mt-12 mb-8 w-full lg:mt-8 lg:w-auto">
          <Button variant="filled" icon={<FaBookmark />} href={bookingUrl} target="_blank" className="w-full lg:w-auto">
            {t("header.bookNow")}
          </Button>
        </div>
      </div>
    </section>
  );
}
