import Link from "next/link";

import { VenchikFrame } from "@/components/demo/venchik-frame";
import { VenchikOrderForm } from "@/components/demo/venchik-order-form";
import { listVisibleCatalog } from "@/lib/demo/catalog-store";

export default function TvoiOrderPage() {
  return (
    <VenchikFrame brand="tvoi">
      <div className="grid w-full gap-6 px-4 py-10 md:px-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="rounded-3xl bg-card px-5 py-8 ring-1 ring-foreground/10 md:px-8">
          <Link
            href="/tvoi#menu"
            className="text-sm text-foreground/50 underline underline-offset-4"
          >
            к меню
          </Link>
          <p className="mt-6 text-[10px] tracking-[0.35em] uppercase text-foreground/40">
            заявка
          </p>
          <h1 className="font-heading mt-2 text-4xl italic md:text-5xl">
            Свой торт
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/65">
            Дата, начинка, картинка оформления и надпись в одной заявке.
            Перезвоним, чтобы подтвердить.
          </p>
          <div className="mt-8">
            <VenchikOrderForm
              brand="tvoi"
              cakeOptions={listVisibleCatalog("tvoi").map((item) => item.title)}
            />
          </div>
        </article>
        <aside className="h-fit rounded-3xl bg-card px-5 py-6 ring-1 ring-foreground/10 lg:sticky lg:top-24">
          <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/40">
            как забрать
          </p>
          <h2 className="font-heading mt-2 text-2xl italic">Самовывоз, Уктус</h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/65">
            ул. Рощинская. Бенто за 4 часа без доплаты. Или доставка по городу.
          </p>
        </aside>
      </div>
    </VenchikFrame>
  );
}
