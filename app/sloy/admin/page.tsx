import { DemoLeadsAdmin } from "@/components/demo/demo-leads-admin";
import { SloyFrame } from "@/components/demo/sloy-frame";

export default function SloyAdminPage() {
  return (
    <SloyFrame padded>
      <DemoLeadsAdmin
        brand="sloy"
        title="Заявки в цех"
        emptyText="Оставьте заявку с телефона, карточка появится здесь."
        statusLabels={{
          new: "Новая",
          in_progress: "В работе",
          done: "Отдали",
        }}
      />
    </SloyFrame>
  );
}
