import Link from "next/link";

import { DEMO_WHATSAPP, formatDemoPhone, whatsappHref } from "@/lib/demo/config";
import { orderBrand, type OrderBrandId } from "@/lib/demo/order-brands";
import { cn } from "@/lib/utils";

export function OrderBrandFrame({
  brandId,
  children,
  showFooter = true,
}: {
  brandId: OrderBrandId;
  children: React.ReactNode;
  showFooter?: boolean;
}) {
  const brand = orderBrand(brandId);
  const placeholderPhone = DEMO_WHATSAPP === "79000000000";
  const phone = formatDemoPhone();
  const wa = whatsappHref(`Здравствуйте! Хочу заказать: ${brand.title}.`);
  const mark = brand.products[0]?.image;

  return (
    <div className="theme-bakery flex min-h-screen min-h-dvh flex-1 flex-col bg-background text-foreground">
      <header className="border-b-2 border-foreground/80">
        <div className="mx-auto flex w-full max-w-[92rem] items-center justify-between gap-2 px-3 py-3 md:items-end md:gap-4 md:px-8 md:py-5">
          <Link href={brand.href} className="flex items-center gap-2 md:gap-3">
            {mark ? (
              <img
                src={mark}
                alt={brand.title}
                className="size-9 shrink-0 rounded-full border border-foreground/15 bg-white object-cover md:size-14"
              />
            ) : null}
            <span>
              <span className="hidden text-[10px] tracking-[0.35em] uppercase md:block">
                Екатеринбург
              </span>
              <span className="font-heading block py-[0.08em] text-[1.05rem] leading-[1.2] whitespace-nowrap md:text-4xl md:leading-[1.15]">
                {brand.title}
              </span>
            </span>
          </Link>
          <nav className="flex shrink-0 items-center gap-1.5 md:gap-6 md:pb-1">
            <a
              href={`${brand.href}#menu`}
              className="hidden underline decoration-foreground/30 underline-offset-4 md:inline"
            >
              Витрина
            </a>
            {placeholderPhone ? (
              <span className="border-2 border-foreground px-1.5 py-1.5 text-[10px] tracking-wide uppercase md:px-2.5 md:text-xs">
                WhatsApp
              </span>
            ) : (
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="border-2 border-foreground px-1.5 py-1.5 text-[10px] tracking-wide uppercase md:px-2.5 md:text-xs"
              >
                <span className="hidden md:inline">{phone}</span>
                <span className="md:hidden">WhatsApp</span>
              </a>
            )}
          </nav>
        </div>
      </header>
      <main className={cn("flex flex-1 flex-col")}>{children}</main>
      {showFooter ? (
        <footer className="border-t-2 border-foreground/80 py-8 text-sm">
          <div className="mx-auto flex w-full max-w-[92rem] flex-col gap-3 px-4 md:flex-row md:items-end md:justify-between md:px-8">
            <div>
              <p className="font-heading text-2xl leading-[1.25]">{brand.title}</p>
              <p className="mt-1 text-foreground/70">
                Екатеринбург. Самовывоз после брони, адрес в ответе
              </p>
              <p className="text-foreground/70">{brand.hours}</p>
            </div>
            {placeholderPhone ? (
              <span>WhatsApp</span>
            ) : (
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                {phone}
              </a>
            )}
          </div>
        </footer>
      ) : null}
    </div>
  );
}
