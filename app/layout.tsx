import { LegacyPolyfills } from "@/components/legacy-polyfills";
import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Демо для показа",
  description: "Прототипы витрины и записи для встреч с клиентами.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} min-h-screen min-h-dvh antialiased`}
    >
      <body className="flex min-h-screen min-h-dvh flex-col font-sans">
        <LegacyPolyfills />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
