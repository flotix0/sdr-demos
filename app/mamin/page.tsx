import Link from "next/link";

import { MaminCatalog } from "@/components/demo/mamin-catalog";
import { MaminFrame } from "@/components/demo/mamin-frame";
import { maminProducts } from "@/lib/demo/catalog";
import { MAMIN_PLACES } from "@/lib/demo/mamin";

export default function MaminDraftPage() {
  return (
    <MaminFrame>
      <div className="mx-auto w-full max-w-[92rem] px-4 pt-6 md:px-8 md:pt-8">
        <MaminCatalog products={maminProducts} />

        <section id="pickup" className="mb-16 grid gap-4 md:grid-cols-3">
          {MAMIN_PLACES.map((place) => (
            <div
              key={place.title}
              className="border-2 border-foreground bg-card px-5 py-6"
            >
              <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
                самовывоз
              </p>
              <h2 className="font-heading mt-2 text-3xl">{place.title}</h2>
              <p className="mt-3 text-sm text-foreground/75">{place.address}</p>
              <p className="mt-1 text-sm text-foreground/55">{place.note}</p>
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">
                Доставка по городу до 21:00, если не успеваете забрать сами.
              </p>
            </div>
          ))}
          <div className="border-2 border-foreground bg-accent px-5 py-6 text-accent-foreground">
            <p className="text-[10px] tracking-[0.35em] uppercase opacity-70">
              свой торт
            </p>
            <h2 className="font-heading mt-2 text-3xl">Индивидуальный заказ</h2>
            <p className="mt-3 text-sm leading-relaxed opacity-80">
              Нет нужного в каталоге: начинка, картинка оформления и надпись в
              одной заявке.
            </p>
            <Link
              href="/mamin/order"
              className="mt-6 inline-block border-2 border-foreground bg-background px-5 py-2.5 text-sm tracking-wide text-foreground uppercase"
            >
              Собрать заявку
            </Link>
          </div>
        </section>
      </div>
    </MaminFrame>
  );
}
