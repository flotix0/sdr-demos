import Link from "next/link";

import { GalkinaFrame } from "@/components/demo/galkina-frame";
import { MaminOrderForm } from "@/components/demo/mamin-order-form";
import { listVisibleCatalog } from "@/lib/demo/catalog-store";
import { GALKINA_PLACE } from "@/lib/demo/galkina";

export default function GalkinaOrderPage() {
  return (
    <GalkinaFrame>
      <div className="mx-auto grid w-full max-w-5xl gap-6 px-4 py-10 md:px-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="border-2 border-foreground bg-card px-5 py-8 md:px-8">
          <Link
            href="/galkina#menu"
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
            Начинка в цене. Бенто 2000 ₽ с надписью, рисунок плюс 300 ₽, ягоды
            или цветы плюс 1000 ₽. Торт 2500 ₽ за кг белый, ягоды плюс 500 ₽,
            сложный декор по эскизу.
          </p>
          <div className="mt-8">
            <MaminOrderForm
              brand="galkina"
              cakeOptions={listVisibleCatalog("galkina").map((item) => item.title)}
              catalogPrices={Object.fromEntries(
                listVisibleCatalog("galkina").map((item) => [item.title, item.price])
              )}
            />
          </div>
        </article>
        <aside className="h-fit border-2 border-foreground bg-card px-5 py-6 lg:sticky lg:top-6">
          <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
            куда ехать
          </p>
          <h2 className="font-heading mt-2 text-2xl">Самовывоз</h2>
          <p className="mt-4 font-heading text-lg">{GALKINA_PLACE.title}</p>
          <p className="text-sm text-foreground/75">{GALKINA_PLACE.address}</p>
          <p className="text-xs text-foreground/50">{GALKINA_PLACE.note}</p>
          <p className="mt-5 text-sm leading-relaxed text-foreground/70">
            Доставку укажите в заявке. Адрес: улица, дом, подъезд, этаж, квартира.
          </p>
        </aside>
      </div>
    </GalkinaFrame>
  );
}
