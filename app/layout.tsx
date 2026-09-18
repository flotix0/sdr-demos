import { LegacyPolyfills } from "@/components/legacy-polyfills";
import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Sans, Manrope, Oranienbaum, Playfair_Display, Unbounded } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-bakery-face",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-florist-face",
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-service-face",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-barber-face",
});

const oranienbaum = Oranienbaum({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-beauty-face",
});

export const metadata: Metadata = {
  title: "Прототипы для локального бизнеса",
  description: "Цветы, салон и барбершоп — сайты, которые принимают заявку.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${playfair.variable} ${cormorant.variable} ${ibmPlex.variable} ${oranienbaum.variable} ${unbounded.variable} min-h-screen min-h-dvh antialiased`}
    >
      <body className="flex min-h-screen min-h-dvh flex-col font-sans">
        <LegacyPolyfills />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
