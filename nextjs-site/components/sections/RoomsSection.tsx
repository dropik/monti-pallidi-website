"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { FaBookmark, FaArrowLeft } from "react-icons/fa6";
import { Button } from "@/components/ui/Button";
import { Backdrop } from "@/components/ui/Backdrop";
import { Appearable } from "@/components/ui/Appearable";
import { useCardExpansion, type CardPhase } from "@/hooks/useCardExpansion";
import { useSwipe } from "@/hooks/useSwipe";
import { Picture } from "@/components/ui/Picture";
import { cdn } from "@/lib/image";

const roomImages: Record<string, string[]> = {
  doubleRoom: Array.from({ length: 6 }, (_, i) => `${cdn}/images/matrimoniale_${i}.jpg`),
  economyRoom: Array.from({ length: 2 }, (_, i) => `${cdn}/images/economy_${i}.jpg`),
  tripleRoom: Array.from({ length: 4 }, (_, i) => `${cdn}/images/triple_${i}.jpg`),
  alpineRoom: Array.from({ length: 4 }, (_, i) => `${cdn}/images/alpine_${i}.jpg`),
  apartment: Array.from({ length: 4 }, (_, i) => `${cdn}/images/apartment_${i}.jpg`),
};

const rooms = [
  { id: "doubleRoom", translationKey: "doubleRoom", colSpan: 2, bestSeller: true },
  { id: "economyRoom", translationKey: "economyRoom", colSpan: 1, bestSeller: false },
  { id: "tripleRoom", translationKey: "tripleRoom", colSpan: 1, bestSeller: false },
  { id: "alpineRoom", translationKey: "alpineRoom", colSpan: 1, bestSeller: false },
  { id: "apartment", translationKey: "apartment", colSpan: 1, bestSeller: false },
];

