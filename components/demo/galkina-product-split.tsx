"use client";

import { useEffect, useRef, useState } from "react";

import { useDemoCatalog } from "@/components/demo/use-demo-catalog";
import { cn } from "@/lib/utils";

function uniqueImages(images: string[]) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const src of images) {
    if (!src) {
      continue;
    }
    const key = src.replace(/\/\d+x\d+\//, "/");
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    out.push(src.replace("/524x524/", "/1000x1000/"));
  }
  return out;
}

export function GalkinaProductSplit({
  brand,
  id,
  image,
  images,
  alt,
  badge,
  children,
}: {
  brand?: string;
  id?: string;
  image: string;
  images?: string[];
  alt: string;
  badge?: string;
  children: React.ReactNode;
}) {
  const { items } = useDemoCatalog(brand ?? "galkina");
  const live = id ? items.find((entry) => entry.id === id) : undefined;
  const fromLive = uniqueImages([
    live?.image ?? "",
    ...(live?.gallery ?? []),
  ]);
  const fromProps = uniqueImages([image, ...(images ?? [])]);
  const shots = fromLive.length >= fromProps.length ? fromLive : fromProps;
  const many = shots.length > 1;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
    scrollerRef.current?.scrollTo({ left: 0 });
  }, [id]);

  function goTo(index: number) {
    const node = scrollerRef.current;
    if (!node) {
      return;
    }
    const next = Math.max(0, Math.min(shots.length - 1, index));
    node.scrollTo({ left: next * node.clientWidth, behavior: "smooth" });
    setActive(next);
  }

  function onScroll() {
    const node = scrollerRef.current;
    if (!node) {
      return;
    }
    const index = Math.round(node.scrollLeft / Math.max(node.clientWidth, 1));
    setActive(index);
  }

  return (
    <article className="mt-3 grid w-full overflow-hidden border-2 border-foreground bg-card lg:grid-cols-2">
      <div className="relative aspect-square w-full min-w-0 min-h-0 lg:aspect-auto">
        <div
          ref={scrollerRef}
          onScroll={onScroll}
          className={cn(
            "absolute inset-0 flex overflow-x-auto overflow-y-hidden scrollbar-hide",
            many && "snap-x snap-mandatory"
          )}
        >
          {shots.map((src, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={index === 0 ? alt : `${alt}, фото ${index + 1}`}
              className={cn(
                "h-full w-full shrink-0 object-cover",
                many && "snap-center"
              )}
              style={{ flex: "0 0 100%" }}
              draggable={false}
            />
          ))}
        </div>
        {many ? (
          <>
            <button
              type="button"
              aria-label="Предыдущее фото"
              onClick={() => goTo(active - 1)}
              disabled={active <= 0}
              className="absolute top-1/2 left-2 z-20 flex size-11 -translate-y-1/2 items-center justify-center border-2 border-foreground bg-background text-3xl leading-none disabled:opacity-25"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Следующее фото"
              onClick={() => goTo(active + 1)}
              disabled={active >= shots.length - 1}
              className="absolute top-1/2 right-2 z-20 flex size-11 -translate-y-1/2 items-center justify-center border-2 border-foreground bg-background text-3xl leading-none disabled:opacity-25"
            >
              ›
            </button>
            <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center">
              <div className="flex items-center gap-2 border-2 border-foreground bg-background px-2 py-1.5">
                {shots.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Фото ${index + 1}`}
                    onClick={() => goTo(index)}
                    className={cn(
                      "size-3 border-2 border-foreground",
                      index === active ? "bg-foreground" : "bg-background"
                    )}
                  />
                ))}
                <span className="pl-1 text-xs tabular-nums">
                  {active + 1}/{shots.length}
                </span>
              </div>
            </div>
          </>
        ) : null}
        {badge ? (
          <span className="absolute top-3 left-3 z-10 border-2 border-foreground bg-background px-2 py-1 text-[10px] tracking-wide uppercase">
            {badge}
          </span>
        ) : null}
      </div>
      <div className="min-w-0 px-4 py-4 md:px-6 md:py-5 lg:border-l-2 lg:border-foreground">
        {children}
      </div>
    </article>
  );
}
