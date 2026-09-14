import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type DemoBrand = "hub" | "florist" | "bakery" | "service";

const BRAND: Record<
  DemoBrand,
  { title: string; home: string; admin?: string }
> = {
  hub: { title: "Демо для показа", home: "/" },
  florist: {
    title: "Цветы у дома",
    home: "/florist",
    admin: "/florist/admin",
  },
  bakery: {
    title: "Пекарня на районе",
    home: "/bakery",
    admin: "/bakery/admin",
  },
  service: {
    title: "Сервис на Уралмаше",
    home: "/service",
    admin: "/service/admin",
  },
};

interface DemoShellProps {
  brand: DemoBrand;
  children: React.ReactNode;
}

/** Общая рамка демо: бейдж, шапка, админка. Не путать с витриной клиента. */
export function DemoShell({ brand, children }: DemoShellProps) {
  const meta = BRAND[brand];

  return (
    <div className="flex min-h-screen min-h-dvh flex-1 flex-col bg-primary/40 text-secondary">
      <div className="bg-accent px-3 py-2 text-center text-xs text-white">
        Это демонстрация. Фото и тексты вымышленные — подставим ваши за вечер.
      </div>
      <header className="sticky top-0 z-40 border-b border-secondary/10 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-screen-2xl items-center justify-between px-3">
          <Link href={meta.home} className="font-heading font-semibold">
            {meta.title}
          </Link>
          <nav className="flex items-center space-x-3 text-sm">
            <Link href="/" className="text-secondary/70 hover:text-accent">
              Все демо
            </Link>
            {meta.admin ? (
              <Link href={meta.admin} className="hover:text-accent">
                Админка
              </Link>
            ) : null}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-screen-2xl flex-1 px-2 py-4">
        {brand !== "hub" ? (
          <Badge className="mb-4 bg-accent text-white">Демо · Уралмаш</Badge>
        ) : null}
        {children}
      </main>
      <footer className="border-t border-secondary/10 px-3 py-4 text-center text-xs text-secondary/70">
        Екатеринбург, Уралмаш · демо для показа на встрече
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
        "rounded-3xl border border-white/80 bg-white/90 px-3 py-6 text-secondary shadow-sm md:px-6",
        className
      )}
    >
      {children}
    </section>
  );
}
