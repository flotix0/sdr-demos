import { DemoStudioAdmin } from "@/components/demo/demo-studio-admin";
import { PhotoFrame } from "@/components/demo/photo-frame";

export default function PhotoAdminPage() {
  return (
    <PhotoFrame padded>
      <DemoStudioAdmin
        brand="photo"
        leadsTitle="Заявки на съёмку"
        emptyText="Запросите дату с телефона, карточка появится здесь."
        catalogNoun="Серии"
        showDuration
        statusLabels={{
          new: "Новая",
          in_progress: "Дата ок",
          done: "Галерея",
        }}
      />
    </PhotoFrame>
  );
}
