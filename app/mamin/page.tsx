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

        <section
          id="pickup"
          className="mb-16 border-2 border-foreground bg-card px-5 py-6 md:px-8 md:py-8"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
                куда ехать
              </p>
              <h2 className="font-heading mt-2 text-3xl">Самовывоз и доставка</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {MAMIN_PLACES.map((place) => (
                  <li key={place.title}>
                    <p className="font-heading text-xl">{place.title}</p>
                    <p className="text-sm text-foreground/75">{place.address}</p>
                    <p className="text-xs text-foreground/50">{place.note}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-foreground/75">
                Доставка по Екатеринбургу до 21:00.
              </p>
            </div>
            <div className="max-w-sm">
              <p className="text-sm leading-relaxed text-foreground/70">
                Если в каталоге нет нужного торта, соберите свой: начинка,
                картинка и надпись.
              </p>
              <Link
                href="/mamin/order"
                className="mt-4 inline-block border-2 border-foreground bg-accent px-5 py-2.5 text-sm tracking-wide text-accent-foreground uppercase"
              >
                Индивидуальный заказ
              </Link>
            </div>
          </div>
        </section>
      </div>
    </MaminFrame>
  );
}
