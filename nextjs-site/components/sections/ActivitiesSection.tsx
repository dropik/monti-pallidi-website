"use client";

import { useTranslations } from "next-intl";
import { Appearable } from "@/components/ui/Appearable";
import { Picture } from "@/components/ui/Picture";
import { cdn } from "@/lib/image";

export function ActivitiesSection() {
  const t = useTranslations("activitiesSection");

  return (
    <section
      id="activities"
      className="section-base justify-center h-[110vh] max-h-[1100px] box-border"
    >
      {/* Background */}
      <div className="bg-layer">
        <Picture src={`${cdn}/images/activities_main.jpg`} alt="" fill />
        <div className="absolute inset-0 bg-overlay mix-blend-hard-light" />
      </div>

      {/* Content */}
      <div className="content-wrapper px-4 lg:px-8">
        <div className="flex flex-col h-full lg:flex-row">
          <div className="flex-0 lg:flex-1" />
          <div className="flex-1 h-full flex justify-center">
            <div className="flex flex-col items-center justify-center max-w-[35rem] lg:items-start">
              <Appearable>
                <h2 className="display-medium text-on-primary m-0 mb-4 text-5xl px-16 text-center lg:text-[3.5625rem] lg:mb-2 lg:px-0 lg:text-left">
                  {t("title")}
                </h2>
                <p className="text-on-primary text-center lg:text-left">
                  {t("description")}
                </p>
              </Appearable>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
