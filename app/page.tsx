import Link from "next/link";

import { DemoPanel, DemoShell } from "@/components/demo/demo-shell";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const DEMOS = [
  {
    href: "/bakery",
    title: "Пекарня / торты",
    text: "Для «Дела в тесте», Левиной, Ольги. Каталог → заявка → админка.",
  },
  {
    href: "/florist",
    title: "Цветы",
    text: "Для «Аленького цветочка» и декора. Букеты и WhatsApp.",
  },
  {
    href: "/service",
    title: "Запись в сервис",
    text: "Для Екбсервис66, Авто-блок, барбера. Услуги и слот.",
  },
];

export default function DemoHubPage() {
  return (
    <DemoShell brand="hub">
      <DemoPanel>
        <h1 className="font-heading text-3xl font-semibold md:text-4xl">
          Три прототипа для встречи
        </h1>
        <p className="mt-3 max-w-xl text-secondary/70">
          Откройте нужный сайт на телефоне клиента. Заявки живут в памяти
          этого сервера: на ноуте в «Админке» тот же заказ появится сразу.
        </p>
      </DemoPanel>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {DEMOS.map((demo) => (
          <Card key={demo.href}>
            <CardContent className="space-y-3 pt-6">
              <h2 className="font-heading text-xl font-semibold">{demo.title}</h2>
              <p className="text-sm text-secondary/70">{demo.text}</p>
              <Link
                href={demo.href}
                className={cn(
                  buttonVariants(),
                  "bg-accent text-white hover:bg-accent/90"
                )}
              >
                Открыть
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </DemoShell>
  );
}
