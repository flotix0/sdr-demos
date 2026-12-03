import Link from "next/link";

import { BRANDS } from "@/lib/demo/brands";
import { formatDemoPhone, whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

const meta = BRANDS.galkina;

export function GalkinaFrame({
  children,
  padded = false,
  showFooter = true,
}: {
  children: React.ReactNode;
  padded?: boolean;
  showFooter?: boolean;
}) {
  const phone = formatDemoPhone();
  const wa = whatsappHref(meta.waGreeting);

  return (
    <div className="theme-bakery flex min-h-screen min-h-dvh flex-1 flex-col bg-background text-foreground">
      <header className="border-b-2 border-foreground/80">
        <div className="mx-auto flex w-full max-w-[92rem] items-center justify-between gap-2 px-3 py-3 md:items-end md:gap-4 md:px-8 md:py-5">
          <Link href="/galkina" className="flex items-center gap-2 md:gap-3">
            <img
              src="https://content2.flowwow-images.com/data/flowers/524x524/29/1738845891_25344829.jpg"
              alt={meta.title}
              className="size-9 shrink-0 rounded-full border border-foreground/15 bg-white object-cover md:size-14"
            />
            <span>
              <span className="hidden text-[10px] tracking-[0.35em] uppercase md:block">
                Екатеринбург
              </span>
              <span className="font-heading block py-[0.08em] text-[1.05rem] leading-[1.2] whitespace-nowrap md:text-4xl md:leading-[1.15]">
                {meta.short}
              </span>
            </span>
          </Link>
          <nav className="flex shrink-0 items-center gap-1.5 md:gap-6 md:pb-1">
            <a
              href="/galkina#menu"
              className="hidden underline decoration-foreground/30 underline-offset-4 md:inline"
            >
              Меню
            </a>
            <Link
              href="/galkina/order"
              className="border-2 border-foreground bg-accent px-1.5 py-1.5 text-center text-[9px] leading-tight tracking-wide text-accent-foreground uppercase md:px-2.5 md:text-xs"
            >
              Индивидуальный
              <span className="md:hidden">
                <br />
              </span>{" "}
              заказ
            </Link>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-foreground px-1.5 py-1.5 text-[10px] tracking-wide uppercase md:px-2.5 md:text-xs"
            >
              <span className="hidden md:inline">{phone}</span>
              <span className="md:hidden">WhatsApp</span>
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
              <p className="font-heading text-2xl leading-[1.25]">{meta.title}</p>
              <p className="mt-1 text-foreground/70">{meta.address}</p>
              <p className="text-foreground/70">{meta.hours}</p>
            </div>
            <div className="flex flex-col gap-1 md:items-end">
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                {phone}
              </a>
              <p className="text-xs text-foreground/45">WhatsApp или звонок</p>
            </div>
          </div>
        </footer>
      ) : null}
    </div>
  );
}
