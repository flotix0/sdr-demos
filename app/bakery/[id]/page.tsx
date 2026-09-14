import { notFound } from "next/navigation";

import { DemoOrderForm } from "@/components/demo/demo-order-form";
import { DemoPanel, DemoShell } from "@/components/demo/demo-shell";
import { findBakeryProduct } from "@/lib/demo/catalog";
import { cn } from "@/lib/utils";

export default async function BakeryProductPage({
  params,
}: PageProps<"/bakery/[id]">) {
  const { id } = await params;
  const item = findBakeryProduct(id);

  if (!item) {
    notFound();
  }

  return (
    <DemoShell brand="bakery">
      <DemoPanel>
        <div className={cn("mb-6 h-40 rounded-2xl", item.accent)} />
        <h1 className="font-heading text-3xl font-semibold">{item.title}</h1>
        <p className="mt-2 text-secondary/70">{item.blurb}</p>
        <p className="mt-4 text-xl font-semibold">
          от {item.price.toLocaleString("ru-RU")} ₽
        </p>
        <div className="mt-6 max-w-md">
          <DemoOrderForm
            brand="bakery"
            productTitle={item.title}
            defaultSummary={`Вес и дата уточним в переписке, от ${item.price} ₽`}
          />
        </div>
      </DemoPanel>
    </DemoShell>
  );
}
