import Link from "next/link";
import { notFound } from "next/navigation";

import { BakeryFrame } from "@/components/demo/bakery-frame";
import { DemoImage } from "@/components/demo/demo-shell";
import { DemoOrderForm } from "@/components/demo/demo-order-form";
import { findBakeryProduct } from "@/lib/demo/catalog";

export default async function BakeryProductPage({
  params,
}: PageProps<"/bakery/[id]">) {
  const { id } = await params;
  const item = findBakeryProduct(id);

  if (!item) {
    notFound();
  }

  const ticket = String(
    ((item.title.length * 17 + Math.floor(item.price / 100)) % 80) + 12
  ).padStart(2, "0");

  return (
    <BakeryFrame>
      <div className="mx-auto max-w-xl px-4 py-10 md:py-16">
        <Link
          href="/bakery#menu"
          className="text-sm underline decoration-foreground/30 underline-offset-4"
        >
          ← к меню
        </Link>
        <article className="mt-6 border-2 border-dashed border-foreground bg-card px-5 py-8 shadow-[8px_8px_0_0_rgba(42,24,16,0.12)] md:px-8">
          <div className="flex items-start justify-between gap-4 border-b border-foreground/20 pb-4">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase">
                заказ · тёплое тесто
              </p>
              <h1 className="font-heading mt-1 text-4xl md:text-5xl">{item.title}</h1>
            </div>
            <p className="font-heading text-2xl tabular-nums">№{ticket}</p>
          </div>
          <div className="relative my-6 h-64 border border-foreground/15 md:h-80">
            <DemoImage src={item.image} alt={item.title} />
          </div>
          <p className="text-sm leading-relaxed text-foreground/75">{item.detail}</p>
          <p className="mt-4 font-heading text-2xl">
            от {item.price.toLocaleString("ru-RU")} ₽
          </p>
          <div className="mt-8">
            <DemoOrderForm
              brand="bakery"
              productTitle={item.title}
              defaultSummary={`Вес и дата уточним в переписке, от ${item.price} ₽`}
              cta="Отдать записку"
              look="ticket"
              extras={[
                {
                  type: "chips",
                  label: "Вес",
                  options: ["1,5 кг", "2 кг", "2,5 кг"],
                },
                {
                  type: "chips",
                  label: "Как получить",
                  options: ["Самовывоз", "Доставка"],
                },
                { type: "date", label: "К какой дате" },
              ]}
            />
          </div>
        </article>
      </div>
    </BakeryFrame>
  );
}
