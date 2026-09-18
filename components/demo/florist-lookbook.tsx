"use client";

import Link from "next/link";

import { DemoImage } from "@/components/demo/demo-shell";
import { useDemoCatalog } from "@/components/demo/use-demo-catalog";

export function FloristLookbook() {
  const { visible } = useDemoCatalog("florist");

  return (
    <section id="catalog">
      {visible.map((item, index) => {
        const odd = index % 2 === 1;
        return (
          <Link
            key={item.id}
            id={item.id}
            href={`/florist/${item.id}`}
            className="group relative block min-h-[88vh] overflow-hidden"
          >
            <DemoImage
              src={item.image}
              alt={item.title}
              className="absolute inset-0 size-full transition duration-700 group-hover:scale-[1.03]"
            />
            <div
              className={`absolute inset-0 ${
                odd
                  ? "bg-gradient-to-l from-black/80 via-black/25 to-transparent"
                  : "bg-gradient-to-r from-black/80 via-black/25 to-transparent"
              }`}
            />
            <div
              className={`relative flex min-h-[88vh] flex-col justify-end px-5 py-12 md:px-16 ${
                odd ? "md:items-end md:text-right" : ""
              }`}
            >
              <p className="text-[11px] tracking-[0.4em] text-accent">
                {String(index + 1).padStart(2, "0")}
                {item.category ? ` · ${item.category}` : ""}
              </p>
              <h2 className="font-heading mt-3 max-w-lg text-4xl italic leading-tight md:text-6xl">
                {item.title}
              </h2>
              <p className="mt-3 max-w-sm text-sm text-white/70">{item.blurb}</p>
              <p className="mt-6 text-sm tracking-[0.2em] uppercase">
                от {item.price.toLocaleString("ru-RU")} ₽
                <span className="ml-4 text-accent group-hover:underline">
                  открыть карточку
                </span>
              </p>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
