import Link from "next/link";

import { PHOTO_PACKAGES } from "@/lib/demo/catalog";

export function PhotoPackages() {
  return (
    <section
      id="packages"
      className="scroll-mt-24 border-t border-foreground/10 px-4 py-10 md:px-12 md:py-12"
    >
      <div className="mx-auto w-full">
        <p className="text-[11px] tracking-[0.35em] uppercase text-foreground/40">
          пакеты
        </p>
        <h2 className="font-heading mt-2 text-3xl italic md:text-4xl">
          Часы, сколько фото, что не входит
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/60">
          Цена за пакет, не «от». Лишний час, второй фотограф и книга считаются
          отдельно, если напишете в заявке.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {PHOTO_PACKAGES.map((pack) => (
            <article
              key={pack.id}
              className="flex flex-col border border-foreground/10 bg-card px-5 py-6"
            >
              <p className="text-[11px] tracking-[0.28em] uppercase text-foreground/40">
                {pack.hours}
              </p>
              <h3 className="font-heading mt-2 text-3xl italic">{pack.title}</h3>
              <p className="mt-4 text-lg">
                {pack.price.toLocaleString("ru-RU")} ₽
              </p>
              <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
                <dt className="text-foreground/45">Фото</dt>
                <dd>от {pack.photosFrom}</dd>
                <dt className="text-foreground/45">Обработка</dt>
                <dd>{pack.retouch}</dd>
                <dt className="text-foreground/45">Превью</dt>
                <dd>{pack.preview}</dd>
                <dt className="text-foreground/45">Готовность</dt>
                <dd>{pack.ready}</dd>
                <dt className="text-foreground/45">Как отдам</dt>
                <dd>{pack.delivery}</dd>
                <dt className="text-foreground/45">Лишний час</dt>
                <dd>+{pack.extraHour.toLocaleString("ru-RU")} ₽</dd>
              </dl>
              {pack.bonus ? (
                <p className="mt-4 text-sm text-foreground/70">{pack.bonus}</p>
              ) : null}
              <p className="mt-4 text-xs leading-relaxed text-foreground/45">
                {`Не входит: ${pack.excludes.join(", ")}.`}
              </p>
              <Link
                href={`/photo/book?format=${encodeURIComponent(pack.format)}&hours=${encodeURIComponent(pack.hours)}`}
                className="mt-auto pt-6 text-sm underline underline-offset-4"
              >
                Спросить дату
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
