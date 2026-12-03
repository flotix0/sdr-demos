import Link from "next/link";

import type { ReactNode } from "react";

import { BRANDS } from "@/lib/demo/brands";
import { formatDemoPhone, whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

export function VenchikFrame({
  brand = "venchik",
  children,
  padded = false,
  showFooter = true,
}: {
  brand?: "venchik" | "tvoi";
  children: ReactNode;
  padded?: boolean;
  showFooter?: boolean;
}) {
  const meta = BRANDS[brand];
  const phone = formatDemoPhone();

  return (
    <div className="theme-venchik flex min-h-screen min-h-dvh flex-1 flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur">
        <div className="flex h-14 w-full items-center justify-between gap-3 px-4 md:h-16 md:px-12">
          <Link href={meta.home} className="min-w-0 leading-none">
            <span className="block text-[10px] tracking-[0.38em] uppercase text-foreground/40">
              торты на заказ · Екатеринбург
            </span>
            <span className="font-heading block truncate text-[1.45rem] italic leading-none md:text-[1.85rem]">
              {meta.short}
            </span>
          </Link>
          <nav className="flex shrink-0 items-center gap-2 text-[10px] tracking-[0.16em] uppercase md:gap-5 md:text-[11px]">
            <a href={`${meta.home}#menu`} className="hidden hover:opacity-60 sm:inline">
              Меню
            </a>
            <Link
              href={`${meta.home}/order`}
              className="rounded-full bg-accent px-3 py-2 text-accent-foreground md:px-4"
            >
              Свой торт
            </Link>
            <a
              href={whatsappHref(meta.waGreeting)}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-foreground/15 px-3 py-2"
            >
              <span className="md:hidden">WA</span>
              <span className="hidden md:inline">{phone}</span>
            </a>
          </nav>
        </div>
      </header>
      <main
        className={cn(
          "flex flex-1 flex-col",
          padded && "mx-auto w-full max-w-3xl px-4 py-10 md:px-6"
        )}
      >
        {children}
      </main>
      {showFooter ? (
        <footer className="border-t border-foreground/10 px-4 py-6 text-sm md:px-12">
          <div className="flex w-full flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-heading text-2xl italic">{meta.title}</p>
              <p className="mt-1 text-foreground/55">{meta.address}</p>
              <p className="text-foreground/55">{meta.hours}</p>
            </div>
            <a href={`${meta.home}/order`} className="underline underline-offset-4">
              Оставить заявку
            </a>
          </div>
        </footer>
      ) : null}
    </div>
  );
}
