import Link from "next/link";
import { notFound } from "next/navigation";

import { BarberFrame } from "@/components/demo/barber-frame";
import { DemoImage } from "@/components/demo/demo-shell";
import { DemoOrderForm } from "@/components/demo/demo-order-form";
import { BARBER_MASTERS, BARBER_SLOTS } from "@/lib/demo/catalog";
import { findCatalogItem, listVisibleCatalog } from "@/lib/demo/catalog-store";

export const dynamic = "force-dynamic";

export default async function BarberServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = findCatalogItem("barber", id);

  if (!item || item.available === false) {
    notFound();
  }

  const others = listVisibleCatalog("barber")
    .filter((entry) => entry.id !== item.id)
    .slice(0, 4);

  return (
    <BarberFrame>
      <article className="mx-auto grid max-w-6xl md:grid-cols-2">
        <div className="relative min-h-[50vh] md:min-h-[90vh]">
          <DemoImage
            src={item.image}
            alt={item.title}
            className="absolute inset-0 size-full"
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-12 md:px-12">
          <Link
            href="/barber#catalog"
            className="text-[11px] uppercase tracking-[0.28em] text-foreground/40 hover:text-accent"
          >
            ← Прайс
          </Link>
          <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-accent">
            {item.duration}
          </p>
          <h1 className="font-heading mt-2 text-4xl uppercase md:text-5xl">
            {item.title}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/70">
            {item.detail}
          </p>
          {item.composition ? (
            <p className="mt-3 text-sm text-foreground/45">Состав: {item.composition}</p>
          ) : null}
          <p className="mt-6 font-heading text-3xl tabular-nums">
            {item.price.toLocaleString("ru-RU")} ₽
          </p>
          <div className="mt-8 max-w-md">
            <DemoOrderForm
              brand="barber"
              productTitle={item.title}
              defaultSummary={`${item.duration ?? "визит"}, ${item.price} ₽`}
              cta="Занять слот"
              look="ticket"
              commentPlaceholder="Референс, длина, что не трогать"
              extras={[
                { type: "chips", label: "Мастер", options: BARBER_MASTERS },
                {
                  type: "chips",
                  label: "Слот",
                  options: BARBER_SLOTS.map((slot) => slot.label),
                },
              ]}
            />
          </div>
          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-foreground/40">
            {others.map((entry) => (
              <Link key={entry.id} href={`/barber/${entry.id}`} className="hover:text-accent">
                {entry.title}
              </Link>
            ))}
          </div>
        </div>
      </article>
    </BarberFrame>
  );
}
