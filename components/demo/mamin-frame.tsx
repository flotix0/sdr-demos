import Link from "next/link";

import { BRANDS } from "@/lib/demo/brands";
import { formatDemoPhone } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

const meta = BRANDS.mamin;
const PHONE_DIGITS = "79530092534";
const MAX_HREF =
  "https://max.ru/u/f9LHodD0cOKNIH6Fcl8GKVPuBx4pyDydJ8D9h45fcKzM_UvWXjioBYNZ71A";

export function MaminFrame({
  children,
  padded = false,
  showFooter = true,
}: {
  children: React.ReactNode;
  padded?: boolean;
  showFooter?: boolean;
}) {
  const phone = formatDemoPhone(PHONE_DIGITS);

  return (
    <div className="theme-bakery flex min-h-screen min-h-dvh flex-1 flex-col bg-background text-foreground">
      <header className="border-b-2 border-foreground/80">
        <div className="mx-auto flex w-full max-w-[92rem] items-center justify-between gap-3 px-4 py-3 md:items-end md:gap-4 md:px-8 md:py-5">
          <Link href="/mamin" className="flex min-w-0 items-center gap-2 md:gap-3">
            <img
              src="/demo/mamin/logo.jpg"
              alt="Мамин торт"
              className="size-10 shrink-0 rounded-full border border-foreground/15 bg-white object-cover md:size-14"
            />
            <span className="min-w-0">
              <span className="hidden text-[10px] tracking-[0.35em] uppercase md:block">
                кондитерская · Екатеринбург
              </span>
              <span className="font-heading block truncate text-xl leading-none md:text-4xl">
                {meta.short}
              </span>
            </span>
          </Link>
          <nav className="flex shrink-0 items-center gap-2 md:gap-6 md:pb-1">
            <a
              href="/mamin#menu"
              className="hidden underline decoration-foreground/30 underline-offset-4 md:inline"
            >
              Меню
            </a>
            <Link
              href="/mamin/order"
              className="border-2 border-foreground bg-accent px-2 py-1.5 text-center text-[10px] leading-tight tracking-wide text-accent-foreground uppercase md:px-2.5 md:text-xs"
            >
              Индивидуальный
              <span className="md:hidden">
                <br />
              </span>{" "}
              заказ
            </Link>
            <a
              href={MAX_HREF}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-foreground px-2 py-1.5 text-xs tracking-wide uppercase md:px-2.5"
            >
              <span className="hidden md:inline">{phone}</span>
              <span className="md:hidden">MAX</span>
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
      <footer className="border-t-2 border-foreground/80 py-8 text-sm">
        <div className="mx-auto flex w-full max-w-[92rem] flex-col gap-3 px-4 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <p className="font-heading text-2xl">{meta.title}</p>
            <p className="mt-1 text-foreground/70">{meta.address}</p>
            <p className="text-foreground/70">{meta.hours}</p>
          </div>
          <div className="flex flex-col gap-1 md:items-end">
            <a
              href={MAX_HREF}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              {phone}
            </a>
            <p className="text-xs text-foreground/45">MAX, Telegram или звонок</p>
          </div>
        </div>
      </footer>
      ) : null}
    </div>
  );
}
