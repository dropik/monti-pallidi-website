"use client";

import { useTranslations } from "next-intl";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { Appearable } from "@/components/ui/Appearable";
import { cdn } from "@/lib/image";

export function ShuttleSection() {
  const t = useTranslations("shuttleSection");
  const steps = t.raw("steps") as string[];

  return (
    <section
      id="shuttle"
      className="section-base justify-center"
    >
      <div className="content-wrapper px-4 mobile-container lg:px-8 lg:max-w-[1500px]">
        <div className="flex flex-col-reverse gap-8 pt-8 pb-8 items-center lg:flex-row lg:gap-16 lg:pt-48 lg:pb-32">
          <ImageContainer
            src={`${cdn}/images/shuttle.jpg`}
            className="w-full mt-4 mb-4 transition-transform duration-200 hover:scale-[1.01] lg:w-[calc(100vw/3)] lg:max-w-[500px] lg:mt-0 lg:mb-0"
          />

          {/* Text */}
          <Appearable>
            <h3 className="display-small text-on-surface mt-4 mb-12 text-[2.25rem] lg:text-[2.81rem]">
              {t("title")}
            </h3>
            <p className="text-on-surface">
              {t("descriptionPart1")}
              <b>Pian Frataces</b>
              {t("descriptionPart2")}
              <b>Pecol</b>
              {t("descriptionPart3")}
            </p>
            <ul className="mt-4 list-disc pl-10">
              {steps.map((step, i) => (
                <li
                  key={i}
                  className="label-large mb-3 text-on-surface"
                >
                  {step}
                </li>
              ))}
            </ul>
          </Appearable>
        </div>
      </div>
    </section>
  );
}
