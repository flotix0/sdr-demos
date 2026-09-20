import Link from "next/link";
import { notFound } from "next/navigation";

import { MaminFrame } from "@/components/demo/mamin-frame";
import { DemoImage } from "@/components/demo/demo-shell";
import { MaminOrderForm } from "@/components/demo/mamin-order-form";
import { findMaminProduct } from "@/lib/demo/catalog";

export default async function MaminProductPage({
  params,
}: PageProps<"/mamin/[id]">) {
  const { id } = await params;
  const item = findMaminProduct(id);

  if (!item) {
    notFound();
  }

  return (
    <MaminFrame>
      <div className="mx-auto w-full max-w-[92rem] px-4 py-8 md:px-8 md:py-12">
        <Link
          href="/mamin#menu"
          className="text-sm underline decoration-foreground/30 underline-offset-4"
        >
          к меню
        </Link>
        <article className="mt-6 grid overflow-hidden border-2 border-foreground bg-card lg:grid-cols-[minmax(0,1.1fr)_minmax(380px,560px)]">
          <div className="relative min-h-80 w-full lg:min-h-[720px]">
            <div className="absolute inset-0">
              <DemoImage src={item.image} alt={item.title} />
            </div>
          </div>
          <div className="border-t-2 border-foreground px-5 py-8 lg:border-t-0 lg:border-l-2 lg:px-8 lg:py-10">
            <p className="text-[10px] tracking-[0.3em] uppercase">
              заявка · мамин торт
            </p>
            <h1 className="font-heading mt-1 text-4xl md:text-5xl">{item.title}</h1>
            <p className="mt-4 text-sm leading-relaxed text-foreground/75">
              {item.detail}
            </p>
            <p className="mt-4 font-heading text-2xl">от 1 700 до 2 500 ₽/кг</p>
            <div className="mt-8">
              <MaminOrderForm productTitle={item.title} />
            </div>
          </div>
        </article>
      </div>
    </MaminFrame>
  );
}
