import Link from "next/link";
import { Clock, MapPin, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { BRANDS, type DemoBrand } from "@/lib/demo/brands";
import { formatDemoPhone, whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

interface DemoShellProps {
  brand: DemoBrand;
  children: React.ReactNode;
}

export function DemoShell({ brand, children }: DemoShellProps) {
  const meta = BRANDS[brand];
  const phone = formatDemoPhone();
  const isHub = brand === "hub";

  return (
    <div
      className={cn(
        meta.theme,
        "flex min-h-screen min-h-dvh flex-1 flex-col text-foreground"
      )}
    >
      <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
          <Link href={meta.home} className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
              {meta.mark}
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight">
              {meta.short}
            </span>
          </Link>
          <nav className="flex items-center gap-2 text-sm md:gap-4">
            {isHub ? null : (
              <>
                <Link
                  href={`${meta.home}#catalog`}
                  className="hidden text-foreground/70 hover:text-accent md:inline"
                >
                  Каталог
                </Link>
                {meta.admin ? (
                  <Link
                    href={meta.admin}
                    className="hidden text-foreground/70 hover:text-accent sm:inline"
                  >
                    Кабинет
                  </Link>
                ) : null}
                <a
                  href={whatsappHref(meta.waGreeting)}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-10 rounded-full bg-accent px-3 text-accent-foreground hover:bg-accent/90 sm:px-4"
                  )}
                >
                  <MessageCircle className="size-4" />
                  <span className="hidden sm:inline">{phone}</span>
                </a>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:py-10">
        {children}
      </main>
      <footer className="border-t border-foreground/10 px-4 py-8 text-sm text-foreground/65">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-heading text-base font-semibold text-foreground">
              {meta.title}
            </p>
            {meta.address ? (
              <p className="mt-2 flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                {meta.address}
              </p>
            ) : null}
            {meta.hours ? (
              <p className="mt-1 flex items-center gap-2">
                <Clock className="size-4 shrink-0" />
                {meta.hours}
              </p>
            ) : null}
          </div>
          <div className="flex flex-col gap-2 md:items-end">
            {isHub ? null : (
              <a
                href={whatsappHref(meta.waGreeting)}
                className="font-medium text-foreground hover:text-accent"
              >
                {phone}
              </a>
            )}
            <Link href="/" className="text-xs text-foreground/45 hover:text-accent">
              Все прототипы
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function DemoPanel({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-3xl border border-foreground/10 bg-card px-4 py-6 text-foreground shadow-sm md:px-8 md:py-8",
        className
      )}
    >
      {children}
    </section>
  );
}

export function DemoImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    // Произвольные jpg из /public: без next/image, чтобы не зависеть от оптимизации.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={cn("size-full object-cover", className)} />
  );
}

export function Price({ value, prefix = "от" }: { value: number; prefix?: string }) {
  return (
    <span className="font-semibold tracking-tight">
      {prefix ? `${prefix} ` : null}
      {value.toLocaleString("ru-RU")} ₽
    </span>
  );
}

export function QuietBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Badge
      className={cn(
        "rounded-full bg-accent/15 px-3 py-1 text-accent",
        className
      )}
    >
      {children}
    </Badge>
  );
}
