import { MaminCatalog } from "@/components/demo/mamin-catalog";
import { MaminCustomOrder } from "@/components/demo/mamin-custom-order";
import { MaminFrame } from "@/components/demo/mamin-frame";
import { maminProducts } from "@/lib/demo/catalog";

export default function MaminDraftPage() {
  return (
    <MaminFrame>
      <section className="mx-auto w-full max-w-[92rem] px-4 py-10 md:px-8 md:py-14">
        <div className="flex flex-col items-center border-2 border-foreground bg-card px-6 py-10 text-center shadow-[6px_6px_0_0_rgba(42,24,16,0.2)] xl:flex-row xl:items-center xl:justify-between xl:gap-12 xl:px-12 xl:py-12 xl:text-left">
          <img
            src="/demo/mamin/logo.jpg"
            alt="Мамин торт"
            className="size-36 rounded-full border border-foreground/10 bg-white object-cover md:size-44 xl:size-52"
          />
          <div className="xl:max-w-2xl">
            <p className="mt-6 text-[11px] tracking-[0.28em] uppercase xl:mt-0">
              Горный Щит · Солнечный · мама печёт больше 20 лет
            </p>
            <h1 className="font-heading mt-3 text-4xl leading-[0.95] md:text-6xl">
              Мамин торт
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-foreground/75 xl:text-base">
              Торты на заказ: день рождения, свадьба, корпоратив. Заказ за 3-5
              дней. От 1700 до 2500 ₽ за кг.
            </p>
            <a
              href="/mamin#menu"
              className="mt-6 inline-block border-2 border-foreground bg-accent px-5 py-2.5 text-sm tracking-wide text-accent-foreground uppercase"
            >
              Смотреть торты
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[92rem] px-4 md:px-8">
        <MaminCatalog products={maminProducts} />
        <MaminCustomOrder
          cakeOptions={maminProducts.map((item) => item.title)}
        />
      </div>
    </MaminFrame>
  );
}
