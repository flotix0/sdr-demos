import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { MaminFrame } from "@/components/demo/mamin-frame";
import { DemoImage } from "@/components/demo/demo-shell";
import { MaminOrderForm } from "@/components/demo/mamin-order-form";
import { findCatalogItem } from "@/lib/demo/catalog-store";

export default async function MaminProductPage({
  params,
}: PageProps<"/mamin/[id]">) {
  const { id } = await params;
  await connection();
  const item = findCatalogItem("mamin", id);

  if (!item) {
    notFound();
  }

  return (
    <MaminFrame showFooter={false}>
      <div className="mx-auto flex w-full max-w-[92rem] flex-1 flex-col px-4 py-3 md:px-8">
        <Link
          href="/mamin#menu"
          className="w-fit text-sm underline decoration-foreground/30 underline-offset-4"
        >
          к меню
        </Link>
        <article className="mt-3 grid min-h-0 flex-1 overflow-hidden border-2 border-foreground bg-card lg:grid-cols-[minmax(0,1fr)_minmax(360px,480px)]">
          <div className="relative hidden min-h-0 lg:block">
            <div className="absolute inset-0">
              <DemoImage src={item.image} alt={item.title} />
            </div>
          </div>
          <div className="flex min-h-0 flex-col overflow-auto border-foreground px-4 py-4 lg:border-l-2 lg:px-5 lg:py-5">
            <div className="relative mb-3 aspect-[4/5] w-full overflow-hidden border border-foreground/15 lg:hidden">
              <DemoImage src={item.image} alt={item.title} />
            </div>
            <p className="text-[10px] tracking-[0.3em] uppercase">
              заявка · мамин торт
            </p>
            <h1 className="font-heading mt-1 text-3xl leading-none md:text-4xl">
              {item.title}
            </h1>
            <p className="mt-2 text-sm leading-snug text-foreground/75">
              {item.detail}
            </p>
            <p className="mt-2 font-heading text-xl">
              от {item.price.toLocaleString("ru-RU")} ₽/кг
            </p>
            <div className="mt-4">
              <MaminOrderForm productTitle={item.title} compact />
            </div>
          </div>
        </article>
      </div>
    </MaminFrame>
  );
}
