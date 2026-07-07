"use client";

import { useTranslations } from "next-intl";
import { Slideshow } from "@/components/ui/Slideshow";
import { Appearable } from "@/components/ui/Appearable";
import { Picture } from "@/components/ui/Picture";
import { cdn } from "@/lib/image";

export function RifugioSection() {
  const t = useTranslations();

  return (
    <section
      id="rifugio"
      className="section-base items-center justify-center h-screen max-h-[1100px] text-on-primary min-h-[600px] lg:min-h-0"
    >
      {/* Background Slider */}
      <Slideshow
        autoPlay
        className="absolute inset-0"
        overlay={<div className="absolute inset-0 bg-overlay mix-blend-hard-light" />}
        slides={[
          <Picture key="1" src={`${cdn}/images/rifugio_slide1.jpg`} alt="" fill />,
          <Picture key="2" src={`${cdn}/images/rifugio_slide2.jpg`} alt="" fill />,
        ]}
      />

      {/* Content */}
      <div className="content-wrapper flex items-center p-0 lg:px-8">
        <div className="flex-1 flex justify-center p-4 mobile-container mx-auto lg:p-0 lg:max-w-none lg:mx-0">
          <div className="w-auto lg:w-[27rem]">
            <h2 className="display-small text-left text-[2.5rem] mb-16 lg:text-[2.81rem] lg:mb-24">
              {t("header.rifugio")}
            </h2>
            <Appearable>
              <h3 className="headline-large text-on-primary">
                {t("natureSection.title")}
              </h3>
              <p className="text-on-primary">{t("natureSection.description")}</p>
            </Appearable>
          </div>
        </div>
        <div className="hidden lg:block lg:flex-1" />
      </div>
    </section>
  );
}
