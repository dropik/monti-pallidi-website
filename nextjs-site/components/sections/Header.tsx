"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { FaBookmark, FaBars, FaXmark, FaCaretDown } from "react-icons/fa6";
import { Button } from "@/components/ui/Button";
import { cdn } from "@/lib/image";

const locales = [
  { code: "it" as const, name: "Italiano", flag: `${cdn}/images/italy.png` },
  { code: "de" as const, name: "Deutsch", flag: `${cdn}/images/germany.png` },
  { code: "en" as const, name: "English", flag: `${cdn}/images/uk.png` },
  { code: "ru" as const, name: "Русский", flag: `${cdn}/images/russia.png` },
];

type HeaderState = "initial" | "hidden" | "shrinked";

export function Header({ forceShrunk }: { forceShrunk?: boolean } = {}) {
  const t = useTranslations("header");
  const locale = useLocale();
  const bookingUrl = `https://secure.iperbooking.net/be/${locale}/rifugio-monti-pallidi/`;
  const currentLocale = locales.find((l) => l.code === locale) || locales[0];
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const [headerState, setHeaderState] = useState<HeaderState>(forceShrunk ? "shrinked" : "initial");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRefs = useRef<(HTMLElement | null)[]>([null, null, null, null]);
  const [activeNavIndex, setActiveNavIndex] = useState<number | null>(null);
  const navClickTarget = useRef<number | null>(null);
  const [clickNavigating, setClickNavigating] = useState(false);
  const [pillStyle, setPillStyle] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

  const sectionIds = ["rooms", "restaurant", "rifugio", "activities"];

  useEffect(() => {
    if (forceShrunk) return;

    const update = () => {
      if (mobileMenuOpen) return;

      const mainSection = document.getElementById("main");
      const rect = mainSection?.getBoundingClientRect();
      const isMainVisible = rect ? rect.bottom > 0 : true;

      if (!isMainVisible) {
        setHeaderState("shrinked");
      } else if (window.scrollY > 100) {
        setHeaderState("hidden");
      } else {
        setHeaderState("initial");
      }

      const headerHeight = 105;
      let detected: number | null = null;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section && section.getBoundingClientRect().top <= headerHeight + 1) {
          detected = i;
          break;
        }
      }

      if (navClickTarget.current !== null) {
        if (detected === navClickTarget.current) {
          navClickTarget.current = null;
          setClickNavigating(false);
        } else {
          return;
        }
      }

      setActiveNavIndex(detected);
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, [mobileMenuOpen, forceShrunk]);

  useEffect(() => {
    if (activeNavIndex === null) {
      setPillStyle(null);
      return;
    }
    const button = navRefs.current[activeNavIndex];
    if (!button) return;
    if (mobileMenuOpen) {
      setPillStyle({ x: button.offsetLeft, y: button.offsetTop, width: button.offsetWidth, height: button.offsetHeight });
    } else {
      const btnRect = button.getBoundingClientRect();
      setPillStyle({ x: btnRect.x, y: btnRect.y, width: btnRect.width, height: btnRect.height });
    }
  }, [activeNavIndex, headerState, mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!langMenuOpen) return;

    const close = () => setLangMenuOpen(false);
    const handleClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        close();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", close);
    };
  }, [langMenuOpen]);

  const navColorScheme = (headerState === "shrinked" || mobileMenuOpen) ? "primary" as const : undefined;
  const navItems = [
    { href: "#rooms", label: t("rooms") },
    { href: "#restaurant", label: t("restaurant") },
    { href: "#rifugio", label: t("rifugio") },
    { href: "#activities", label: t("activities") },
  ];

  return (
    <header className={`fixed flex justify-between items-center z-[9999] p-4 lg:pl-8 lg:pr-8 left-0 right-0 transition-[top,background-color,box-shadow] duration-[0.4s,0.2s,0.2s] ${
      headerState === "hidden" ? "-top-56" : "top-0"
    } ${
      headerState === "shrinked" ? "bg-surface-container shadow-[0px_2px_6px_2px_rgba(0,0,0,0.15),0px_1px_2px_rgba(0,0,0,0.3)]" : ""
    }`}>
      {/* Logo */}
      <a
        title="Monti Pallidi"
        className={`block bg-contain bg-no-repeat transition-[filter] duration-200 z-[9999] ${
          headerState === "shrinked" || mobileMenuOpen
            ? "w-[260px] h-[30px] shrink bg-[url('/images/logo_shrinked.svg')] bg-bottom lg:w-[314px] lg:h-[73px] lg:shrink-0 lg:mr-8 lg:bg-center"
            : "w-[260px] h-[30px] shrink bg-[url('/images/logo_shrinked.svg')] bg-bottom brightness-0 invert lg:w-[272px] lg:h-[174px] lg:shrink-0 lg:mr-8 lg:bg-[url('/images/logo_main.svg')] lg:bg-center"
        }`}
        href="/"
        style={headerState === "shrinked" || mobileMenuOpen ? {
          filter: "var(--logo-filter)"
        } : undefined}
      />

      {/* Navigation Actions */}
      <div className={`fixed flex flex-col gap-4 top-0 bottom-0 ${mobileMenuOpen ? "left-0" : "-left-[100vw]"} w-screen box-border transition-[left] duration-[0.4s] bg-surface justify-end pb-32 px-4 items-center lg:relative lg:flex-row lg:flex-wrap lg:top-auto lg:bottom-auto lg:left-auto lg:w-auto lg:transition-none lg:bg-transparent lg:justify-start lg:pb-0 lg:px-0 lg:gap-4 ${
        headerState === "shrinked" ? "lg:pt-0" : "lg:pt-8"
      }`}>
        {/* Navigation Pill */}
        {!forceShrunk && <div
          className={`${mobileMenuOpen ? "block absolute top-0 left-0" : "hidden lg:block fixed left-0"} border border-outline rounded-full transition-[transform,width] pointer-events-none ${
            pillStyle ? "" : "!hidden"
          }`}
          style={pillStyle ? {
            height: pillStyle.height,
            transform: mobileMenuOpen
              ? `translate(${pillStyle.x}px, ${pillStyle.y}px)`
              : `translateX(${pillStyle.x}px)`,
            width: pillStyle.width,
            transitionDuration: clickNavigating ? "0.6s" : "0.2s",
          } : undefined}
        />}

        {!forceShrunk && navItems.map((item, i) => (
          <Button
            key={item.href}
            ref={(el) => { navRefs.current[i] = el; }}
            variant="nav"
            colorScheme={navColorScheme}
            href={item.href}
            onClick={() => {
              setActiveNavIndex(i);
              navClickTarget.current = i;
              setClickNavigating(true);
              setMobileMenuOpen(false);
            }}
          >
            {item.label}
          </Button>
        ))}

        {/* Primary Actions */}
        <div className={`flex absolute flex-col bottom-4 gap-4 w-[calc(100%-2rem)] max-w-[400px] lg:relative lg:flex-row lg:bottom-auto lg:w-auto lg:max-w-none ${
          headerState === "shrinked" ? "lg:gap-0" : "lg:gap-8"
        }`}>
          {/* Language Selector */}
          {(headerState !== "shrinked" || mobileMenuOpen) && <div className="relative" ref={langMenuRef}>
            <Button variant="tonal" colorScheme={mobileMenuOpen ? "on-secondary-container" : "primary"} onClick={() => setLangMenuOpen((v) => !v)} className="w-full lg:w-fit">
              <img
                src={currentLocale.flag}
                alt={currentLocale.name}
                width={20}
                height={20}
              />
              <span>{currentLocale.name}</span>
              <span
                className={`inline-flex ml-1 transition-[rotate] duration-200 ${langMenuOpen ? "rotate-180" : ""}`}
              >
                <FaCaretDown className="text-xs" />
              </span>
            </Button>

            <div
              className={`absolute bottom-full mb-1 lg:bottom-auto lg:top-full lg:mt-1 lg:mb-0 z-[9999] origin-bottom lg:origin-top transition-[scale,opacity] ${
                langMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
              }`}
              style={{
                transitionDuration: "0.3s, 0.2s",
                transitionTimingFunction: "var(--ease-emphasized-decelerate), ease",
              }}
            >
              <ul className="bg-surface-container rounded shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] py-2 pl-0 list-none text-sm">
                {locales.map((l) => (
                  <li key={l.code} className="flex items-center font-medium">
                    <Link
                      href={l.code === "it" ? "/" : `/${l.code}`}
                      className={`flex items-center h-12 w-full px-3 no-underline text-on-surface hover:bg-[var(--on-surface-hover)] ${l.code === locale ? "bg-[var(--on-surface-focus)]" : ""}`}
                      onClick={() => setLangMenuOpen(false)}
                    >
                      <img
                        src={l.flag}
                        alt={l.name}
                        width={20}
                        height={20}
                        className="mr-3"
                      />
                      <span className="min-w-28">{l.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>}

          {/* Book Now Button */}
          <Button variant="filled" icon={<FaBookmark />} href={bookingUrl} target="_blank" className="w-full lg:w-auto">
            {t("bookNow")}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="block lg:hidden z-[9999]">
        <Button
          variant="icon"
          colorScheme={mobileMenuOpen || headerState === "shrinked" ? "primary" : "dark-primary"}
          icon={mobileMenuOpen ? <FaXmark /> : <FaBars />}
          onClick={() => setMobileMenuOpen((v) => !v)}
        />
      </div>
    </header>
  );
}
