import { BuketCatalog } from "@/components/demo/buket-catalog";
import { BuketFrame } from "@/components/demo/buket-frame";

export default function BuketPage() {
  return (
    <BuketFrame>
      <div className="mx-auto w-full max-w-[92rem] px-4 pt-3 md:px-8 md:pt-6">
        <BuketCatalog />
      </div>
    </BuketFrame>
  );
}
