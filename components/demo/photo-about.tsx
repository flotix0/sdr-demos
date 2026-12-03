import Link from "next/link";

import { DemoImage } from "@/components/demo/demo-shell";

const NOTES = [
  {
    n: "01",
    title: "Свадьба",
    text: "Репортаж и спокойные кадры: сборы, ЗАГС, гости, то, что между постановкой. Не гоняю пару по позам весь день.",
  },
  {
    n: "02",
    title: "До встречи",
    text: "Созвонимся или увидимся: маршрут, свет, сколько часов реально нужно. На площадку приезжаю чуть раньше.",
  },
  {
    n: "03",
    title: "Love story и семья",
    text: "Улица или двор, без студии в базовой цене. Если ребёнок устал, заканчиваем раньше, сумма та же.",
  },
];

const FAQ = [
  [
    "Исходники отдаёте?",
    "Нет. Цвет и отбор мои. Ссылка на галерею, лежит год. Можно скачать для печати и для телефона.",
  ],
  [
    "Как бронируется дата?",
    "Сначала пишете день в заявке, я отвечаю, свободен ли. Бронь после договора и предоплаты 30%. Остаток в день съёмки.",
  ],
  [
    "Что если день затянется?",
    "Лишний час в пакете указан заранее, в моменте не торгуемся. Напишите в заявке, если подозреваете банкет до ночи.",
  ],
  [
    "Нужен второй фотограф?",
    "Не входит в пакет. Если гости и две локации сразу, отметьте доплату в заявке, позову человека, с кем уже снимал.",
  ],
  [
    "Выезд за город?",
    "Екатеринбург в цене. Область и другой город напишите в заявке, посчитаю дорогу отдельно.",
  ],
  [
    "Дождь, болезнь, перенос?",
    "Дождь не отменяем, меняем маршрут. Если я заболею, дату перенесём или позову второго, кого вы уже видели в сериях. Перенос предоплаты: за 2 месяца сохраняется.",
  ],
];

export function PhotoAbout() {
  return (
    <>
      <section
        id="about"
        className="scroll-mt-24 border-t border-foreground/10"
      >
        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative min-h-[18rem] lg:min-h-[28rem]">
            <DemoImage
              src="/demo/photo/walk.jpg"
              alt="Прогулка"
              className="absolute inset-0 size-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20" />
          </div>
          <div className="flex flex-col justify-center bg-foreground px-4 py-10 text-background md:px-12 md:py-14">
            <p className="text-[11px] tracking-[0.35em] uppercase text-background/45">
              о съёмке · Екатеринбург
            </p>
              <h2 className="font-heading mt-4 max-w-md text-3xl italic leading-[0.95] md:text-4xl">
              Не гоняю пару по позам весь день
            </h2>
            <ol className="mt-10 space-y-8">
              {NOTES.map((note) => (
                <li key={note.n} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4">
                  <span className="text-[11px] tracking-[0.22em] text-background/40">
                    {note.n}
                  </span>
                  <div>
                    <p className="font-heading text-xl italic">{note.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-background/70">
                      {note.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-24 bg-muted/60 px-4 py-10 md:px-12 md:py-12"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] tracking-[0.35em] uppercase text-foreground/40">
              вопросы
            </p>
            <h2 className="font-heading mt-2 text-3xl italic md:text-4xl">
              То, что обычно пишут в личку
            </h2>
          </div>
          <Link
            href="/photo/book"
            className="w-fit border border-foreground bg-foreground px-5 py-2.5 text-[11px] tracking-[0.22em] text-background uppercase"
          >
            Спросить дату
          </Link>
        </div>
        <div className="mt-12 grid gap-px bg-foreground/10 md:grid-cols-2">
          {FAQ.map(([q, a], index) => (
            <article
              key={q}
              className="bg-background px-5 py-8 md:px-8 md:py-10"
            >
              <p className="text-[11px] tracking-[0.28em] uppercase text-foreground/35">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-heading mt-3 text-2xl italic leading-tight md:text-3xl">
                {q}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/60">
                {a}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
