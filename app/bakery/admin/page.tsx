import { BakeryFrame } from "@/components/demo/bakery-frame";
import { DemoLeadsAdmin } from "@/components/demo/demo-leads-admin";

export default function BakeryAdminPage() {
  return (
    <BakeryFrame padded>
      <DemoLeadsAdmin
        brand="bakery"
        title="Заявки на торты"
        emptyText="Оформите заказ с телефона — записка появится здесь за пару секунд."
      />
    </BakeryFrame>
  );
}
