"use client";

import Link from "next/link";

import { BarberFrame } from "@/components/demo/barber-frame";
import { DemoImage } from "@/components/demo/demo-shell";
import { useDemoCatalog } from "@/components/demo/use-demo-catalog";

export default function BarberDemoPage() {
  const { visible } = useDemoCatalog("barber");

  return (
    <BarberFrame>
      <section className="relative min-h-[82vh] overflow-hidden">
        <DemoImage
          src="/demo/barber/hero.jpg"
          alt=""
          className="absolute inset-0 size-full"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative flex min-h-[82vh] flex-col justify-end px-5 py-16 md:px-12 md:py-20">
          <p className="text-[11px] uppercase tracking-[0.35em] text-accent">
            Победы, 26 · без абонементов
          </p>
          <h1 className="font-heading mt-4 max-w-3xl text-5xl uppercase leading-[0.9] md:text-7xl">
            Слот к барберу,
            <span className="block">а не очередь у зеркала.</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/75 md:text-base">
            Прайс, фото работы, кто стрижёт. Клиент берёт окно с телефона —
            мастер видит запись, пока достригает текущего.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1fr_280px] md:px-12">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent">Прайс</p>
          <h2 className="font-heading mt-2 text-3xl uppercase">Что стрижём</h2>
          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {visible.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/barber/${item.id}`}
                  className="flex items-baseline gap-3 py-4 hover:text-accent"
                >
                  <span className="font-heading uppercase tracking-wide">
                    {item.title}
                  </span>
                  <span className="min-w-4 flex-1 border-b border-dotted border-white/20" />
                  <span className="text-xs text-foreground/45">{item.duration}</span>
                  <span className="tabular-nums">
                    {item.price.toLocaleString("ru-RU")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <aside className="h-fit border border-white/15 p-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent">Мастера</p>
          <p className="mt-3 font-heading text-xl uppercase">Игорь · Макс</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/60">
            Если опаздываете больше чем на 10 минут — слот сдвигается, не
            сгорает молча.
          </p>
        </aside>
      </section>

      <section
        id="catalog"
        className="grid scroll-mt-20 gap-px bg-white/10 md:grid-cols-3"
      >
        {visible.slice(0, 3).map((item) => (
          <Link key={item.id} href={`/barber/${item.id}`} className="group relative min-h-[52vh] bg-background">
            <DemoImage
              src={item.image}
              alt={item.title}
              className="absolute inset-0 size-full opacity-80 transition group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="relative flex min-h-[52vh] flex-col justify-end p-6">
              <p className="text-[11px] uppercase tracking-[0.25em] text-accent">
                {item.duration}
              </p>
              <h3 className="font-heading mt-2 text-2xl uppercase">{item.title}</h3>
              <p className="mt-2 text-sm text-white/70">{item.blurb}</p>
            </div>
          </Link>
        ))}
      </section>
    </BarberFrame>
  );
}
