"use client";

import { useEffect, useState } from "react";

import { MaminOrderForm } from "@/components/demo/mamin-order-form";
import { MAMIN_PLACES } from "@/lib/demo/mamin";

export function MaminCustomOrder({ cakeOptions }: { cakeOptions: string[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#order") {
        setOpen(true);
      }
    };

    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function openForm() {
    setOpen(true);
    window.history.replaceState(null, "", "#order");
  }

  return (
    <section className="grid gap-4 pb-16 lg:grid-cols-2">
      <div
        id="pickup"
        className="border-2 border-foreground bg-card px-5 py-6 md:px-6 md:py-8"
      >
        <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
          куда ехать
        </p>
        <h2 className="font-heading mt-2 text-3xl">Самовывоз и доставка</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {MAMIN_PLACES.map((place) => (
            <li key={place.title}>
              <p className="font-heading text-xl">{place.title}</p>
              <p className="text-sm text-foreground/75">{place.address}</p>
              <p className="text-xs text-foreground/50">{place.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-foreground/75">
          Доставка по Екатеринбургу до 21:00. Адрес с подъездом и этажом
          укажите в заявке.
        </p>
        {!open ? (
          <button
            type="button"
            onClick={openForm}
            className="mt-6 border-2 border-foreground bg-accent px-5 py-2.5 text-sm tracking-wide text-accent-foreground uppercase"
          >
            Индивидуальный заказ
          </button>
        ) : null}
      </div>

      <div
        id="order"
        className="scroll-mt-8 border-2 border-foreground bg-card px-5 py-6 md:px-6 md:py-8"
      >
        {open ? (
          <>
            <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
              заявка
            </p>
            <h2 className="font-heading mt-2 text-3xl">Индивидуальный заказ</h2>
            <p className="mt-2 max-w-xl text-sm text-foreground/70">
              Если в каталоге нет нужного торта: дата, начинка, картинка и
              надпись в одной заявке.
            </p>
            <div className="mt-6">
              <MaminOrderForm cakeOptions={cakeOptions} />
            </div>
          </>
        ) : (
          <div className="flex h-full min-h-48 flex-col justify-between">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-foreground/50">
                свой торт
              </p>
              <h2 className="font-heading mt-2 text-3xl">Нет нужного в меню?</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/70">
                Соберите заявку сами: начинка, картинка оформления и надпись.
                Перезвоним, чтобы подтвердить.
              </p>
            </div>
            <button
              type="button"
              onClick={openForm}
              className="mt-6 w-fit border-2 border-foreground px-5 py-2.5 text-sm tracking-wide uppercase hover:bg-foreground hover:text-background"
            >
              Открыть заявку
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
