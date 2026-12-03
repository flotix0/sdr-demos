"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { DemoImage } from "@/components/demo/demo-shell";
import { useDemoCatalog } from "@/components/demo/use-demo-catalog";
import { cn } from "@/lib/utils";

const FILTERS = ["Все", "Свадьба", "Love story", "Семья", "Портрет"];

export function PhotoPortfolio() {
  const { visible } = useDemoCatalog("photo");
  const [filter, setFilter] = useState("Все");

  const items = useMemo(() => {
    if (filter === "Все") {
      return visible;
    }
    return visible.filter((item) => item.category === filter);
  }, [filter, visible]);

  return (
    <section id="portfolio" className="scroll-mt-24 px-4 py-10 md:px-12 md:py-12">
      <div className="mx-auto w-full">
        <p className="text-[11px] tracking-[0.35em] uppercase text-foreground/40">
          портфолио
        </p>
          <h2 className="font-heading mt-2 text-3xl italic md:text-4xl">Ещё серии</h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setFilter(name)}
              className={cn(
                "border px-2.5 py-1 text-xs md:px-3 md:py-1.5 md:text-sm",
                filter === name
                  ? "border-foreground bg-foreground text-background"
                  : "border-foreground/15 hover:border-foreground/40"
              )}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/photo/${item.id}`}
              className="group relative block aspect-[4/5] overflow-hidden bg-card"
            >
              <DemoImage
                src={item.image}
                alt={item.title}
                className="absolute inset-0 size-full transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-3 text-white">
                <p className="text-[10px] tracking-[0.28em] uppercase opacity-70">
                  {item.category}
                  {item.duration ? ` · ${item.duration}` : ""}
                </p>
                <h3 className="font-heading mt-0.5 text-lg italic md:text-xl">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
