import { DemoStudioAdmin } from "@/components/demo/demo-studio-admin";
import { MaminFrame } from "@/components/demo/mamin-frame";

export default function MaminAdminPage() {
  return (
    <MaminFrame>
      <div className="mx-auto w-full max-w-[92rem] px-4 py-6 md:px-8 md:py-8">
        <DemoStudioAdmin
          brand="mamin"
          leadsTitle="Заявки"
          emptyText="Оформите заявку с телефона, карточка появится здесь."
          catalogNoun="Позиции"
        />
      </div>
    </MaminFrame>
  );
}
