"use client";

import { useState, useCallback, useEffect } from "react";
import { useTranslations } from "next-intl";
import {
  FaTemperatureHigh,
  FaAngleLeft,
  FaAngleRight,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { FaRegSnowflake } from "react-icons/fa6";
import { Button } from "@/components/ui/Button";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { Appearable } from "@/components/ui/Appearable";
import { cdn } from "@/lib/image";

const activityImages: Record<string, string> = {
  trekking: `${cdn}/images/trekking.jpg`,
  ferrate: `${cdn}/images/ferrate.jpg`,
  cycling: `${cdn}/images/cycling.jpg`,
  mountainBike: `${cdn}/images/mountain_bike.jpg`,
  climbing: `${cdn}/images/climbing.jpg`,
  marmots: `${cdn}/images/marmots.jpg`,
  walks: `${cdn}/images/walks.jpg`,
  ski: `${cdn}/images/ski.jpg`,
  ciaspole: `${cdn}/images/ciaspole.jpg`,
  skiAlpinism: `${cdn}/images/ski_alpinism.jpg`,
  iceSkating: `${cdn}/images/skating.jpg`,
  wellness: `${cdn}/images/wellness.jpg`,
};

export function SeasonsSection() {
  const t = useTranslations();
  const seasonActivities = t.raw("seasonActivities") as Array<{
    id: string;
    name: string;
    iconName: string;
    description: string;
    activities: Array<{
      id: string;
      name: string;
      description: string;
      url: string;
    }>;
  }>;

  const [activeSeasonIndex, setActiveSeasonIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  const activeSeason = seasonActivities[activeSeasonIndex];
  const activities = activeSeason?.activities ?? [];

  useEffect(() => {
    const isWinter = activeSeason?.id === "winter";
    document.documentElement.classList.toggle("winter", isWinter);
    return () => document.documentElement.classList.remove("winter");
  }, [activeSeason?.id]);

  useEffect(() => {
    if (direction === null) return;
    const id = requestAnimationFrame(() => setDirection(null));
    return () => cancelAnimationFrame(id);
  }, [direction]);

  const handleTabClick = useCallback((index: number) => {
    if (index === activeSeasonIndex) return;
    setActiveSeasonIndex(index);
    setActiveIndex(0);
    setDirection(null);
  }, [activeSeasonIndex]);

  const goLeft = useCallback(() => {
    setDirection("left");
    setActiveIndex(prev => (prev - 1 + activities.length) % activities.length);
  }, [activities.length]);

  const goRight = useCallback(() => {
    setDirection("right");
    setActiveIndex(prev => (prev + 1) % activities.length);
  }, [activities.length]);

  return (
    <section
      id="seasons"
      className="section-base flex-col items-center px-4 mobile-container mx-auto lg:px-0 lg:max-w-none lg:mx-0"
    >
      <div className="content-wrapper flex flex-col items-center p-0 lg:px-8">
        {/* Title */}
        <h2 className="text-on-surface headline-large text-center mt-16 mb-16 max-w-[45rem] lg:mt-24 lg:mb-24">
          {t("activitiesSection.subTitle")}
        </h2>

        {/* Tab Buttons */}
        <div className="flex w-full lg:w-auto">
          {seasonActivities.map((season, i) => {
            const isActive = i === activeSeasonIndex;
            const isWarm = season.id === "summer";

            return (
              <button
                key={season.id}
                onClick={() => handleTabClick(i)}
                className={`group relative block h-10 w-auto flex-grow border border-outline border-r-0 overflow-hidden label-medium cursor-pointer select-none transition-colors duration-200
                  ${i === 0 ? "rounded-l-full" : ""}
                  ${i === seasonActivities.length - 1 ? "rounded-r-full !border-r border-r-outline" : ""}
                  ${isActive && isWarm ? "bg-warm-secondary-container text-warm-on-secondary-container" : ""}
                  ${isActive && !isWarm ? "bg-cold-secondary-container text-cold-on-secondary-container" : ""}
                  ${!isActive ? "bg-transparent text-on-surface" : ""}
                  lg:w-40 lg:flex-grow-0
                `}
              >
                <div className={`h-full flex items-center justify-center px-4 gap-2 transition-colors duration-200 ${
                  isWarm
                    ? "group-hover:bg-[var(--warm-primary-hover)] group-active:bg-[var(--warm-primary-focus)]"
                    : "group-hover:bg-[var(--cold-primary-hover)] group-active:bg-[var(--cold-primary-focus)]"
                }`}>
                  {season.id === "summer" ? (
                    <FaTemperatureHigh className="m-0" />
                  ) : (
                    <FaRegSnowflake className="m-0" />
                  )}
                  <span className="hidden lg:inline">{season.name}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="relative flex items-center w-full pt-8 pb-24">
          {activeSeason && (
            <Appearable key={activeSeasonIndex} className="w-full" fast>
              <div className="flex w-full justify-center">
                <div className="flex flex-col-reverse items-center gap-2 w-full lg:flex-row lg:gap-24">
                  {/* Cards Column */}
                  <div className="flex-1 w-full">
                    <div className="relative h-[45rem]">
                      {activities.map((activity, i) => {
                        const isActive = i === activeIndex;
                        const entering = isActive && direction !== null;

                        let wrapperClass: string;
                        if (!isActive) {
                          wrapperClass = "absolute inset-0 flex flex-col justify-center opacity-0 pointer-events-none";
                        } else if (entering) {
                          wrapperClass = `absolute inset-0 flex flex-col justify-center opacity-0 ${direction === "right" ? "translate-x-[50px]" : "translate-x-[-50px]"}`;
                        } else {
                          wrapperClass = "absolute inset-0 flex flex-col justify-center opacity-100 translate-x-0";
                        }

                        return (
                          <div
                            key={activity.id}
                            className={wrapperClass}
                            style={isActive && !entering ? { transition: "opacity 200ms, translate 200ms" } : undefined}
                          >
                            <div className="flex flex-col bg-surface-container text-on-surface-variant rounded-xl w-full cursor-pointer select-none transition-[scale] duration-200 hover:scale-[1.01]">
                              <ImageContainer src={activityImages[activity.id] || ""} className="w-full" />
                              <div className="flex flex-col p-4 pt-0 flex-1 justify-between">
                                <div>
                                  <h4 className="headline-medium mt-8 mb-6">
                                    {activity.name}
                                  </h4>
                                  <p className="body-small max-w-[28rem] mb-12">
                                    {activity.description}
                                  </p>
                                </div>
                                <div className="flex w-full box-border justify-end">
                                  <Button variant="text" icon={<FaArrowUpRightFromSquare className="!text-xs" />} href={activity.url} target="_blank">
                                    {t("activitiesSection.discoverMore")}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Mobile Navigation */}
                    <div className="flex lg:hidden justify-center gap-2 pt-4">
                      <Button variant="outlined" icon={<FaAngleLeft />} onClick={goLeft} />
                      <Button variant="outlined" icon={<FaAngleRight />} onClick={goRight} />
                    </div>
                  </div>

                  {/* Text + Nav Column */}
                  <div className="flex-1">
                    <div className="flex flex-col justify-end pb-0 lg:pb-8">
                      <h3 className="display-small text-on-surface mb-12">
                        {activeSeason.name}
                      </h3>
                      <p className="text-on-surface">
                        {activeSeason.description}
                      </p>
                    </div>
                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex lg:gap-2 lg:pt-4 lg:justify-center">
                      <Button variant="outlined" icon={<FaAngleLeft />} onClick={goLeft} />
                      <Button variant="outlined" icon={<FaAngleRight />} onClick={goRight} />
                    </div>
                  </div>
                </div>
              </div>
            </Appearable>
          )}
        </div>
      </div>
    </section>
  );
}
