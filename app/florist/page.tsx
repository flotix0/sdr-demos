import Link from "next/link";

import { DemoPanel, DemoShell } from "@/components/demo/demo-shell";
import { buttonVariants } from "@/components/ui/button";
import { floristProducts } from "@/lib/demo/catalog";
import { cn } from "@/lib/utils";

export default function FloristDemoPage() {
  return (
    <DemoShell brand="florist">
      <DemoPanel>
        <h1 className="font-heading text-3xl font-semibold md:text-4xl">
          Букеты с доставкой по Уралмашу
        </h1>
        <p className="mt-3 max-w-lg text-secondary/70">
          Выберите фото, напишите повод — соберём сегодня. Заказ в WhatsApp,
          без регистрации.
        </p>
      </DemoPanel>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {floristProducts.map((item) => (
          <Link
            key={item.id}
            href={`/florist/${item.id}`}
            className="overflow-hidden rounded-3xl border border-white/80 bg-white shadow-sm"
          >
            <div className={cn("h-36", item.accent)} />
            <div className="space-y-1 p-4">
              <h2 className="font-heading text-lg font-semibold">{item.title}</h2>
              <p className="text-sm text-secondary/70">{item.blurb}</p>
              <p className="font-semibold">от {item.price.toLocaleString("ru-RU")} ₽</p>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-4 text-center">
        <Link href="/florist/admin" className={cn(buttonVariants({ variant: "outline" }))}>
          Открыть админку заявок
        </Link>
      </p>
    </DemoShell>
  );
}
