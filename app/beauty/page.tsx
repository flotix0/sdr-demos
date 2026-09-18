"use client";

import Link from "next/link";

import { BeautyFrame } from "@/components/demo/beauty-frame";
import { DemoImage } from "@/components/demo/demo-shell";
import { useDemoCatalog } from "@/components/demo/use-demo-catalog";

export default function BeautyDemoPage() {
  const { visible } = useDemoCatalog("beauty");

  return (
    <BeautyFrame>
      <section className="relative overflow-hidden">
        <div className="grid min-h-[78vh] lg:grid-cols-2">
          <div className="flex flex-col justify-end px-5 py-16 md:px-12 md:py-24">
            <p className="text-[11px] tracking-[0.32em] uppercase text-accent">
              Кировградская · по записи
            </p>
            <h1 className="font-heading mt-4 max-w-lg text-5xl leading-[0.95] md:text-7xl">
              Окно к мастеру без «перезвоните позже».
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-foreground/70 md:text-base">
              Услуга, длительность, кто принимает. Клиент выбирает слот — заявка
              в кабинете, не в директ между слоями геля.
            </p>
            <a
              href="#catalog"
              className="mt-10 w-fit text-[11px] tracking-[0.28em] uppercase text-accent"
            >
              Смотреть услуги
            </a>
          </div>
          <div className="relative min-h-[42vh]">
            <DemoImage src="/demo/beauty/hero.jpg" alt="Студия Пудра" />
          </div>
        </div>
      </section>

      <section
        id="catalog"
        className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 px-5 py-16 md:grid-cols-2 md:px-12 lg:grid-cols-3"
      >
        {visible.map((item) => (
          <Link
            key={item.id}
            href={`/beauty/${item.id}`}
            className="group overflow-hidden rounded-[1.75rem] bg-card shadow-sm"
          >
            <div className="relative h-52">
              <DemoImage src={item.image} alt={item.title} />
              {item.badge ? (
                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[11px] text-accent">
                  {item.badge}
                </span>
              ) : null}
            </div>
            <div className="space-y-2 p-5">
              <p className="text-[11px] tracking-[0.2em] uppercase text-foreground/40">
                {item.category}
                {item.duration ? ` · ${item.duration}` : ""}
              </p>
              <h2 className="font-heading text-2xl leading-tight">{item.title}</h2>
              <p className="text-sm leading-relaxed text-foreground/65">{item.blurb}</p>
              <p className="pt-1 text-sm">
                {item.price.toLocaleString("ru-RU")} ₽
                <span className="ml-2 text-accent group-hover:underline">карточка</span>
              </p>
            </div>
          </Link>
        ))}
      </section>

      <section className="border-t border-foreground/10 px-5 py-16 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
          {[
            ["Мастер", "В карточке видно, кто принимает. Не «администратор уточнит»."],
            ["Слот", "Пять окон на сегодня и завтра. Занятое мастер отметит в кабинете."],
            ["Кабинет", "Новая → подтвердили → готово. Как журнал записи, только с телефона клиента."],
          ].map(([title, text]) => (
            <div key={title}>
              <h3 className="font-heading text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/60">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </BeautyFrame>
  );
}
