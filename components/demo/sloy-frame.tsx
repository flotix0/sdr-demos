import Link from "next/link";

import { BRANDS } from "@/lib/demo/brands";
import { formatDemoPhone, whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

const meta = BRANDS.sloy;

export function SloyFrame({
  children,
  padded = false,
  showFooter = true,
}: {
  children: React.ReactNode;
  padded?: boolean;
  showFooter?: boolean;
}) {
  const phone = formatDemoPhone();

  return (
    <div className="theme-sloy flex min-h-screen min-h-dvh flex-1 flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full items-center justify-between px-4 md:h-20 md:px-12">
          <Link href="/sloy" className="leading-none">
            <span className="block text-[10px] tracking-[0.42em] uppercase text-foreground/45">
              пескоструй · порошок
            </span>
            <span className="font-heading text-3xl font-semibold leading-none md:text-4xl">
              {meta.short}
            </span>
          </Link>
          <nav className="flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase md:gap-7 md:text-[11px] md:tracking-[0.2em]">
            <a href="/sloy#works" className="hover:opacity-60">
              Работы
            </a>
            <a href="/sloy#packages" className="hidden hover:opacity-60 sm:inline">
              Пакеты
            </a>
            <a href="/sloy#faq" className="hidden hover:opacity-60 md:inline">
              Вопросы
            </a>
            <Link
              href="/sloy/order"
              className="border border-foreground bg-accent px-2.5 py-2 text-accent-foreground md:px-4"
            >
              Заявка
            </Link>
            <a
              href={whatsappHref(meta.waGreeting)}
              target="_blank"
              rel="noreferrer"
              className="border border-foreground/20 px-2.5 py-2 md:px-3"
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
          padded && "mx-auto w-full max-w-5xl px-4 py-10 md:px-8"
        )}
      >
        {children}
      </main>
      {showFooter ? (
        <footer className="border-t border-foreground/10 px-4 py-10 text-sm md:px-12">
          <div className="mx-auto flex w-full flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-heading text-2xl font-semibold">{meta.title}</p>
              <p className="mt-1 text-foreground/60">{meta.address}</p>
              <p className="text-foreground/60">{meta.hours}</p>
            </div>
            <a href="/sloy/order" className="underline underline-offset-4">
              Оставить заявку
            </a>
          </div>
        </footer>
      ) : null}
    </div>
  );
}
