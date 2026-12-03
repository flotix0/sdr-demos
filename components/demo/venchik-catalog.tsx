"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { DemoImage } from "@/components/demo/demo-shell";
import { useDemoCatalog } from "@/components/demo/use-demo-catalog";
import { BRANDS } from "@/lib/demo/brands";
import { cn } from "@/lib/utils";

const ALL = "Все";

function priceLabel(item: { price: number; category?: string }) {
  if (item.category === "Торты" || item.category === "Детские") {
    return `${item.price.toLocaleString("ru-RU")} ₽/кг`;
  }
  return `${item.price.toLocaleString("ru-RU")} ₽`;
}

export function VenchikCatalog({
  brand = "venchik",
}: {
  brand?: "venchik" | "tvoi";
}) {
  const home = BRANDS[brand].home;
  const { visible: products } = useDemoCatalog(brand);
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
    <section id="menu" className="scroll-mt-20">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const selected = category === active;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={cn(
                "rounded-full px-3 py-1 text-sm",
                selected
                  ? "bg-foreground text-background"
                  : "bg-card text-foreground/70 ring-1 ring-foreground/10 hover:text-foreground"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {visible.map((item) => (
          <Link
            key={item.id}
            href={`${home}/${item.id}`}
            className="group overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <DemoImage src={item.image} alt={item.title} />
              {item.badge ? (
                <span className="absolute bottom-2 left-2 rounded-full bg-background/90 px-2 py-0.5 text-[10px] tracking-wide uppercase">
                  {item.badge}
                </span>
              ) : null}
            </div>
            <div className="px-3 py-2">
              <p className="font-heading text-base leading-tight italic md:text-lg">
                {item.title}
              </p>
              <p className="mt-0.5 text-sm text-foreground/60">
                {priceLabel(item)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
