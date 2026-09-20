import {
  type DemoLead,
  type DemoLeadStatus,
} from "@/lib/demo/leads";

/** Память процесса: на ноуте телефон клиента и админка видят одни заявки. */
const byBrand = new Map<string, DemoLead[]>();

const MAMIN_SEED_LEADS: DemoLead[] = [
  {
    id: "mamin-seed-marina",
    createdAt: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
    name: "Марина",
    phone: "+7 922 145-18-03",
    summary:
      "Детский торт. дата 2026-10-04. вес 2 кг. начинка Шоколад. надпись: С днём рождения, Тимур. есть картинка оформления. Самовывоз, Горный Щит. бронь даты 1000 ₽",
    image: "/demo/mamin/cake-1.jpg",
    status: "new",
  },
  {
    id: "mamin-seed-dmitry",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    name: "Дмитрий",
    phone: "+7 912 880-44-21",
    summary:
      "Свадебный торт. дата 2026-10-18. вес 2,5 кг. начинка Фисташка. надпись: Анна и Дмитрий. без картинки. Доставка. адрес: Екатеринбург, ул. Белинского, 12, подъезд 2, этаж 5. бронь даты 1000 ₽",
    status: "in_progress",
  },
];

export function listDemoLeads(brand: string): DemoLead[] {
  if (brand === "mamin") {
    const current = byBrand.get(brand);
    if (!current || current.length === 0) {
      byBrand.set(
        brand,
        MAMIN_SEED_LEADS.map((lead) => ({ ...lead }))
      );
    }
  }
  return byBrand.get(brand) ?? [];
}

export function createDemoLead(
  brand: string,
  lead: Omit<DemoLead, "id" | "createdAt" | "status">
): DemoLead {
  const next: DemoLead = {
    ...lead,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  byBrand.set(brand, [next, ...(byBrand.get(brand) ?? [])]);
  return next;
}

export function patchDemoLeadStatus(
  brand: string,
  id: string,
  status: DemoLeadStatus
): DemoLead | null {
  const list = byBrand.get(brand) ?? [];
  let updated: DemoLead | null = null;
  const next = list.map((lead) => {
    if (lead.id !== id) {
      return lead;
    }
    updated = { ...lead, status };
    return updated;
  });
  byBrand.set(brand, next);
  return updated;
}
