import Link from "next/link";

import { DemoImage, DemoShell } from "@/components/demo/demo-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DEMOS = [
  {
    href: "/florist",
    title: "Алый сезон",
    kind: "Цветы",
    text: "Lookbook букетов, карточка с составом, заявка и кабинет: собрали / отдали.",
    image: "/demo/florist/hero.jpg",
  },
  {
    href: "/beauty",
    title: "Пудра",
    kind: "Салон",
    text: "Услуги с длительностью, слот к мастеру, журнал записи в кабинете.",
    image: "/demo/beauty/hero.jpg",
  },
  {
    href: "/barber",
    title: "Стриж",
    kind: "Барбершоп",
    text: "Прайс, карточка стрижки, окно в кресло. Мастер видит запись сразу.",
    image: "/demo/barber/hero.jpg",
  },
  {
    href: "/bakery",
    title: "Тёплое тесто",
    kind: "Пекарня",
    text: "Меню, записка с весом и датой, кабинет повара.",
    image: "/demo/bakery/hero.jpg",
  },
  {
    href: "/service",
    title: "Бокс 66",
    kind: "Автосервис",
    text: "Слоты записи, работы с фото, заявки мастеру сразу.",
    image: "/demo/service/hero.jpg",
  },
];

export default function DemoHubPage() {
  return (
    <DemoShell brand="hub">
      <section className="max-w-3xl pb-4">
        <p className="text-sm tracking-wide text-accent">Пять живых прототипов</p>
        <h1 className="font-heading mt-3 text-4xl font-semibold leading-tight md:text-6xl">
          Сайт, который принимает заказ, а не визитку в интернете
        </h1>
        <p className="mt-4 max-w-xl text-lg text-foreground/70">
          С завтрашнего обхода: цветы, салон, барбершоп. Откройте на телефоне.
          Заявка появится в кабинете на ноуте.
        </p>
      </section>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {DEMOS.map((demo) => (
          <Link
            key={demo.href}
            href={demo.href}
            className="group overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="relative h-52">
              <DemoImage src={demo.image} alt={demo.title} />
              <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white">
                {demo.kind}
              </span>
            </div>
            <div className="space-y-3 p-5">
              <h2 className="font-heading text-2xl font-semibold">{demo.title}</h2>
              <p className="text-sm leading-relaxed text-foreground/65">
                {demo.text}
              </p>
              <span
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-10 rounded-full bg-accent px-4 text-accent-foreground group-hover:bg-accent/90"
                )}
              >
                Открыть сайт
              </span>
            </div>
          </Link>
        ))}
      </div>
    </DemoShell>
  );
}
