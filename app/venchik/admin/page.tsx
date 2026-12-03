import { DemoStudioAdmin } from "@/components/demo/demo-studio-admin";
import { VenchikFrame } from "@/components/demo/venchik-frame";

export default function VenchikAdminPage() {
  return (
    <VenchikFrame>
      <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-8 md:py-8">
        <DemoStudioAdmin
          brand="venchik"
          leadsTitle="Заявки"
          emptyText="Оформите заявку с телефона, карточка появится здесь."
          catalogNoun="Позиции"
        />
      </div>
    </VenchikFrame>
  );
}
