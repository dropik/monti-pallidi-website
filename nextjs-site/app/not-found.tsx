import { Roboto } from "next/font/google";
import "./globals.css";
import { cdn } from "@/lib/image";

const roboto = Roboto({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export default function NotFound() {
  return (
    <html lang="it" className={roboto.variable}>
      <body>
        <div className="w-screen h-screen flex flex-col items-center justify-center bg-surface">
          <img src={`${cdn}/images/gnomo.svg`} alt="" className="w-[173px] h-[140px]" />
          <h1 className="display-large text-on-surface mt-4 text-center px-4">404 - Pagina non trovata</h1>
        </div>
      </body>
    </html>
  );
}
