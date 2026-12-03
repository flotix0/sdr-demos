import Link from "next/link";
import { notFound } from "next/navigation";

import { PhotoBookForm } from "@/components/demo/photo-book-form";
import { PhotoFrame } from "@/components/demo/photo-frame";
import { findCatalogItem, listVisibleCatalog } from "@/lib/demo/catalog-store";

export const dynamic = "force-dynamic";

export default async function PhotoSeriesPage({
  params,
}: PageProps<"/photo/[id]">) {
  const { id } = await params;
  const item = findCatalogItem("photo", id);

  if (!item || item.available === false) {
    notFound();
  }

  const shots = item.gallery?.length ? item.gallery : [item.image];
  const chapters = item.chapters ?? [];
  const others = listVisibleCatalog("photo")
    .filter((entry) => entry.id !== item.id)
    .slice(0, 3);

  return (
    <PhotoFrame>
      <article className="mx-auto grid w-full gap-8 px-4 py-8 md:px-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          {chapters.length > 0
            ? chapters.map((chapter) => (
                <figure key={chapter.label}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={chapter.image}
                      alt={chapter.label}
                      className="absolute inset-0 size-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-1.5 text-[10px] tracking-[0.18em] uppercase text-foreground/45">
                    {chapter.label}
                  </figcaption>
                </figure>
              ))
            : shots.map((src) => (
                <div
                  key={src}
                  className="relative aspect-[4/5] overflow-hidden bg-muted"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={item.title}
                    className="absolute inset-0 size-full object-cover"
                  />
                </div>
              ))}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Link
            href="/photo#day"
            className="text-[11px] tracking-[0.28em] uppercase text-foreground/40 hover:text-foreground"
          >
            ← К сериям
          </Link>
          <p className="mt-6 text-[11px] tracking-[0.22em] uppercase text-foreground/45">
            {item.category}
            {item.duration ? ` · ${item.duration}` : ""}
          </p>
          <h1 className="font-heading mt-2 text-4xl italic md:text-5xl">
            {item.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-foreground/70">
            {item.detail}
          </p>
          <p className="mt-5 text-lg">
            {item.price.toLocaleString("ru-RU")} ₽ за {item.duration}
          </p>
          <div className="mt-8 border border-foreground/10 bg-card px-4 py-5 md:px-5">
            <p className="font-heading text-2xl italic">Свободна ли дата</p>
            <p className="mt-1 text-sm text-foreground/55">
              Это не бронь. Если день занят, напишу в тот же день.
            </p>
            <div className="mt-6">
              <PhotoBookForm
                defaultFormat={item.category}
                defaultHours={item.duration}
                seriesTitle={item.title}
              />
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            {others.map((entry) => (
              <Link
                key={entry.id}
                href={`/photo/${entry.id}`}
                className="text-foreground/45 underline-offset-4 hover:text-foreground hover:underline"
              >
                {entry.title}
              </Link>
            ))}
          </div>
        </div>
      </article>
    </PhotoFrame>
  );
}
