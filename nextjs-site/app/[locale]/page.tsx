import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/sections/Header";
import { MainSection } from "@/components/sections/MainSection";
import { RoomsSection } from "@/components/sections/RoomsSection";
import { RestaurantSection } from "@/components/sections/RestaurantSection";
import { RifugioSection } from "@/components/sections/RifugioSection";
import { ShuttleSection } from "@/components/sections/ShuttleSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { SeasonsSection } from "@/components/sections/SeasonsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <MainSection />
        <RoomsSection />
        <RestaurantSection />
        <RifugioSection />
        <ShuttleSection />
        <ActivitiesSection />
        <SeasonsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
