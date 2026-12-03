import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { DemoImage } from "@/components/demo/demo-shell";
import { GalkinaFrame } from "@/components/demo/galkina-frame";
import { GalkinaProductSplit } from "@/components/demo/galkina-product-split";
import { MaminOrderForm } from "@/components/demo/mamin-order-form";
import { findCatalogItem, listVisibleCatalog } from "@/lib/demo/catalog-store";
import { galkinaDecorBadge } from "@/lib/demo/galkina";

function galkinaPriceUnit(_category?: string) {
  return "₽";
}

export default async function GalkinaProductPage({
  params,
}: PageProps<"/galkina/[id]">) {
  const { id } = await params;
  await connection();
  const item = findCatalogItem("galkina", id);

  if (!item) {
    notFound();
  }

  const rest = listVisibleCatalog("galkina").filter(
    (entry) => entry.id !== item.id
  );
  const others = [
    ...rest.filter((entry) => entry.category === item.category),
    ...rest.filter((entry) => entry.category !== item.category),
  ].slice(0, 8);
  const priceUnit = galkinaPriceUnit(item.category);
  const decorBadge = galkinaDecorBadge(item.category);

  return (
    <GalkinaFrame showFooter={false}>
      <div className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col px-4 py-3 md:px-8">
        <Link
          href="/galkina#menu"
          className="w-fit text-sm underline decoration-foreground/30 underline-offset-4"
        >
          к меню
        </Link>
        <GalkinaProductSplit
          brand="galkina"
          id={item.id}
          image={item.image}
          images={item.gallery}
          alt={item.title}
          badge={decorBadge}
        >
          <p className="text-[10px] tracking-[0.3em] uppercase">
            заявка · кондитерская
          </p>
          <h1 className="font-heading mt-1 text-3xl leading-none md:text-4xl">
            {item.title}
          </h1>
          <p className="mt-2 text-sm leading-snug text-foreground/75">
            {item.detail}
          </p>
          <p className="mt-2 font-price text-xl">
            {`${item.price.toLocaleString("ru-RU")} ${priceUnit}`}
          </p>
          <div className="mt-4">
            <MaminOrderForm
              key={item.id}
              brand="galkina"
              productTitle={item.title}
              listedPrice={item.price}
              compact
            />
          </div>
        </GalkinaProductSplit>

        {others.length > 0 ? (
          <section className="mt-8 pb-10">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50">
                  меню
                </p>
                <h2 className="font-heading mt-1 text-2xl md:text-3xl">
                  Ещё можно заказать
                </h2>
              </div>
              <Link
                href="/galkina#menu"
                className="shrink-0 text-sm underline decoration-foreground/30 underline-offset-4"
              >
                всё меню
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
              {others.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/galkina/${entry.id}`}
                  className="flex flex-col border-2 border-foreground bg-card p-2"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <DemoImage src={entry.image} alt={entry.title} />
                    {galkinaDecorBadge(entry.category) ? (
                      <span className="absolute bottom-2 left-2 border-2 border-foreground bg-background px-1.5 py-0.5 text-[9px] tracking-wide uppercase">
                        {galkinaDecorBadge(entry.category)}
                      </span>
                    ) : null}
                  </div>
                  <p className="font-heading mt-2 text-base leading-tight md:text-lg">
                    {entry.title}
                  </p>
                  <p className="font-price mt-1 text-sm">
                    {`${entry.price.toLocaleString("ru-RU")} ${galkinaPriceUnit(entry.category)}`}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </GalkinaFrame>
  );
}
