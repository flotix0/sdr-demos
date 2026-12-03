import Link from "next/link";

import { DemoImage } from "@/components/demo/demo-shell";
import { SLOY_FAQ, SLOY_STEPS } from "@/lib/demo/sloy";

export function SloyAbout() {
  return (
    <>
      <section
        id="process"
        className="scroll-mt-24 border-t border-foreground/10 px-4 py-10 md:px-12 md:py-12"
      >
        <p className="text-[11px] tracking-[0.35em] uppercase text-foreground/40">
          как идёт заказ
        </p>
        <h2 className="font-heading mt-2 max-w-xl text-3xl font-semibold md:text-4xl">
          Не напылили и за час. Камера, порошок, печь.
        </h2>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {SLOY_STEPS.map((step) => (
            <article key={step.n} className="border border-foreground/10 bg-card">
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <DemoImage src={step.image} alt={step.title} />
              </div>
              <div className="px-4 py-5">
                <p className="text-[11px] tracking-[0.22em] text-foreground/40">
                  {step.n}
                </p>
                <h3 className="font-heading mt-2 text-xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                  {step.text}
                </p>
              </div>
            </article>
          ))}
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
            <h2 className="font-heading mt-2 text-3xl font-semibold md:text-4xl">
              То, что обычно пишут в личку
            </h2>
          </div>
          <Link
            href="/sloy/order"
            className="w-fit border border-foreground bg-accent px-5 py-2.5 text-[11px] tracking-[0.22em] text-accent-foreground uppercase"
          >
            Оставить заявку
          </Link>
        </div>
        <div className="mt-12 grid gap-px bg-foreground/10 md:grid-cols-2">
          {SLOY_FAQ.map(([q, a], index) => (
            <article
              key={q}
              className="bg-background px-5 py-8 md:px-8 md:py-10"
            >
              <p className="text-[11px] tracking-[0.28em] uppercase text-foreground/35">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-heading mt-3 text-2xl font-semibold leading-tight md:text-3xl">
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
