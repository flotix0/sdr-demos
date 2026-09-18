import { BarberFrame } from "@/components/demo/barber-frame";
import { DemoStudioAdmin } from "@/components/demo/demo-studio-admin";

export default function BarberAdminPage() {
  return (
    <BarberFrame padded>
      <DemoStudioAdmin
        brand="barber"
        leadsTitle="Запись в кресло"
        emptyText="Займите слот с телефона — карточка появится здесь. Можно подтвердить или закрыть визит."
        catalogNoun="Услуги"
        showDuration
        statusLabels={{
          new: "Новая",
          in_progress: "Ждём",
          done: "Стрижка была",
        }}
      />
    </BarberFrame>
  );
}
