import { DemoLeadsAdmin } from "@/components/demo/demo-leads-admin";
import { DemoPanel, DemoShell } from "@/components/demo/demo-shell";

export default function BakeryAdminPage() {
  return (
    <DemoShell brand="bakery">
      <DemoPanel>
        <DemoLeadsAdmin
          brand="bakery"
          title="Заявки на торты"
          emptyText="Пока пусто. Оформите заказ на витрине — заявка появится здесь."
        />
      </DemoPanel>
    </DemoShell>
  );
}
