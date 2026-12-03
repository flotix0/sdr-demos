import Link from "next/link";
import { notFound } from "next/navigation";

import { BuketFrame } from "@/components/demo/buket-frame";
import { BuketOrderForm } from "@/components/demo/buket-order-form";
import { DemoImage } from "@/components/demo/demo-shell";
import { buketProducts } from "@/lib/demo/buket";

export default async function BuketProductPage({
  params,
}: PageProps<"/buket/[id]">) {
  const { id } = await params;
  const item = buketProducts.find((entry) => entry.id === id);

  if (!item) {
    notFound();
  }

  return (
    <BuketFrame showFooter={false}>
      <div className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col px-4 py-3 md:px-8">
        <Link
          href="/buket#menu"
          className="w-fit text-sm underline decoration-foreground/30 underline-offset-4"
        >
          к витрине
        </Link>
        <div className="mt-3 grid gap-4 md:grid-cols-2 md:gap-8">
          <div className="relative aspect-[4/5] overflow-hidden border-2 border-foreground bg-card">
            <DemoImage src={item.image} alt={item.title} />
          </div>
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase">заявка · цветы</p>
            <h1 className="font-heading mt-1 text-3xl leading-none md:text-4xl">
              {item.title}
            </h1>
            <p className="mt-2 text-sm leading-snug text-foreground/75">
              {item.detail}
            </p>
            <p className="font-price mt-2 text-xl">
              {item.price.toLocaleString("ru-RU")} ₽
            </p>
            {item.composition ? (
              <p className="mt-2 text-sm text-foreground/60">
                Состав: {item.composition}
              </p>
            ) : null}
            <div className="mt-4">
              <BuketOrderForm
                productTitle={item.title}
                listedPrice={item.price}
              />
            </div>
          </div>
        </div>
      </div>
    </BuketFrame>
  );
}
