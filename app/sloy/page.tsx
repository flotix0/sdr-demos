import Link from "next/link";

import { SloyAbout } from "@/components/demo/sloy-about";
import { SloyFrame } from "@/components/demo/sloy-frame";
import { SloyPackages } from "@/components/demo/sloy-packages";
import { SloyWorks } from "@/components/demo/sloy-works";
import { DemoImage } from "@/components/demo/demo-shell";

export default function SloyHomePage() {
  return (
    <SloyFrame>
      <section className="relative min-h-[22rem] md:min-h-[28rem]">
        <DemoImage
          src="/demo/sloy/hero.jpg"
          alt="Камера порошковой окраски"
          className="absolute inset-0 size-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
        <div className="relative flex min-h-[22rem] flex-col justify-end px-4 pb-8 text-white md:min-h-[28rem] md:px-12 md:pb-10">
          <p className="text-[11px] tracking-[0.35em] uppercase text-white/70">
            Екатеринбург · Химмаш · цех
          </p>
          <h1 className="font-heading mt-3 max-w-3xl text-3xl font-semibold leading-[1.05] md:text-6xl md:leading-[0.95]">
            Пескоструй
            <span className="block">и порошок.</span>
            <span className="block">Заявка по фото.</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/75 md:text-base">
            Цвет, дата, как отдаёте. Мастер видит заявку сразу, не десять
            сообщений «а диски можно?».
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/sloy/order"
              className="border border-white bg-accent px-5 py-2.5 text-[11px] tracking-[0.22em] text-accent-foreground uppercase"
            >
              Оставить заявку
            </Link>
            <a
              href="#works"
              className="border border-white/50 px-5 py-2.5 text-[11px] tracking-[0.22em] uppercase"
            >
              Работы
            </a>
          </div>
        </div>
      </section>

      <SloyWorks />
      <SloyPackages />
      <SloyAbout />
    </SloyFrame>
  );
}
