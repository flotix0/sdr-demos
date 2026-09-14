import { DemoLeadsAdmin } from "@/components/demo/demo-leads-admin";
import { DemoPanel, DemoShell } from "@/components/demo/demo-shell";

export default function ServiceAdminPage() {
  return (
    <DemoShell brand="service">
      <DemoPanel>
        <DemoLeadsAdmin
          brand="service"
          title="Записи в сервис"
          emptyText="Пока пусто. Запишитесь на витрине — заявка появится здесь."
        />
      </DemoPanel>
    </DemoShell>
  );
}
