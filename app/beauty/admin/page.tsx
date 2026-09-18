import { BeautyFrame } from "@/components/demo/beauty-frame";
import { DemoStudioAdmin } from "@/components/demo/demo-studio-admin";

export default function BeautyAdminPage() {
  return (
    <BeautyFrame padded>
      <DemoStudioAdmin
        brand="beauty"
        leadsTitle="Запись в студию"
        emptyText="Запишитесь с телефона в услугу — слот появится здесь. Можно подтвердить или закрыть."
        catalogNoun="Услуги"
        showDuration
        statusLabels={{
          new: "Новая",
          in_progress: "Подтвердили",
          done: "Готово",
        }}
      />
    </BeautyFrame>
  );
}
