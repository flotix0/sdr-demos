import Link from "next/link";

import { BRANDS } from "@/lib/demo/brands";
import { formatDemoPhone, whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

const meta = BRANDS.barber;

export function BarberFrame({
  children,
  padded = false,
}: {
  children: React.ReactNode;
  padded?: boolean;
}) {
  const phone = formatDemoPhone();

  return (
    <div className="theme-barber flex min-h-screen min-h-dvh flex-1 flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <Link href="/barber" className="flex items-center gap-3">
            <span className="size-2.5 rounded-full bg-accent" />
            <span className="font-heading text-xl uppercase tracking-[0.18em]">
              {meta.short}
            </span>
          </Link>
          <nav className="flex items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-foreground/70 md:gap-8">
            <a href="/barber#catalog" className="hidden hover:text-accent md:inline">
              Прайс
            </a>
            <Link href="/barber/admin" className="hidden hover:text-accent sm:inline">
              Кабинет
            </Link>
            <a
              href={whatsappHref(meta.waGreeting)}
              target="_blank"
              rel="noreferrer"
              className="bg-accent px-3 py-2 text-accent-foreground"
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
      <footer className="border-t border-white/10 px-5 py-10 text-xs uppercase tracking-[0.16em] text-foreground/45 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-heading text-lg text-foreground">{meta.title}</p>
            <p className="mt-2 normal-case tracking-normal">{meta.address}</p>
            <p className="normal-case tracking-normal">{meta.hours}</p>
          </div>
          <div className="flex flex-col gap-2 md:items-end">
            <a href={whatsappHref(meta.waGreeting)} className="hover:text-accent">
              {phone}
            </a>
            <Link href="/" className="text-foreground/30 hover:text-accent">
              Все прототипы
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
