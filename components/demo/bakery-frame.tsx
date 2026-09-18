import Link from "next/link";

import { BRANDS } from "@/lib/demo/brands";
import { formatDemoPhone, whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

const meta = BRANDS.bakery;

export function BakeryFrame({
  children,
  padded = false,
}: {
  children: React.ReactNode;
  padded?: boolean;
}) {
  const phone = formatDemoPhone();

  return (
    <div className="theme-bakery flex min-h-screen min-h-dvh flex-1 flex-col bg-background text-foreground">
      <header className="border-b-2 border-foreground/80">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-4 py-4 md:px-6 md:py-5">
          <Link href="/bakery" className="min-w-0">
            <span className="block text-[10px] tracking-[0.35em] uppercase">
              пекарня · Уралмаш
            </span>
            <span className="font-heading block text-[1.65rem] leading-none md:text-5xl">
              {meta.short}
            </span>
          </Link>
          <nav className="flex shrink-0 items-center gap-4 pb-1 text-sm md:gap-6">
            <a href="/bakery#menu" className="hidden underline decoration-foreground/30 underline-offset-4 md:inline">
              Меню
            </a>
            <Link
              href="/bakery/admin"
              className="hidden underline decoration-foreground/30 underline-offset-4 sm:inline"
            >
              Кабинет
            </Link>
            <a
              href={whatsappHref(meta.waGreeting)}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-foreground bg-accent px-2.5 py-1.5 text-xs tracking-wide text-accent-foreground uppercase"
            >
              <span className="hidden md:inline">{phone}</span>
              <span className="md:hidden">написать</span>
            </a>
          </nav>
        </div>
      </header>
      <main
        className={cn(
          "flex-1",
          padded && "mx-auto w-full max-w-3xl px-4 py-10 md:px-6"
        )}
      >
        {children}
      </main>
      <footer className="border-t-2 border-foreground/80 px-4 py-8 text-sm md:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-heading text-2xl">{meta.title}</p>
            <p className="mt-1 text-foreground/70">{meta.address}</p>
            <p className="text-foreground/70">{meta.hours}</p>
          </div>
          <div className="flex flex-col gap-1 md:items-end">
            <a href={whatsappHref(meta.waGreeting)} className="underline underline-offset-4">
              {phone}
            </a>
            <Link href="/" className="text-xs text-foreground/40">
              Все прототипы
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
