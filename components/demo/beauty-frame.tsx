import Link from "next/link";

import { BRANDS } from "@/lib/demo/brands";
import { formatDemoPhone, whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

const meta = BRANDS.beauty;

export function BeautyFrame({
  children,
  padded = false,
}: {
  children: React.ReactNode;
  padded?: boolean;
}) {
  const phone = formatDemoPhone();

  return (
    <div className="theme-beauty flex min-h-screen min-h-dvh flex-1 flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[4.5rem] md:px-8">
          <Link href="/beauty" className="leading-none">
            <span className="block text-[10px] tracking-[0.38em] uppercase text-foreground/45">
              студия
            </span>
            <span className="font-heading text-3xl leading-none">{meta.short}</span>
          </Link>
          <nav className="flex items-center gap-5 text-[12px] tracking-[0.16em] uppercase text-foreground/70 md:gap-8">
            <a href="/beauty#catalog" className="hidden hover:text-accent md:inline">
              Услуги
            </a>
            <Link href="/beauty/admin" className="hidden hover:text-accent sm:inline">
              Кабинет
            </Link>
            <a
              href={whatsappHref(meta.waGreeting)}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-accent px-3 py-2 text-accent-foreground"
            >
              <span className="hidden sm:inline">{phone}</span>
              <span className="sm:hidden">запись</span>
            </a>
          </nav>
        </div>
      </header>
      <main
        className={cn(
          "flex-1",
          padded && "mx-auto w-full max-w-4xl px-4 pb-16 pt-10 md:px-8"
        )}
      >
        {children}
      </main>
      <footer className="border-t border-foreground/10 px-5 py-10 text-sm text-foreground/55 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-heading text-2xl text-foreground">{meta.title}</p>
            <p className="mt-2">{meta.address}</p>
            <p>{meta.hours}</p>
          </div>
          <div className="flex flex-col gap-1 md:items-end">
            <a href={whatsappHref(meta.waGreeting)} className="hover:text-accent">
              {phone}
            </a>
            <Link href="/" className="text-xs text-foreground/35">
              Все прототипы
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
