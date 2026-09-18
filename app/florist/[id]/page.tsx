import Link from "next/link";
import { notFound } from "next/navigation";

import { DemoImage } from "@/components/demo/demo-shell";
import { DemoOrderForm } from "@/components/demo/demo-order-form";
import { FloristFrame } from "@/components/demo/florist-frame";
import { findCatalogItem, listVisibleCatalog } from "@/lib/demo/catalog-store";

export const dynamic = "force-dynamic";

export default async function FloristProductPage({
  params,
}: PageProps<"/florist/[id]">) {
  const { id } = await params;
  const item = findCatalogItem("florist", id);

  if (!item || item.available === false) {
    notFound();
  }

  const others = listVisibleCatalog("florist")
    .filter((entry) => entry.id !== item.id)
    .slice(0, 3);

  return (
    <FloristFrame>
      <article className="grid min-h-screen min-h-dvh lg:grid-cols-2">
        <div className="relative h-[70vh] lg:h-auto lg:min-h-screen">
          <DemoImage
            src={item.image}
            alt={item.title}
            className="absolute inset-0 size-full"
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-12 md:px-14 lg:py-24">
          <Link
            href="/florist#catalog"
            className="text-[11px] tracking-[0.28em] uppercase text-foreground/45 hover:text-accent"
          >
            ← Зал
          </Link>
          {item.category ? (
            <p className="mt-6 text-[11px] tracking-[0.28em] uppercase text-accent">
              {item.category}
            </p>
          ) : null}
          <h1 className="font-heading mt-2 text-4xl italic leading-tight md:text-6xl">
            {item.title}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/65">
            {item.detail}
          </p>
          {item.composition ? (
            <p className="mt-4 max-w-md text-sm text-foreground/50">
              Состав: {item.composition}
            </p>
          ) : null}
          <p className="mt-6 text-lg tracking-[0.18em] uppercase">
            от {item.price.toLocaleString("ru-RU")} ₽
          </p>
          <ul className="mt-6 space-y-1 text-sm text-foreground/55">
            <li>Доставка по Уралмашу — обычно 90 минут</li>
            <li>Самовывоз — Космонавтов, 41</li>
            <li>Открытка и лента — в заявке</li>
          </ul>
          <div className="mt-10 max-w-md">
            <DemoOrderForm
              brand="florist"
              productTitle={item.title}
              defaultSummary={`Букет к дате, бюджет от ${item.price} ₽`}
              cta="Отправить заявку"
              look="atelier"
              commentPlaceholder="Адрес, лента, текст открытки"
              extras={[
                {
                  type: "chips",
                  label: "Повод",
                  options: ["Свидание", "День рождения", "Извинение", "Без повода"],
                },
                {
                  type: "chips",
                  label: "Когда",
                  options: ["Сегодня до 14:00", "К вечеру", "Завтра"],
                },
                {
                  type: "chips",
                  label: "Как получить",
                  options: ["Доставка", "Самовывоз"],
                },
              ]}
            />
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {others.map((entry) => (
              <Link key={entry.id} href={`/florist/${entry.id}`} className="group">
                <div className="relative h-24 overflow-hidden">
                  <DemoImage src={entry.image} alt="" />
                </div>
                <p className="mt-2 font-heading text-sm italic group-hover:text-accent">
                  {entry.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </FloristFrame>
  );
}
