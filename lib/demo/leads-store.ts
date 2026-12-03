import {
  type DemoLead,
  type DemoLeadStatus,
} from "@/lib/demo/leads";
import { ORDER_BRAND_IDS, orderSeedLeads } from "@/lib/demo/order-brands";

/** Память процесса: на ноуте телефон клиента и админка видят одни заявки. */
const byBrand = new Map<string, DemoLead[]>();

const GALKINA_SEED_LEADS: DemoLead[] = [
  {
    id: "galkina-seed-olya",
    createdAt: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
    name: "Оля",
    phone: "+7 900 111-40-01",
    summary:
      "Бенто с шуткой. дата 2026-10-15. вес Бенто. начинка Шоколад. надпись: С днём, кот. декор Рисунок или печать +300 ₽. есть картинка оформления. Самовывоз",
    image: "/demo/galkina/cake-2.jpg",
    status: "new",
  },
  {
    id: "galkina-seed-ivan",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    name: "Иван",
    phone: "+7 900 111-40-02",
    summary:
      "Торт на день рождения. дата 2026-10-21. вес 1,5 кг. начинка Фисташка. надпись: С днём рождения. декор Белый торт. без картинки. Доставка. адрес: в пределах города",
    status: "in_progress",
  },
];

const VENCHIK_SEED_LEADS: DemoLead[] = [
  {
    id: "venchik-seed-marina",
    createdAt: new Date(Date.now() - 1000 * 60 * 32).toISOString(),
    name: "Марина",
    phone: "+7 922 145-18-03",
    summary:
      "Детский. дата 2026-10-04. вес 2 кг. начинка Шоколад. надпись: С днём рождения, Тимур. есть картинка оформления. Самовывоз",
    image: "/demo/venchik/kids.jpg",
    status: "new",
  },
  {
    id: "venchik-seed-dmitry",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    name: "Дмитрий",
    phone: "+7 912 880-44-21",
    summary:
      "Свадебный. дата 2026-10-18. вес 2,5 кг. начинка Фисташка. надпись: Анна и Дмитрий. без картинки. Доставка. адрес: ул. Белинского, д. 12",
    status: "in_progress",
  },
];

const TVOI_SEED_LEADS: DemoLead[] = [
  {
    id: "tvoi-seed-marina",
    createdAt: new Date(Date.now() - 1000 * 60 * 32).toISOString(),
    name: "Марина",
    phone: "+7 922 145-18-03",
    summary:
      "Детский. дата 2026-10-04. вес 2 кг. начинка Шоколад. надпись: С днём рождения, Тимур. есть картинка оформления. Самовывоз, Уктус",
    image: "/demo/venchik/kids.jpg",
    status: "new",
  },
  {
    id: "tvoi-seed-dmitry",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    name: "Дмитрий",
    phone: "+7 912 880-44-21",
    summary:
      "Свадебный. дата 2026-10-18. вес 2,5 кг. начинка Фисташка. надпись: Анна и Дмитрий. без картинки. Доставка. адрес: ул. Белинского, д. 12",
    status: "in_progress",
  },
];

const SLOY_SEED_LEADS: DemoLead[] = [
  {
    id: "sloy-seed-pavel",
    createdAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    name: "Павел",
    phone: "+7 922 301-44-18",
    summary:
      "Диски. дата 2026-10-04. цвет RAL 9005. сдача Привезу сам. есть фото детали. пожелание: 4 диска 17, литьё",
    image: "/demo/sloy/rims.jpg",
    status: "new",
  },
  {
    id: "sloy-seed-ivan",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    name: "Иван",
    phone: "+7 912 555-09-21",
    summary:
      "Забор или ворота. дата 2026-10-12. цвет RAL 7016. сдача Забрать у меня. без фото. пожелание: калитка 2 на 1,2 м, Химмаш",
    status: "in_progress",
  },
];

const PHOTO_SEED_LEADS: DemoLead[] = [
  {
    id: "photo-seed-olya",
    createdAt: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
    name: "Оля",
    phone: "+7 922 301-44-18",
    summary:
      "Свадебный день. дата 2026-10-18. формат Свадьба. часы 6 часов. место Екатеринбург. доплата Второй фотограф. пожелание: ЗАГС днём, прогулка в центре",
    image: "/demo/photo/couple-2.jpg",
    status: "new",
  },
  {
    id: "photo-seed-ivan",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    name: "Иван",
    phone: "+7 912 555-09-21",
    summary:
      "Love story. дата 2026-09-28. формат Love story. часы 1 час. место Екатеринбург. без доплат. пожелание: набережная, без студии",
    status: "in_progress",
  },
];

const BUKET_SEED_LEADS: DemoLead[] = [
  {
    id: "buket-seed-marina",
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    name: "Марина",
    phone: "+7 900 111-00-01",
    summary:
      "Ранункулюсы. дата 2026-10-10. повод День рождения. бюджет Как на фото, 4 500 ₽. открытка: С днём рождения. получение Доставка. адрес: в пределах города",
    image: "/demo/florist/hero.jpg",
    status: "new",
  },
  {
    id: "buket-seed-dmitry",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    name: "Дмитрий",
    phone: "+7 900 111-00-02",
    summary:
      "Ранункулюсы в коробке. дата 2026-10-18. повод Свидание. бюджет До 5 000 ₽. открытка: без открытки. получение Самовывоз",
    status: "in_progress",
  },
];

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
  if (
    brand === "mamin" ||
    brand === "galkina" ||
    brand === "venchik" ||
    brand === "tvoi" ||
    brand === "photo" ||
    brand === "sloy" ||
    brand === "buket" ||
    ORDER_BRAND_IDS.includes(brand as (typeof ORDER_BRAND_IDS)[number])
  ) {
    const current = byBrand.get(brand);
    if (!current || current.length === 0) {
      const seeds =
        brand === "galkina"
          ? GALKINA_SEED_LEADS
          : brand === "photo"
            ? PHOTO_SEED_LEADS
            : brand === "sloy"
              ? SLOY_SEED_LEADS
              : brand === "venchik"
                ? VENCHIK_SEED_LEADS
                : brand === "tvoi"
                  ? TVOI_SEED_LEADS
                  : brand === "buket"
                    ? BUKET_SEED_LEADS
                    : ORDER_BRAND_IDS.includes(
                          brand as (typeof ORDER_BRAND_IDS)[number]
                        )
                      ? orderSeedLeads(
                          brand as (typeof ORDER_BRAND_IDS)[number]
                        )
                      : MAMIN_SEED_LEADS;
      byBrand.set(
        brand,
        seeds.map((lead) => ({ ...lead }))
      );
    }
  }
  return byBrand.get(brand) ?? [];
}

export function createDemoLead(
  brand: string,
  lead: Omit<DemoLead, "id" | "createdAt" | "status">
): DemoLead {
  const current = listDemoLeads(brand);
  const next: DemoLead = {
    ...lead,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  byBrand.set(brand, [next, ...current]);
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
