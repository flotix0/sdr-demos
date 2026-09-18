import { DemoStudioAdmin } from "@/components/demo/demo-studio-admin";
import { FloristFrame } from "@/components/demo/florist-frame";

export default function FloristAdminPage() {
  return (
    <FloristFrame padded>
      <DemoStudioAdmin
        brand="florist"
        leadsTitle="Заявки на букеты"
        emptyText="Оформите заказ в зале с телефона — карточка появится здесь. Потом можно собрать или отдать."
        catalogNoun="Букеты"
        statusLabels={{
          new: "Новая",
          in_progress: "Собираем",
          done: "Отдали",
        }}
      />
    </FloristFrame>
  );
}
