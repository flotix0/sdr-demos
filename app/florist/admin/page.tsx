import { DemoLeadsAdmin } from "@/components/demo/demo-leads-admin";
import { DemoPanel, DemoShell } from "@/components/demo/demo-shell";

export default function FloristAdminPage() {
  return (
    <DemoShell brand="florist">
      <DemoPanel>
        <DemoLeadsAdmin
          brand="florist"
          title="Заявки на букеты"
          emptyText="Пока пусто. Оформите заказ на витрине — заявка появится здесь."
        />
      </DemoPanel>
    </DemoShell>
  );
}
