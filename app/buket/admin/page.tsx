import { BuketFrame } from "@/components/demo/buket-frame";
import { DemoLeadsAdmin } from "@/components/demo/demo-leads-admin";
import { listDemoLeads } from "@/lib/demo/leads-store";

export default function BuketAdminPage() {
  const leads = listDemoLeads("buket");

  return (
    <BuketFrame>
      <div className="mx-auto w-full max-w-[92rem] px-4 py-6 md:px-8 md:py-8">
        <DemoLeadsAdmin
          brand="buket"
          title="Заявки"
          kicker=""
          imageAlt="Фото букета"
          initialLeads={leads}
          emptyText="Оформите заявку с телефона, карточка появится здесь."
        />
      </div>
    </BuketFrame>
  );
}
