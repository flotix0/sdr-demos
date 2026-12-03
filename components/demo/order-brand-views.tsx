import Link from "next/link";
import { notFound } from "next/navigation";

import { OrderBrandCatalog } from "@/components/demo/order-brand-catalog";
import { OrderBrandForm } from "@/components/demo/order-brand-form";
import { OrderBrandFrame } from "@/components/demo/order-brand-frame";
import { DemoLeadsAdmin } from "@/components/demo/demo-leads-admin";
import { DemoImage } from "@/components/demo/demo-shell";
import { listDemoLeads } from "@/lib/demo/leads-store";
import { orderBrand, type OrderBrandId } from "@/lib/demo/order-brands";

export function OrderBrandHome({ brandId }: { brandId: OrderBrandId }) {
  return (
    <OrderBrandFrame brandId={brandId}>
      <div className="mx-auto w-full max-w-[92rem] px-4 pt-3 md:px-8 md:pt-6">
        <OrderBrandCatalog brandId={brandId} />
      </div>
    </OrderBrandFrame>
  );
}

export function OrderBrandProduct({
  brandId,
  productId,
}: {
  brandId: OrderBrandId;
  productId: string;
}) {
  const brand = orderBrand(brandId);
  const item = brand.products.find((entry) => entry.id === productId);
  if (!item) {
    notFound();
  }

  return (
    <OrderBrandFrame brandId={brandId} showFooter={false}>
      <div className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col px-4 py-3 md:px-8">
        <Link
          href={`${brand.href}#menu`}
          className="w-fit text-sm underline decoration-foreground/30 underline-offset-4"
        >
          к витрине
        </Link>
        <div className="mt-3 grid gap-4 md:grid-cols-2 md:gap-8">
          <div className="relative aspect-[4/5] overflow-hidden border-2 border-foreground bg-card">
            <DemoImage src={item.image} alt={item.title} />
          </div>
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase">
              заявка · {brand.kicker}
            </p>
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
                {brand.compositionLabel}: {item.composition}
              </p>
            ) : null}
            <div className="mt-4">
              <OrderBrandForm
                brandId={brandId}
                productTitle={item.title}
                listedPrice={item.price}
              />
            </div>
          </div>
        </div>
      </div>
    </OrderBrandFrame>
  );
}

export function OrderBrandAdmin({ brandId }: { brandId: OrderBrandId }) {
  const brand = orderBrand(brandId);
  const leads = listDemoLeads(brandId);

  return (
    <OrderBrandFrame brandId={brandId}>
      <div className="mx-auto w-full max-w-[92rem] px-4 py-6 md:px-8 md:py-8">
        <DemoLeadsAdmin
          brand={brandId}
          title="Заявки"
          kicker=""
          imageAlt={brand.imageAlt}
          initialLeads={leads}
          emptyText="Оформите заявку с телефона, карточка появится здесь."
        />
      </div>
    </OrderBrandFrame>
  );
}
