import Link from "next/link";

import { BRANDS } from "@/lib/demo/brands";
import { formatDemoPhone, whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

const meta = BRANDS.florist;

export function FloristFrame({
  children,
  padded = false,
}: {
  children: React.ReactNode;
  padded?: boolean;
}) {
  const phone = formatDemoPhone();

  return (
    <div className="theme-florist flex min-h-screen min-h-dvh flex-1 flex-col bg-background text-foreground">
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/70 to-transparent">
        <div className="pointer-events-auto mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-8">
          <Link href="/florist" className="leading-none text-white">
            <span className="block font-heading text-[11px] tracking-[0.42em] uppercase text-white/70">
              atelier
            </span>
            <span className="font-heading text-2xl italic leading-none md:text-3xl">
              {meta.short}
            </span>
          </Link>
          <nav className="flex items-center gap-5 text-[11px] tracking-[0.22em] uppercase text-white/80 md:gap-8">
            <a href="/florist#catalog" className="hidden hover:text-accent md:inline">
              Зал
            </a>
            <Link href="/florist/admin" className="hidden hover:text-accent sm:inline">
              Кабинет
            </Link>
            <a
              href={whatsappHref(meta.waGreeting)}
              target="_blank"
              rel="noreferrer"
              className="border-b border-accent pb-0.5 text-accent hover:text-foreground"
            >
              <span className="hidden sm:inline">{phone}</span>
              <span className="sm:hidden">Написать</span>
            </a>
          </nav>
        </div>
      </header>
      <main
        className={cn(
          "flex-1",
          padded && "mx-auto w-full max-w-5xl px-4 pb-16 pt-24 md:px-8"
        )}
      >
        {children}
      </main>
      <footer className="border-t border-white/10 px-5 py-10 text-xs tracking-wide text-foreground/50 md:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-heading text-xl italic text-foreground">
              {meta.title}
            </p>
            <p className="mt-2">{meta.address}</p>
            <p>{meta.hours}</p>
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
