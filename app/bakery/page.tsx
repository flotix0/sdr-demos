import Link from "next/link";

import { DemoImage } from "@/components/demo/demo-shell";
import { BakeryFrame } from "@/components/demo/bakery-frame";
import { bakeryProducts } from "@/lib/demo/catalog";

const NOTES = [
  {
    name: "Марина",
    text: "На день рождения дочери все спрашивали, где заказывали. Без мастики — и слава богу.",
    rotate: "-rotate-1",
  },
  {
    name: "Артём",
    text: "В офис привезли тёплым. Заявка с сайта, без трёх кругов в WhatsApp.",
    rotate: "rotate-1",
  },
  {
    name: "Оля",
    text: "Чизкейк плотный, не сладкий до боли. Возьму на юбилей мамы.",
    rotate: "-rotate-2",
  },
];

export default function BakeryDemoPage() {
  return (
    <BakeryFrame>
      <section className="relative">
        <div className="relative h-[36vh] min-h-56 overflow-hidden md:h-[44vh]">
          <DemoImage src="/demo/bakery/hero.jpg" alt="Витрина пекарни" />
        </div>
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
          <div className="border-2 border-foreground bg-card px-5 py-6 shadow-[6px_6px_0_0_rgba(42,24,16,0.2)] md:max-w-xl md:px-8 md:py-8">
            <p className="text-[11px] tracking-[0.28em] uppercase">
              открыто · ещё берём на субботу
            </p>
            <h1 className="font-heading mt-2 text-4xl leading-[0.95] md:text-6xl">
              Меню на стойке,
              <span className="block">не витрина в интернете.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/75">
              Вес, надпись и дату — как в записке пекарю. Заберёте на
              Машиностроителей или привезём по району.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-6xl border-y border-foreground/20 px-4 py-3 text-[11px] tracking-[0.2em] uppercase text-foreground/60 md:px-6">
        сегодня в печи — {bakeryProducts.map((item) => item.title).join(" · ")}
      </div>

      <section
        id="menu"
        className="mx-auto grid max-w-6xl scroll-mt-8 gap-8 px-4 py-12 md:grid-cols-[minmax(260px,340px)_1fr] md:px-6 md:py-16"
      >
        <aside className="h-fit bg-[#2a1810] px-5 py-6 text-[#f3e6c8] md:sticky md:top-6 md:px-6 md:py-8">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#f3e6c8]/60">
            доска
          </p>
          <h2 className="font-heading mt-2 text-3xl text-[#f3e6c8]">Сегодня</h2>
          <ul className="mt-6 space-y-3">
            {bakeryProducts.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/bakery/${item.id}`}
                  className="flex items-baseline gap-2 text-sm hover:text-white"
                >
                  <span className="font-heading text-lg leading-none">
                    {item.title}
                  </span>
                  <span className="min-w-4 flex-1 border-b border-dotted border-[#f3e6c8]/35" />
                  <span className="tabular-nums">
                    {item.price.toLocaleString("ru-RU")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[11px] leading-relaxed text-[#f3e6c8]/55">
            Цены от. Вес и надпись — в заявке. Самовывоз после 12:00.
          </p>
        </aside>

        <div className="columns-1 gap-4 sm:columns-2">
          {bakeryProducts.map((item, index) => (
            <Link
              key={item.id}
              href={`/bakery/${item.id}`}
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

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
        <p className="text-[11px] tracking-[0.28em] uppercase">записки с холодильника</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {NOTES.map((note) => (
            <blockquote
              key={note.name}
              className={`border border-foreground/20 bg-[#fff8ea] px-5 py-5 shadow-sm ${note.rotate}`}
            >
              <p className="text-sm leading-relaxed">«{note.text}»</p>
              <footer className="mt-3 font-heading text-lg">{note.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </BakeryFrame>
  );
}
