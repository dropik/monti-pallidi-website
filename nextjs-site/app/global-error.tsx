"use client";

import { Roboto } from "next/font/google";
import "./globals.css";
import { cdn } from "@/lib/image";

const roboto = Roboto({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="it" className={roboto.variable}>
      <body>
        <div className="w-screen h-screen flex flex-col items-center justify-center bg-surface">
          <img src={`${cdn}/images/gnomo.svg`} alt="" className="w-[173px] h-[140px]" />
          <h1 className="display-large text-on-surface mt-4 text-center px-4">Qualcosa è andato storto</h1>
          <button
            onClick={() => reset()}
            className="mt-4 px-6 h-10 rounded-full bg-primary text-on-primary font-medium text-sm cursor-pointer"
          >
            Riprova
          </button>
        </div>
      </body>
    </html>
  );
}
