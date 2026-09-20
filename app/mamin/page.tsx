import Link from "next/link";

import { MaminFrame } from "@/components/demo/mamin-frame";
import { DemoImage } from "@/components/demo/demo-shell";
import { MaminOrderForm } from "@/components/demo/mamin-order-form";
import { maminProducts } from "@/lib/demo/catalog";
import { MAMIN_FILLINGS, MAMIN_PLACES } from "@/lib/demo/mamin";

export default function MaminDraftPage() {
  return (
    <MaminFrame>
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
        <div className="flex flex-col items-center border-2 border-foreground bg-card px-6 py-10 text-center shadow-[6px_6px_0_0_rgba(42,24,16,0.2)] md:px-12 md:py-14">
          <img
            src="/demo/mamin/logo.jpg"
            alt="Мамин торт"
            className="size-36 rounded-full border border-foreground/10 bg-white object-cover md:size-44"
          />
          <p className="mt-6 text-[11px] tracking-[0.28em] uppercase">
            Горный Щит · Солнечный · мама печёт больше 20 лет
          </p>
          <h1 className="font-heading mt-3 text-4xl leading-[0.95] md:text-6xl">
            Мамин торт
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/75">
            Торты на заказ: день рождения, свадьба, корпоратив. Заказ за 3-5
            дней. От 1700 до 2500 ₽ за кг.
          </p>
          <a
            href="/mamin#order"
            className="mt-6 border-2 border-foreground bg-accent px-5 py-2.5 text-sm tracking-wide text-accent-foreground uppercase"
          >
            Заказать торт
          </a>
        </div>
      </section>

      <section
        id="order"
        className="mx-auto grid max-w-6xl scroll-mt-8 gap-4 px-4 pb-4 md:grid-cols-[minmax(0,1fr)_minmax(240px,320px)] md:px-6"
      >
        <div className="border-2 border-foreground bg-card px-5 py-6 md:px-6 md:py-8">
          <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
            заявка
          </p>
          <h2 className="font-heading mt-2 text-3xl">Индивидуальный заказ</h2>
          <p className="mt-2 max-w-xl text-sm text-foreground/70">
            Дата, начинка, картинка и надпись в одной заявке. Перезвоним, чтобы
            подтвердить.
          </p>
          <div className="mt-6">
            <MaminOrderForm
              cakeOptions={maminProducts.map((item) => item.title)}
            />
          </div>
        </div>
        <div
          id="pickup"
          className="h-fit border-2 border-foreground bg-card px-5 py-6 md:sticky md:top-6 md:px-6 md:py-8"
        >
          <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
            куда ехать
          </p>
          <h2 className="font-heading mt-2 text-3xl">Самовывоз и доставка</h2>
          <ul className="mt-5 space-y-4">
            {MAMIN_PLACES.map((place) => (
              <li key={place.title}>
                <p className="font-heading text-xl">{place.title}</p>
                <p className="text-sm text-foreground/75">{place.address}</p>
                <p className="text-xs text-foreground/50">{place.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-foreground/75">
            Доставка по Екатеринбургу до 21:00. Адрес с подъездом и этажом
            укажите в заявке.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl border-y border-foreground/20 px-4 py-3 text-[11px] tracking-[0.2em] uppercase text-foreground/60 md:px-6">
        торты на заказ · {maminProducts.map((item) => item.title).join(" · ")}
      </div>

      <section
        id="menu"
        className="mx-auto grid max-w-6xl scroll-mt-8 gap-8 px-4 py-12 md:grid-cols-[minmax(260px,340px)_1fr] md:px-6 md:py-16"
      >
        <aside className="h-fit bg-[#2a1810] px-5 py-6 text-[#f3e6c8] md:sticky md:top-6 md:px-6 md:py-8">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#f3e6c8]/60">
            меню
          </p>
          <h2 className="font-heading mt-2 text-3xl text-[#f3e6c8]">Сейчас</h2>
          <ul className="mt-6 space-y-3">
            {maminProducts.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/mamin/${item.id}`}
                  className="flex items-baseline gap-2 text-sm hover:text-white"
                >
                  <span className="font-heading text-lg leading-none">
                    {item.title}
                  </span>
                  <span className="min-w-4 flex-1 border-b border-dotted border-[#f3e6c8]/35" />
                  <span className="tabular-nums">
                    {item.price.toLocaleString("ru-RU")} ₽/кг
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[11px] leading-relaxed text-[#f3e6c8]/55">
            От 1700 до 2500 ₽ за кг. Начинку, картинку и надпись укажите в
            заявке. Самовывоз: Будённого 1М или Лучистая 2.
          </p>
        </aside>

        <div className="columns-1 gap-4 sm:columns-2">
          {maminProducts.map((item, index) => (
            <Link
              key={item.id}
              href={`/mamin/${item.id}`}
              className="mb-4 block break-inside-avoid border-2 border-foreground bg-card p-2"
            >
              <div
                className={
                  index % 3 === 0 ? "relative h-72" : "relative h-52"
                }
              >
                <DemoImage src={item.image} alt={item.title} />
              </div>
              <p className="font-heading mt-2 px-1 text-lg">{item.title}</p>
              <p className="px-1 pb-1 text-xs text-foreground/60">{item.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="fillings" className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
        <div className="border-2 border-foreground bg-card px-5 py-6 md:px-8 md:py-8">
          <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
            начинки
          </p>
          <h2 className="font-heading mt-2 text-3xl">Что внутри</h2>
          <p className="mt-2 max-w-xl text-sm text-foreground/70">
            Ориентир: от 1700 до 2500 ₽ за кг. Точную начинку выберите в заявке.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {MAMIN_FILLINGS.filter((name) => name !== "Напишу свой вкус").map(
              (name) => (
                <li
                  key={name}
                  className="border-2 border-foreground px-3 py-1.5 text-sm"
                >
                  {name}
                </li>
              )
            )}
          </ul>
        </div>
      </section>
    </MaminFrame>
  );
}