export function RoomsSection() {
  const t = useTranslations();
  const locale = useLocale();
  const bookingUrl = `https://secure.iperbooking.net/be/${locale}/rifugio-monti-pallidi/`;
  const [backdropVisible, setBackdropVisible] = useState(false);
  const collapseRef = useRef<(() => void) | null>(null);

  const row1 = rooms.slice(0, 2);
  const row2 = rooms.slice(2, 5);

  const handlePhaseChange = useCallback((collapse: () => void, phase: CardPhase) => {
    if (phase === "expanding" || phase === "expanded") {
      setBackdropVisible(true);
      collapseRef.current = collapse;
    } else if (phase === "shrinking") {
      setBackdropVisible(false);
    } else if (phase === "idle") {
      collapseRef.current = null;
    }
  }, []);

  return (
    <section
      id="rooms"
      className="section-base justify-center p-4 flex-col mobile-container mx-auto text-on-surface lg:flex-row lg:pt-16 lg:pb-16 lg:px-0 lg:max-w-none lg:mx-0"
    >
      <Backdrop
        visible={backdropVisible}
        onClick={() => collapseRef.current?.()}
      />

      <div className="content-wrapper p-0 mobile-container box-content lg:px-8 lg:max-w-[1500px] lg:box-border">
        <h2 className="display-small text-left ml-0 mt-24 mb-24 text-on-surface text-[2.5rem] lg:text-[2.81rem]">
          {t("roomsSection.title")}
        </h2>

        <div className="flex flex-col items-center px-8 gap-8 lg:flex-row lg:justify-between lg:px-16 lg:gap-0">
          <img src={`${cdn}/images/elf.png`} alt="nano" className="w-[186px]" />
          <Appearable className="flex flex-col justify-end m-0 p-0 w-auto lg:pb-8 lg:px-24 lg:mr-24">
            <h3 className="headline-large mb-8">{t("roomsSection.headline")}</h3>
            <p className="mb-8">{t("roomsSection.description")}</p>
          </Appearable>
          <div className="hidden lg:block lg:w-[186px] lg:shrink-0" />
        </div>

        <div className="pt-8 lg:pt-24">
          <div className="flex flex-col gap-2 lg:flex-row">
            {row1.map((room) => (
              <RoomCard key={room.id} room={room} bookingUrl={bookingUrl} t={t} onPhaseChange={handlePhaseChange} />
            ))}
          </div>
          <div className="flex flex-col gap-2 lg:flex-row lg:mt-2">
            {row2.map((room) => (
              <RoomCard key={room.id} room={room} bookingUrl={bookingUrl} t={t} onPhaseChange={handlePhaseChange} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RoomCard({
  room,
  bookingUrl,
  t,
  onPhaseChange,
}: {
  room: (typeof rooms)[number];
  bookingUrl: string;
  t: ReturnType<typeof useTranslations>;
  onPhaseChange: (collapse: () => void, phase: CardPhase) => void;
}) {
  const images = roomImages[room.id];
  const flexBasis = room.colSpan === 2 ? "flex-[2]" : "flex-1";
  const [slideIndex, setSlideIndex] = useState(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const bookTextRef = useRef<HTMLSpanElement>(null);

  const {
    phase, cardClasses, placeholderStyle, cardStyle, imageStyle,
    moreHeight, bookTextWidth, expand, collapse, onTransitionEnd,
  } = useCardExpansion({ cardRef, moreContainerRef: moreRef, bookTextRef, cardId: room.id });

  // Notify parent of phase changes
  const prevPhaseRef = useRef<CardPhase>("idle");
  useEffect(() => {
    if (prevPhaseRef.current !== phase) {
      prevPhaseRef.current = phase;
      onPhaseChange(collapse, phase);
    }
  }, [phase, collapse, onPhaseChange]);

  useSwipe({
    elementRef: imageRef,
    enabled: phase === "expanded",
    onSwipeLeft: () => setSlideIndex((i) => Math.min(i + 1, images.length - 1)),
    onSwipeRight: () => setSlideIndex((i) => Math.max(i - 1, 0)),
  });

  const isIdle = phase === "idle";

  return (
    <>
      {placeholderStyle && <div style={placeholderStyle} />}

      <div
        ref={cardRef}
        className={`relative flex flex-col rounded-xl cursor-pointer select-none bg-surface transition-[background-color,box-shadow,scale] duration-200 overflow-y-hidden lg:overflow-y-visible ${flexBasis} ${isIdle ? "hover:scale-[1.01] hover:z-[100]" : ""} ${cardClasses}`}
        style={cardStyle}
        onClick={isIdle ? expand : undefined}
        onTransitionEnd={onTransitionEnd}
      >
        {/* Go-back button */}
        <div className="card-go-back absolute top-4 left-4">
          <Button
            variant="icon"
            colorScheme="dark-primary"
            icon={<FaArrowLeft />}
            onClick={(e) => { e.stopPropagation(); collapse(); }}
          />
        </div>

        {/* Image with stacked fade layers */}
        <div
          ref={imageRef}
          className="card-image relative overflow-hidden bg-surface rounded-xl h-[calc(100vw/4*3)] max-h-[375px] shrink-0 lg:h-[calc(100vw/4)]"
          style={imageStyle}
        >
          {images.map((img, i) => (
            <div
              key={img}
              className="absolute inset-0 transition-opacity duration-500"
              style={{ opacity: i === slideIndex ? 1 : 0 }}
            >
              <Picture src={img} alt="" fill />
            </div>
          ))}
          {room.bestSeller && (
            <span className="absolute top-4 right-4 text-on-primary label-medium z-[1]">
              {t("roomsSection.bestSeller")}
            </span>
          )}
          <div className="card-slideshow-controls absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-[1]">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => { e.stopPropagation(); setSlideIndex(i); }}
                className={`group relative h-3 border border-primary-container rounded-lg box-border cursor-pointer transition-[background-color,width] duration-[0.2s,0.3s] ${
                  i === slideIndex ? "w-12 bg-primary-container" : "w-4 bg-transparent"
                }`}
              >
                <div className="absolute inset-0 rounded-lg transition-colors duration-200 group-hover:bg-[rgba(255,218,218,0.08)] group-active:bg-[rgba(255,218,218,0.12)]" />
              </button>
            ))}
          </div>
        </div>

        {/* Room Description Heading */}
        <div className="pt-4 px-4 mb-4 box-border">
          <h4 className="headline-medium m-0">{t(`${room.translationKey}.name`)}</h4>
          <span className="label-medium">{t(`${room.translationKey}.occupancy`)}</span>
        </div>

        {/* Content Row — mt-auto aligns across cards; card-content-row for mobile expanded stretch */}
        <div className="card-content-row w-full flex flex-col items-end px-4 pb-4 gap-4 box-border mt-auto lg:flex-row lg:justify-between">
          <div className="flex-1 w-full">
            <p className="body-small min-h-10 max-w-[35rem] self-start">
              {t(`${room.translationKey}.description`)}
            </p>
            <div
              ref={moreRef}
              className="card-more-container"
              style={moreHeight > 0 ? { height: moreHeight } : undefined}
            >
              <div>
                <div className="pt-4">
                  <span className="label-medium">{t("roomsSection.services")}</span>
                  <p className="body-small mb-8">
                    {(t.raw(`${room.translationKey}.services`) as string[]).join(" | ")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking button */}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-book-button block h-10 w-fit rounded-full bg-primary text-on-primary font-medium text-sm tracking-[0.1px] no-underline overflow-hidden cursor-pointer select-none transition-[box-shadow,background-color,color] duration-200 hover:shadow-[0px_1px_3px_1px_rgba(0,0,0,0.15),0px_1px_2px_rgba(0,0,0,0.3)] active:shadow-none shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-full flex items-center justify-center px-[13px] hover:bg-[var(--on-primary-hover)] active:bg-[var(--on-primary-focus)]">
              <span className="text-sm flex items-center"><FaBookmark /></span>
              <span ref={bookTextRef} className="card-book-text" style={bookTextWidth ? { width: bookTextWidth } : undefined}>
                <span className="pl-3">{t("header.bookNow")}</span>
              </span>
            </div>
          </a>
        </div>
      </div>
    </>
  );
}
