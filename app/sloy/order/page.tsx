import { SloyFrame } from "@/components/demo/sloy-frame";
import { SloyOrderForm } from "@/components/demo/sloy-order-form";
import { DemoImage } from "@/components/demo/demo-shell";
import { SLOY_JOBS } from "@/lib/demo/sloy";

export default async function SloyOrderPage({
  searchParams,
}: PageProps<"/sloy/order">) {
  const query = await searchParams;
  const job =
    typeof query.job === "string" &&
    SLOY_JOBS.includes(query.job as (typeof SLOY_JOBS)[number])
      ? query.job
      : undefined;

  return (
    <SloyFrame showFooter={false}>
      <div className="grid flex-1 lg:grid-cols-2 lg:items-stretch">
        <div className="relative hidden min-h-[calc(100dvh-5rem)] lg:block">
          <div className="sticky top-20 h-[calc(100dvh-5rem)] overflow-hidden">
            <DemoImage
              src="/demo/sloy/blast.jpg"
              alt="Пескоструй в цехе"
              className="absolute inset-0 size-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 p-10 text-white">
              <p className="text-[11px] tracking-[0.35em] uppercase text-white/60">
                заявка
              </p>
              <h1 className="font-heading mt-2 text-5xl font-semibold leading-[0.95]">
                Фото, цвет, дата
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
                Это ещё не бронь печи. Ответим, влезает ли срок и сколько
                выйдет. Точную сумму скажем по детали, не по прайсу с сайта.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-1 flex-col px-4 py-8 md:px-10 md:py-10">
          <div className="lg:hidden">
            <p className="text-[11px] tracking-[0.35em] uppercase text-foreground/40">
              заявка
            </p>
            <h1 className="font-heading mt-2 text-4xl font-semibold">
              Фото, цвет, дата
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/65">
              Это ещё не бронь печи. Ответим, влезает ли срок и сколько выйдет.
            </p>
          </div>
          <div className="mt-8 lg:mt-0">
            <SloyOrderForm defaultJob={job} />
          </div>
        </div>
      </div>
    </SloyFrame>
  );
}
