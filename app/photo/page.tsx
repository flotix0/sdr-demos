import Link from "next/link";

import { PhotoAbout } from "@/components/demo/photo-about";
import { PhotoFrame } from "@/components/demo/photo-frame";
import { PhotoPackages } from "@/components/demo/photo-packages";
import { PhotoPortfolio } from "@/components/demo/photo-portfolio";
import { DemoImage } from "@/components/demo/demo-shell";
import { findCatalogItem } from "@/lib/demo/catalog-store";

export default function PhotoHomePage() {
  const wedding = findCatalogItem("photo", "wedding-veil");
  const chapters = wedding?.chapters ?? [];

  return (
    <PhotoFrame>
      <section className="relative min-h-[22rem] md:min-h-[28rem]">
        <DemoImage
          src="/demo/photo/couple-2.jpg"
          alt="Свадебная съёмка"
          className="absolute inset-0 size-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20" />
        <div className="relative flex min-h-[22rem] flex-col justify-end px-4 pb-8 text-white md:min-h-[28rem] md:px-12 md:pb-10">
          <p className="text-[11px] tracking-[0.35em] uppercase text-white/70">
            Екатеринбург · свадьба, семья, love story
          </p>
          <h1 className="font-heading mt-3 max-w-3xl text-4xl italic leading-[0.95] md:text-6xl">
            Сначала дата,
            <span className="block not-italic">потом съёмка.</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/75 md:text-base">
            Невеста кидает ссылку подружкам. Свободна ли суббота, сколько часов
            и фото, что не входит. Заявка вам, не десять сообщений в ВК.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/photo/book"
              className="border border-white bg-white px-5 py-2.5 text-[11px] tracking-[0.22em] text-black uppercase"
            >
              Спросить дату
            </Link>
            <a
              href="#day"
              className="border border-white/50 px-5 py-2.5 text-[11px] tracking-[0.22em] uppercase"
            >
              Полный день
            </a>
          </div>
        </div>
      </section>

      {wedding && chapters.length > 0 ? (
        <section
          id="day"
          className="scroll-mt-24 px-4 py-10 md:px-12 md:py-12"
        >
          <div className="mx-auto w-full">
            <p className="text-[11px] tracking-[0.35em] uppercase text-foreground/40">
              одна серия
            </p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-heading text-3xl italic md:text-4xl">
                {`${wedding.title}, весь день`}
              </h2>
              <Link
                href={`/photo/${wedding.id}`}
                className="text-sm underline underline-offset-4"
              >
                открыть серию
              </Link>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/60">
              Сборы, ЗАГС, прогулка, гости. Так смотрят портфолио, не по одной
              обложке.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
              {chapters.slice(0, 4).map((chapter) => (
                <Link
                  key={chapter.label}
                  href={`/photo/${wedding.id}`}
                  className="group"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                    <DemoImage src={chapter.image} alt={chapter.label} />
                  </div>
                  <p className="mt-2 text-[11px] tracking-[0.18em] uppercase text-foreground/45">
                    {chapter.label}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <PhotoPortfolio />
      <PhotoPackages />
      <PhotoAbout />
    </PhotoFrame>
  );
}
