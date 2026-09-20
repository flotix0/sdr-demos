import { DemoStudioAdmin } from "@/components/demo/demo-studio-admin";
import { MaminFrame } from "@/components/demo/mamin-frame";

export default function MaminAdminPage() {
  return (
    <MaminFrame padded>
      <DemoStudioAdmin
        brand="mamin"
        leadsTitle="Заявки"
        emptyText="Оформите заявку с телефона, карточка появится здесь."
        catalogNoun="Позиции"
      />
    </MaminFrame>
  );
}
