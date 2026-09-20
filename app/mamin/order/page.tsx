import Link from "next/link";

import { MaminFrame } from "@/components/demo/mamin-frame";
import { MaminOrderForm } from "@/components/demo/mamin-order-form";
import { listVisibleCatalog } from "@/lib/demo/catalog-store";
import { MAMIN_PLACES } from "@/lib/demo/mamin";

export default function MaminOrderPage() {
  return (
    <MaminFrame>
      <div className="mx-auto grid w-full max-w-5xl gap-6 px-4 py-10 md:px-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="border-2 border-foreground bg-card px-5 py-8 md:px-8">
          <Link
            href="/mamin#menu"
            className="text-sm underline decoration-foreground/30 underline-offset-4"
          >
            к меню
          </Link>
          <p className="mt-6 text-[10px] tracking-[0.35em] uppercase text-foreground/50">
            заявка
          </p>
          <h1 className="font-heading mt-2 text-4xl md:text-5xl">
            Индивидуальный заказ
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/70">
            Дата, начинка, картинка оформления и надпись в одной заявке.
            Перезвоним, чтобы подтвердить.
          </p>
          <div className="mt-8">
            <MaminOrderForm
              cakeOptions={listVisibleCatalog("mamin").map((item) => item.title)}
            />
          </div>
        </article>
        <aside className="h-fit border-2 border-foreground bg-card px-5 py-6 lg:sticky lg:top-6">
          <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
            куда ехать
          </p>
          <h2 className="font-heading mt-2 text-2xl">Самовывоз</h2>
          <ul className="mt-4 space-y-4">
            {MAMIN_PLACES.map((place) => (
              <li key={place.title}>
                <p className="font-heading text-lg">{place.title}</p>
                <p className="text-sm text-foreground/75">{place.address}</p>
                <p className="text-xs text-foreground/50">{place.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-foreground/70">
            Доставка до 21:00. Адрес напишите в заявке.
          </p>
        </aside>
      </div>
    </MaminFrame>
  );
}
