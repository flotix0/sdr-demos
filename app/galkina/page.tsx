import Link from "next/link";

import { GalkinaFrame } from "@/components/demo/galkina-frame";
import { MaminCatalog } from "@/components/demo/mamin-catalog";
import { GALKINA_PLACE } from "@/lib/demo/galkina";

export default function GalkinaDraftPage() {
  return (
    <GalkinaFrame>
      <div className="mx-auto w-full max-w-[92rem] px-4 pt-3 md:px-8 md:pt-6">
        <MaminCatalog brand="galkina" />

        <section id="pickup" className="mb-16 grid gap-4 md:grid-cols-2">
          <div className="border-2 border-foreground bg-card px-5 py-6">
            <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
              самовывоз
            </p>
            <h2 className="font-heading mt-2 text-3xl">{GALKINA_PLACE.title}</h2>
            <p className="mt-3 text-sm text-foreground/75">
              {GALKINA_PLACE.address}
            </p>
            <p className="mt-1 text-sm text-foreground/55">{GALKINA_PLACE.note}</p>
            <p className="mt-4 text-sm leading-relaxed text-foreground/70">
              Доставку по городу укажите в заявке, если не успеваете забрать сами.
            </p>
          </div>
          <div className="border-2 border-foreground bg-accent px-5 py-6 text-accent-foreground">
            <p className="text-[10px] tracking-[0.35em] uppercase opacity-70">
              свой торт
            </p>
            <h2 className="font-heading mt-2 text-3xl">Индивидуальный заказ</h2>
            <p className="mt-3 text-sm leading-relaxed opacity-80">
              Нет нужного в каталоге: начинка в цене, меняется только дизайн.
              Бенто 2000 ₽ с надписью, рисунок плюс 300 ₽, ягоды или цветы плюс
              1000 ₽. Торт 2500 ₽ за кг белый, ягоды плюс 500 ₽, сложный декор
              по эскизу.
            </p>
            <Link
              href="/galkina/order"
              className="mt-6 inline-block border-2 border-foreground bg-background px-5 py-2.5 text-sm tracking-wide text-foreground uppercase"
            >
              Собрать заявку
            </Link>
          </div>
        </section>
      </div>
    </GalkinaFrame>
  );
}
