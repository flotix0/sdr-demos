import Link from "next/link";

import { MaminCatalog } from "@/components/demo/mamin-catalog";
import { MaminFrame } from "@/components/demo/mamin-frame";
import { maminProducts } from "@/lib/demo/catalog";
import { MAMIN_PLACES } from "@/lib/demo/mamin";

export default function MaminDraftPage() {
  return (
    <MaminFrame>
      <section className="mx-auto w-full max-w-[92rem] px-4 py-10 md:px-8 md:py-14">
        <div className="mx-auto flex max-w-xl flex-col items-center border-2 border-foreground bg-card px-6 py-10 text-center shadow-[6px_6px_0_0_rgba(42,24,16,0.2)] md:px-10">
          <img
            src="/demo/mamin/logo.jpg"
            alt=""
            className="size-28 rounded-full border border-foreground/10 bg-white object-cover md:size-32"
          />
          <h1 className="font-heading mt-4 text-4xl leading-none md:text-5xl">
            Мамин торт
          </h1>
          <p className="mt-3 text-[11px] tracking-[0.28em] uppercase">
            Горный Щит · Солнечный · мама печёт больше 20 лет
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/75">
            Торты на заказ: день рождения, свадьба, корпоратив. Заказ за 3-5
            дней. От 1700 до 2500 ₽ за кг.
          </p>
          <a
            href="/mamin#menu"
            className="mt-6 inline-block border-2 border-foreground bg-accent px-5 py-2.5 text-sm tracking-wide text-accent-foreground uppercase"
          >
            Смотреть торты
          </a>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[92rem] px-4 md:px-8">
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
