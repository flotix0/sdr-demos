import Link from "next/link";

import { DemoImage } from "@/components/demo/demo-shell";
import { FloristFrame } from "@/components/demo/florist-frame";
import { FloristLookbook } from "@/components/demo/florist-lookbook";

const OCCASIONS = [
  { href: "/florist/author", label: "Свидание" },
  { href: "/florist/roses", label: "День рождения" },
  { href: "/florist/tulips", label: "Извинение" },
  { href: "/florist/wedding", label: "Свадьба" },
  { href: "/florist/dried", label: "Без повода" },
];

export default function FloristDemoPage() {
  return (
    <FloristFrame>
      <section className="relative min-h-screen min-h-dvh">
        <DemoImage
          src="/demo/florist/hero.jpg"
          alt=""
          className="absolute inset-0 size-full"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,10,9,0.72)_0%,rgba(12,10,9,0.15)_52%,rgba(12,10,9,0.45)_100%)]" />
        <div className="relative flex min-h-screen min-h-dvh flex-col justify-end px-5 pb-16 pt-28 md:px-12 md:pb-20">
          <p className="text-[11px] tracking-[0.35em] uppercase text-accent">
            Уралмаш · срезали сегодня
          </p>
          <h1 className="font-heading mt-4 max-w-2xl text-5xl font-medium italic leading-[0.95] md:text-8xl">
            Не букет
            <span className="block not-italic">из витрины.</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-foreground/75 md:text-base">
            Карточка букета, состав, доставка или самовывоз. Заявка падает
            хозяйке, не в общий чат «перезвоним».
          </p>
          <a
            href="#catalog"
            className="mt-10 inline-flex w-fit items-center gap-3 text-[11px] tracking-[0.28em] uppercase text-accent"
          >
            Листать зал
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <nav className="flex gap-x-8 gap-y-3 overflow-x-auto border-y border-white/10 px-5 py-5 text-sm italic md:justify-center md:px-12">
        {OCCASIONS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 text-foreground/55 transition hover:text-accent"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <FloristLookbook />

      <section className="px-5 py-20 md:px-16 md:py-28">
        <p className="text-[11px] tracking-[0.35em] uppercase text-accent">
          Как заказ доходит
        </p>
        <div className="mt-8 grid gap-12 md:grid-cols-3">
          {[
            ["01", "Карточка", "Фото, состав, цена. Не «напишите что хотите» в пустоту."],
            ["02", "Заявка", "Повод, время, адрес. Сразу в кабинет, статус можно тыкнуть."],
            ["03", "90 минут", "Такси по Уралмашу или заберёте сами. Скрыли букет — с витрины пропал."],
          ].map(([n, title, text]) => (
            <div key={n}>
              <p className="text-[11px] tracking-[0.3em] text-foreground/40">{n}</p>
              <h3 className="font-heading mt-2 text-3xl italic">{title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/60">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </FloristFrame>
  );
}
