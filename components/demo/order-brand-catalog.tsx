"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { DemoImage } from "@/components/demo/demo-shell";
import { orderBrand, type OrderBrandId } from "@/lib/demo/order-brands";
import { cn } from "@/lib/utils";

const ALL = "Все";

export function OrderBrandCatalog({ brandId }: { brandId: OrderBrandId }) {
  const brand = orderBrand(brandId);
  const categories = useMemo(() => {
    const unique = brand.products
      .map((item) => item.category)
      .filter((name): name is string => Boolean(name));
    return [ALL, ...Array.from(new Set(unique))];
  }, [brand.products]);
  const [active, setActive] = useState(ALL);
  const visible =
    active === ALL
      ? brand.products
      : brand.products.filter((item) => item.category === active);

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
      <div className="grid gap-4 py-4 sm:grid-cols-2 md:gap-8 md:py-8 xl:grid-cols-3">
        {visible.map((item) => (
          <Link
            key={item.id}
            href={`${brand.href}/${item.id}`}
            className="flex h-full flex-col border-2 border-foreground bg-card p-2"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <DemoImage src={item.image} alt={item.title} />
            </div>
            <div className="flex min-h-16 flex-1 flex-col px-1 pt-2 pb-1">
              <p className="font-heading text-lg leading-tight">{item.title}</p>
              <p className="font-price mt-1 text-xl">
                {item.price.toLocaleString("ru-RU")} ₽
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
