import { useTranslations } from "next-intl";
import { cdn } from "@/lib/image";

export default function NotFound() {
  const t = useTranslations("error");

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-surface">
      <img src={`${cdn}/images/gnomo.svg`} alt="" className="w-[173px] h-[140px]" />
      <h1 className="display-large text-on-surface mt-4 text-center px-4">{t("headline")}</h1>
    </div>
  );
}
