"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useTranslations } from "next-intl";
import { FaAngleDown } from "react-icons/fa6";
import { Button } from "@/components/ui/Button";
import { Backdrop } from "@/components/ui/Backdrop";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { useDishExpansion, type DishPhase } from "@/hooks/useDishExpansion";
import { cdn } from "@/lib/image";

const dishImages: Record<string, string> = {
  spatzle: `${cdn}/images/spatzle.jpg`,
  polenta: `${cdn}/images/polenta.jpg`,
  tagliere: `${cdn}/images/tagliere.jpg`,
  strudel: `${cdn}/images/strudel.jpg`,
  kaiser: `${cdn}/images/kaiser.jpg`,
  dolce: `${cdn}/images/dolce.jpg`,
};

export function RestaurantSection() {
  const t = useTranslations();
  const dishes = t.raw("dishes") as Array<{
    id: string;
    name: string;
    description: string;
  }>;

  const [expandedDishId, setExpandedDishId] = useState<string | null>(null);
  const [backdropVisible, setBackdropVisible] = useState(false);

  const handleDishToggle = useCallback((dishId: string) => {
    setExpandedDishId(prev => prev === dishId ? null : dishId);
  }, []);

  const handleDishPhaseChange = useCallback((phase: DishPhase, isDesktop: boolean) => {
    if (!isDesktop) return;
    if (phase === "expanding" || phase === "expanded") {
      setBackdropVisible(true);
    } else if (phase === "shrinking") {
      setBackdropVisible(false);
    }
  }, []);

  const handleBackdropClick = useCallback(() => {
    setExpandedDishId(null);
  }, []);

  return (
    <section
      id="restaurant"
      className="section-base justify-center pt-20 pb-32 lg:pt-24"
    >
      <Backdrop
        visible={backdropVisible}
        onClick={handleBackdropClick}
        light
      />

      <div className="content-wrapper px-4 mobile-container lg:px-8 lg:max-w-[1500px]">
        <h3 className="display-small text-on-surface mt-8 mb-12 lg:mt-16">
          {t("restaurantSection.title")}
        </h3>
        <p className="max-w-[33rem] text-on-surface">
          {t("restaurantSection.description")}
        </p>

        {/* Dishes Container */}
        <div className="flex flex-col gap-8 pt-8 mt-8 bg-surface rounded-3xl text-on-surface-variant overflow-hidden lg:bg-surface-dim lg:mt-16 lg:pt-16 lg:gap-16">
          <h4 className="text-center m-0 headline-large text-on-surface lg:text-on-surface-variant">
            {t("restaurantSection.dishesTitle")}
          </h4>

          {/* Scrollable row of dish cards */}
          <div className="flex flex-col gap-2 p-0 w-full box-border overflow-visible lg:flex-row lg:px-8 lg:pb-4 lg:pt-4 lg:overflow-x-auto">
            {dishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                expanded={expandedDishId === dish.id}
                onToggle={() => handleDishToggle(dish.id)}
                onPhaseChange={handleDishPhaseChange}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DishCard({
  dish,
  expanded,
  onToggle,
  onPhaseChange,
}: {
  dish: { id: string; name: string; description: string };
  expanded: boolean;
  onToggle: () => void;
  onPhaseChange: (phase: DishPhase, isDesktop: boolean) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  const {
    phase, isDesktop, cardClasses, placeholderStyle, cardStyle,
    moreHeight, chevronFlipped, onTransitionEnd,
  } = useDishExpansion({ cardRef, moreContainerRef: moreRef, cardId: dish.id, expanded });

  const prevPhaseRef = useRef<DishPhase>("idle");
  useEffect(() => {
    if (prevPhaseRef.current !== phase) {
      prevPhaseRef.current = phase;
      onPhaseChange(phase, isDesktop);
    }
  }, [phase, isDesktop, onPhaseChange]);

  const isIdle = phase === "idle";

  return (
    <>
      {placeholderStyle && <div style={placeholderStyle} />}
      <div
        ref={cardRef}
        className={`dish-card relative rounded-xl cursor-pointer select-none bg-surface-container w-full max-w-none shrink-0 box-border transition-[background-color,box-shadow,scale] duration-200 ${isIdle ? "hover:scale-[1.01] hover:z-[100]" : ""} lg:w-[calc(100vw/3)] lg:max-w-[500px] ${cardClasses}`}
        style={cardStyle}
        onClick={onToggle}
        onTransitionEnd={onTransitionEnd}
      >
        <ImageContainer src={dishImages[dish.id] || ""} className="card-image w-full" />

        {/* Content */}
        <div className="flex items-start w-full box-border justify-between p-4 select-none">
          <div className="flex-1 pr-4 min-h-10">
            <h5 className="title-large m-0">{dish.name}</h5>
            <div
              ref={moreRef}
              className="dish-more-container"
              style={moreHeight > 0 ? { height: moreHeight } : undefined}
            >
              <div>
                <p className="pt-8">{dish.description}</p>
              </div>
            </div>
          </div>
          <Button
            variant="icon"
            icon={<FaAngleDown />}
            className={`transition-[transform,background-color] duration-300 ${chevronFlipped ? "scale-y-[-1]" : ""}`}
            onClick={(e) => { e.stopPropagation(); onToggle(); }}
          />
        </div>
      </div>
    </>
  );
}
