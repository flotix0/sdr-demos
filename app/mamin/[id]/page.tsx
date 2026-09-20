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
      <div className="mx-auto max-w-xl px-4 py-10 md:py-16">
        <Link
          href="/mamin#menu"
          className="text-sm underline decoration-foreground/30 underline-offset-4"
        >
          к меню
        </Link>
        <article className="mt-6 border-2 border-dashed border-foreground bg-card px-5 py-8 shadow-[8px_8px_0_0_rgba(42,24,16,0.12)] md:px-8">
          <div className="border-b border-foreground/20 pb-4">
            <p className="text-[10px] tracking-[0.3em] uppercase">
              заявка · мамин торт
            </p>
            <h1 className="font-heading mt-1 text-4xl md:text-5xl">{item.title}</h1>
          </div>
          <div className="relative my-6 aspect-[4/5] w-full overflow-hidden border border-foreground/15">
            <DemoImage src={item.image} alt={item.title} />
          </div>
          <p className="text-sm leading-relaxed text-foreground/75">{item.detail}</p>
          <p className="mt-4 font-heading text-2xl">от 1 700 до 2 500 ₽/кг</p>
          <div className="mt-8">
            <MaminOrderForm productTitle={item.title} />
          </div>
        </article>
      </div>
    </MaminFrame>
  );
}
