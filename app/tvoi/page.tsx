import { VenchikCatalog } from "@/components/demo/venchik-catalog";
import { VenchikFrame } from "@/components/demo/venchik-frame";

export default function TvoiHomePage() {
  return (
    <VenchikFrame brand="tvoi">
      <div className="w-full px-4 pt-5 pb-8 md:px-12 md:pt-6">
        <section className="max-w-xl">
          <p className="text-[11px] tracking-[0.28em] uppercase text-foreground/40">
            домашняя кухня · Уктус
          </p>
          <h1 className="font-heading mt-2 text-3xl leading-[0.95] italic md:text-4xl">
            Выбрали торт, оставили дату
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-foreground/65">
            Начинка, вес и надпись в одной заявке. Самовывоз на Рощинской. Бенто
            за 4 часа без доплаты.
          </p>
        </section>

        <div className="mt-5">
          <VenchikCatalog brand="tvoi" />
        </div>
      </div>
    </VenchikFrame>
  );
}
