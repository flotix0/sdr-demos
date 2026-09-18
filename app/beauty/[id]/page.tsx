import Link from "next/link";
import { notFound } from "next/navigation";

import { BeautyFrame } from "@/components/demo/beauty-frame";
import { DemoImage } from "@/components/demo/demo-shell";
import { DemoOrderForm } from "@/components/demo/demo-order-form";
import { BEAUTY_MASTERS, BEAUTY_SLOTS } from "@/lib/demo/catalog";
import { findCatalogItem, listVisibleCatalog } from "@/lib/demo/catalog-store";

export const dynamic = "force-dynamic";

export default async function BeautyServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = findCatalogItem("beauty", id);

  if (!item || item.available === false) {
    notFound();
  }

  const others = listVisibleCatalog("beauty")
    .filter((entry) => entry.id !== item.id)
    .slice(0, 3);

  return (
    <BeautyFrame>
      <article className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-2 md:px-12 md:py-16">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
            <DemoImage src={item.image} alt={item.title} />
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <Link
            href="/beauty#catalog"
            className="text-[11px] tracking-[0.28em] uppercase text-foreground/40 hover:text-accent"
          >
            ← Услуги
          </Link>
          <p className="mt-6 text-[11px] tracking-[0.22em] uppercase text-accent">
            {item.category}
            {item.duration ? ` · ${item.duration}` : ""}
          </p>
          <h1 className="font-heading mt-2 text-4xl md:text-5xl">{item.title}</h1>
          <p className="mt-4 text-sm leading-relaxed text-foreground/70">{item.detail}</p>
          {item.composition ? (
            <p className="mt-3 text-sm text-foreground/50">Входит: {item.composition}</p>
          ) : null}
          <p className="mt-6 font-heading text-3xl">
            {item.price.toLocaleString("ru-RU")} ₽
          </p>
          <div className="mt-8 max-w-md">
            <DemoOrderForm
              brand="beauty"
              productTitle={item.title}
              defaultSummary={`${item.duration ?? "визит"}, ${item.price} ₽`}
              cta="Записаться"
              look="pill"
              commentPlaceholder="Покрытие, аллергия, что поправить"
              extras={[
                { type: "chips", label: "Мастер", options: BEAUTY_MASTERS },
                {
                  type: "chips",
                  label: "Слот",
                  options: BEAUTY_SLOTS.map((slot) => slot.label),
                },
              ]}
            />
          </div>
          <div className="mt-10 flex flex-wrap gap-4 text-sm">
            {others.map((entry) => (
              <Link
                key={entry.id}
                href={`/beauty/${entry.id}`}
                className="text-foreground/45 hover:text-accent"
              >
                {entry.title}
              </Link>
            ))}
          </div>
        </div>
      </article>
    </BeautyFrame>
  );
}
