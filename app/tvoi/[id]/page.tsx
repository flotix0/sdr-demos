import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { LightProductSplit } from "@/components/demo/light-product-split";
import { VenchikFrame } from "@/components/demo/venchik-frame";
import { VenchikOrderForm } from "@/components/demo/venchik-order-form";
import { findCatalogItem } from "@/lib/demo/catalog-store";

function priceLabel(item: { price: number; category?: string }) {
  if (item.category === "Торты" || item.category === "Детские") {
    return `от ${item.price.toLocaleString("ru-RU")} ₽/кг`;
  }
  return `${item.price.toLocaleString("ru-RU")} ₽`;
}

export default async function TvoiProductPage({
  params,
}: PageProps<"/tvoi/[id]">) {
  const { id } = await params;
  await connection();
  const item = findCatalogItem("tvoi", id);

  if (!item) {
    notFound();
  }

  return (
    <VenchikFrame brand="tvoi" showFooter={false}>
      <div className="flex w-full flex-1 flex-col px-4 py-3 md:px-12 md:py-4">
        <Link
          href="/tvoi#menu"
          className="w-fit text-sm text-foreground/50 underline underline-offset-4"
        >
          к меню
        </Link>
        <LightProductSplit src={item.image} alt={item.title} badge={item.badge}>
          <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/40">
            заявка · твой десерт
          </p>
          <h1 className="font-heading mt-1 text-2xl leading-none italic md:text-3xl">
            {item.title}
          </h1>
          <p className="mt-1.5 text-sm leading-snug text-foreground/65">
            {item.detail}
          </p>
          <p className="mt-1.5 text-base text-foreground/80">{priceLabel(item)}</p>
          <div className="mt-4">
            <VenchikOrderForm brand="tvoi" productTitle={item.title} compact />
          </div>
        </LightProductSplit>
      </div>
    </VenchikFrame>
  );
}
