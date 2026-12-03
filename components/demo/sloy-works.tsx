import { DemoImage } from "@/components/demo/demo-shell";
import { SLOY_WORKS } from "@/lib/demo/sloy";

export function SloyWorks() {
  return (
    <section
      id="works"
      className="scroll-mt-24 px-4 py-10 md:px-12 md:py-12"
    >
      <p className="text-[11px] tracking-[0.35em] uppercase text-foreground/40">
        работы
      </p>
      <h2 className="font-heading mt-2 text-3xl font-semibold md:text-4xl">
        Диски, рама, ржавчина
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/60">
        Кадры цеха и деталей. Каждый заказ свой: считаем по фото, не по прайсу с
        картинки.
      </p>
      <div className="mt-8 grid grid-cols-3 gap-2 md:gap-3">
        {SLOY_WORKS.map((work) => (
          <article key={work.id} className="min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <DemoImage src={work.image} alt={work.title} />
            </div>
            <p className="mt-2 text-[11px] tracking-[0.18em] uppercase text-foreground/45">
              {work.title}
            </p>
            <p className="text-sm text-foreground/70">{work.caption}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
