"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { DemoImage } from "@/components/demo/demo-shell";
import { useDemoCatalog } from "@/components/demo/use-demo-catalog";
import { galkinaDecorBadge } from "@/lib/demo/galkina";
import { cn } from "@/lib/utils";

const ALL = "Все";

export function MaminCatalog({ brand = "mamin" }: { brand?: "mamin" | "galkina" }) {
  const { visible: products } = useDemoCatalog(brand);
  const isGalkina = brand === "galkina";
  const base = isGalkina ? "/galkina" : "/mamin";
  const asideNote =
    "От 1700 до 2500 ₽ за кг. Самовывоз: Будённого 1М или Лучистая 2.";
  const categories = useMemo(() => {
    const unique = products
      .map((item) => item.category)
      .filter((name): name is string => Boolean(name));
    return [ALL, ...Array.from(new Set(unique))];
  }, [products]);

  const [active, setActive] = useState(ALL);
  const visible =
    active === ALL
      ? products
      : products.filter((item) => item.category === active);

  return (
    <section id="menu" className="scroll-mt-8">
      <div className="flex flex-wrap justify-center gap-2 border-y border-foreground/20 py-2.5 md:py-4">
        {categories.map((category) => {
          const selected = category === active;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={cn(
                "border-2 border-foreground px-4 py-2 text-sm md:px-5 md:text-base",
                selected
                  ? "bg-foreground text-background"
                  : "bg-background hover:bg-foreground/5"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div
        className={cn(
          "grid gap-4 py-4 md:gap-8 md:py-8 lg:py-10",
          !isGalkina && "lg:grid-cols-[24rem_1fr]"
        )}
      >
        {isGalkina ? null : (
          <aside className="hidden h-fit bg-[#2a1810] px-5 py-6 text-[#f3e6c8] lg:sticky lg:top-6 lg:block lg:py-8">
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#f3e6c8]/60">
              меню
            </p>
            <h2 className="font-heading mt-2 text-3xl text-[#f3e6c8]">Сейчас</h2>
            <ul className="mt-6 space-y-4">
              {visible.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`${base}/${item.id}`}
                    className="flex items-end gap-1.5 text-sm hover:text-white"
                  >
                    <span className="font-heading text-lg leading-snug whitespace-nowrap">
                      {item.title}
                    </span>
                    <span
                      aria-hidden
                      className="mb-1.5 min-w-8 flex-1 border-b border-dotted border-[#f3e6c8]/35"
                    />
                    <span className="shrink-0 tabular-nums">
                      {item.price.toLocaleString("ru-RU")} ₽/кг
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[11px] leading-relaxed text-[#f3e6c8]/55">
              {asideNote}
            </p>
          </aside>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => (
            <Link
              key={item.id}
              href={`${base}/${item.id}`}
              className="flex h-full flex-col border-2 border-foreground bg-card p-2"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <DemoImage src={item.image} alt={item.title} />
                {brand === "galkina" && galkinaDecorBadge(item.category) ? (
                  <span className="absolute bottom-2 left-2 border-2 border-foreground bg-background px-2 py-0.5 text-[10px] tracking-wide uppercase">
                    {galkinaDecorBadge(item.category)}
                  </span>
                ) : item.badge ? (
                  <span className="absolute bottom-2 left-2 border-2 border-foreground bg-background px-2 py-0.5 text-[10px] tracking-wide uppercase">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <div className="flex min-h-16 flex-1 flex-col px-1 pt-2 pb-1">
                <p className="font-heading text-lg leading-tight">{item.title}</p>
                <p
                  className={cn(
                    "mt-1 text-xl",
                    isGalkina ? "font-price" : "font-heading tabular-nums"
                  )}
                >
                  {item.price.toLocaleString("ru-RU")}{" "}
                  {brand === "galkina" ? "₽" : "₽/кг"}
                </p>
                {!isGalkina && item.blurb ? (
                  <p className="mt-1 line-clamp-2 text-xs text-foreground/60">
                    {item.blurb}
                  </p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
