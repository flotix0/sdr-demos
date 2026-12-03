import { PhotoBookForm } from "@/components/demo/photo-book-form";
import { PhotoFrame } from "@/components/demo/photo-frame";
import { DemoImage } from "@/components/demo/demo-shell";
import { PHOTO_FORMATS, PHOTO_HOURS } from "@/lib/demo/catalog";

export default async function PhotoBookPage({
  searchParams,
}: PageProps<"/photo/book">) {
  const query = await searchParams;
  const format =
    typeof query.format === "string" && PHOTO_FORMATS.includes(query.format)
      ? query.format
      : undefined;
  const hours =
    typeof query.hours === "string" && PHOTO_HOURS.includes(query.hours)
      ? query.hours
      : undefined;

  return (
    <PhotoFrame>
      <div className="mx-auto grid w-full gap-10 px-4 py-10 md:grid-cols-2 md:px-12 md:py-16">
        <div>
          <p className="text-[11px] tracking-[0.35em] uppercase text-foreground/40">
            заявка
          </p>
          <h1 className="font-heading mt-2 text-4xl italic md:text-6xl">
            Свободна ли дата
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/65">
            Напишите день и пакет. Это ещё не бронь: отвечу, свободен ли.
            Дата закрепляется после договора и предоплаты 30%.
          </p>
          <div className="relative mt-8 hidden aspect-[3/4] max-h-[28rem] overflow-hidden md:block">
            <DemoImage src="/demo/photo/hero.jpg" alt="" />
          </div>
        </div>
        <div className="border border-foreground/10 bg-card px-4 py-6 md:px-8 md:py-8">
          <PhotoBookForm defaultFormat={format} defaultHours={hours} />
        </div>
      </div>
    </PhotoFrame>
  );
}
