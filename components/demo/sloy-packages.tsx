import Link from "next/link";

import { SLOY_PACKAGES } from "@/lib/demo/sloy";

export function SloyPackages() {
  return (
    <section
      id="packages"
      className="scroll-mt-24 border-t border-foreground/10 px-4 py-10 md:px-12 md:py-12"
    >
      <p className="text-[11px] tracking-[0.35em] uppercase text-foreground/40">
        пакеты
      </p>
      <h2 className="font-heading mt-2 text-3xl font-semibold md:text-4xl">
        Ориентир по сумме. Точная цифра после фото
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/60">
        Габарит, ржавчина и цвет меняют цену. Ниже порядок, чтобы понимать
        масштаб, не прайс на все случаи.
      </p>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {SLOY_PACKAGES.map((pack) => (
          <article
            key={pack.id}
            className="flex flex-col border border-foreground/10 bg-card px-5 py-6"
          >
            <p className="text-[11px] tracking-[0.28em] uppercase text-foreground/40">
              {pack.unit}
            </p>
            <h3 className="font-heading mt-2 text-2xl font-semibold">
              {pack.title}
            </h3>
            <p className="mt-4 text-lg">
              {`от ${pack.priceFrom.toLocaleString("ru-RU")} ₽${pack.per ?? ""}`}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-foreground/70">
              {pack.includes}
            </p>
            <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
              <dt className="text-foreground/45">Готовность</dt>
              <dd>{pack.ready}</dd>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-foreground/45">
              {`Не входит: ${pack.excludes.join(", ")}.`}
            </p>
            <Link
              href={`/sloy/order?job=${encodeURIComponent(pack.job)}`}
              className="mt-auto pt-6 text-sm underline underline-offset-4"
            >
              Оставить заявку
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
