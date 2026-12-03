"use client";

import { useEffect, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export function LightProductSplit({
  src,
  alt,
  badge,
  children,
}: {
  src: string;
  alt: string;
  badge?: string;
  children: ReactNode;
}) {
  const [formEl, setFormEl] = useState<HTMLDivElement | null>(null);
  const [wide, setWide] = useState(false);
  const [photoHeight, setPhotoHeight] = useState<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!wide || !formEl) {
      setPhotoHeight(null);
      return;
    }

    const measure = () => {
      const next = Math.round(formEl.getBoundingClientRect().height);
      if (next > 0) {
        setPhotoHeight(next);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(formEl);
    return () => observer.disconnect();
  }, [formEl, wide]);

  return (
    <article className="mx-auto mt-3 flex w-fit max-w-full flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-foreground/10 lg:flex-row">
      <div className="relative bg-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="block h-auto w-full object-contain lg:w-auto"
          style={
            photoHeight
              ? { height: photoHeight, width: "auto", maxWidth: "none" }
              : undefined
          }
        />
        {badge ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-2.5 py-1 text-[10px] tracking-wide uppercase">
            {badge}
          </span>
        ) : null}
      </div>
      <div
        ref={setFormEl}
        className={cn(
          "w-full min-w-0 shrink-0 px-5 py-5 md:px-6 md:py-6",
          "lg:w-[30rem] lg:border-l lg:border-foreground/10"
        )}
      >
        {children}
      </div>
    </article>
  );
}
