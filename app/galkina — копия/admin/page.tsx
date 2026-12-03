import { DemoStudioAdmin } from "@/components/demo/demo-studio-admin";
import { GalkinaFrame } from "@/components/demo/galkina-frame";

export default function GalkinaAdminPage() {
  return (
    <GalkinaFrame>
      <div className="mx-auto w-full max-w-[92rem] px-4 py-6 md:px-8 md:py-8">
        <DemoStudioAdmin
          brand="galkina"
          leadsTitle="Заявки"
          emptyText="Оформите заявку с телефона, карточка появится здесь."
          catalogNoun="Позиции"
        />
      </div>
    </GalkinaFrame>
  );
}
