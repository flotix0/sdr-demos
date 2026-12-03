import type { DemoCatalogItem } from "./catalog";
import type { DemoLead } from "./leads";

export type OrderBrandId = "zefir" | "sjedobnye" | "shary";

export type OrderBrand = {
  id: OrderBrandId;
  href: string;
  title: string;
  kicker: string;
  noteLabel: string;
  noteEmpty: string;
  noteKey: "открытка" | "надпись";
  itemLabel: string;
  compositionLabel: string;
  imageAlt: string;
  hours: string;
  occasions: readonly string[];
  budgets: readonly string[];
  receive: readonly string[];
  products: DemoCatalogItem[];
};

const receive = ["Самовывоз", "Доставка"] as const;

export const orderBrands: Record<OrderBrandId, OrderBrand> = {
  zefir: {
    id: "zefir",
    href: "/zefir",
    title: "Зефир",
    kicker: "зефир",
    noteLabel: "Текст открытки",
    noteEmpty: "без открытки",
    noteKey: "открытка",
    itemLabel: "Букет",
    compositionLabel: "Состав",
    imageAlt: "Фото букета",
    hours: "Заказ за 3-4 дня",
    occasions: ["День рождения", "8 марта", "Выпускной", "Без повода"],
    budgets: ["Как на фото", "До 2 500 ₽", "До 4 000 ₽", "До 6 000 ₽"],
    receive,
    products: [
      {
        id: "tulips",
        title: "Тюльпаны из зефира",
        price: 1900,
        blurb: "Розовые и белые.",
        detail: "Цена за этот вид, как на фото.",
        composition: "Зефир, краситель, крафт",
        category: "Букеты",
        image: "/demo/zefir/tulips.png",
        available: true,
      },
      {
        id: "peonies",
        title: "Пионы из зефира",
        price: 2400,
        blurb: "Круглый букет.",
        detail: "Цена за этот вид, как на фото.",
        composition: "Зефир, краситель, лента",
        category: "Букеты",
        image: "/demo/zefir/peonies.png",
        available: true,
      },
      {
        id: "box",
        title: "Коробка с розами",
        price: 3200,
        blurb: "Шляпная коробка.",
        detail: "Цена за этот вид, как на фото.",
        composition: "Зефир, коробка",
        category: "Коробки",
        image: "/demo/zefir/box.png",
        available: true,
      },
    ],
  },
  sjedobnye: {
    id: "sjedobnye",
    href: "/sjedobnye",
    title: "Съедобные букеты",
    kicker: "съедобный букет",
    noteLabel: "Текст открытки",
    noteEmpty: "без открытки",
    noteKey: "открытка",
    itemLabel: "Букет",
    compositionLabel: "Состав",
    imageAlt: "Фото букета",
    hours: "Заказ за 2-3 дня",
    occasions: ["День рождения", "Мужчине", "Свидание", "Без повода"],
    budgets: ["Как на фото", "До 3 000 ₽", "До 5 000 ₽", "До 8 000 ₽"],
    receive,
    products: [
      {
        id: "berry",
        title: "Клубника и виноград",
        price: 3500,
        blurb: "Фруктовый букет.",
        detail: "Цена за этот вид, как на фото.",
        composition: "Клубника, виноград, крафт",
        category: "Фрукты",
        image: "/demo/sjedobnye/berry.png",
        available: true,
      },
      {
        id: "candy",
        title: "Конфеты и шоколад",
        price: 2900,
        blurb: "Сладкий букет.",
        detail: "Цена за этот вид, как на фото.",
        composition: "Шоколад, конфеты, крафт",
        category: "Сладкие",
        image: "/demo/sjedobnye/candy.png",
        available: true,
      },
      {
        id: "nuts",
        title: "Орехи и сухофрукты",
        price: 4200,
        blurb: "Набор в коробке.",
        detail: "Цена за этот вид, как на фото.",
        composition: "Орехи, курага, финики, коробка",
        category: "Наборы",
        image: "/demo/sjedobnye/nuts.png",
        available: true,
      },
    ],
  },
  shary: {
    id: "shary",
    href: "/shary",
    title: "Шары",
    kicker: "шары",
    noteLabel: "Надпись на шар",
    noteEmpty: "без надписи",
    noteKey: "надпись",
    itemLabel: "Композиция",
    compositionLabel: "В наборе",
    imageAlt: "Фото шаров",
    hours: "Сбор в день заказа",
    occasions: ["День рождения", "Выписка", "Последний звонок", "Без повода"],
    budgets: ["Как на фото", "До 3 000 ₽", "До 5 000 ₽", "До 8 000 ₽"],
    receive,
    products: [
      {
        id: "number",
        title: "Набор с цифрой",
        price: 2900,
        blurb: "Цифра и связка.",
        detail: "Цена за этот вид, как на фото.",
        composition: "Латекс, цифра, гелий",
        category: "Наборы",
        image: "/demo/shary/number.png",
        available: true,
      },
      {
        id: "box",
        title: "Шары в коробке",
        price: 2400,
        blurb: "Коробка-сюрприз.",
        detail: "Цена за этот вид, как на фото.",
        composition: "Коробка, латекс",
        category: "Коробки",
        image: "/demo/shary/box.png",
        available: true,
      },
      {
        id: "zone",
        title: "Фотозона",
        price: 6900,
        blurb: "Арка у стены.",
        detail: "Цена за этот вид, как на фото.",
        composition: "Арка из шаров",
        category: "Фотозоны",
        image: "/demo/shary/zone.png",
        available: true,
      },
    ],
  },
};

export function orderBrand(id: OrderBrandId) {
  return orderBrands[id];
}

export const ORDER_BRAND_IDS = Object.keys(orderBrands) as OrderBrandId[];

export function orderSeedLeads(id: OrderBrandId): DemoLead[] {
  if (id === "zefir") {
    return [
      {
        id: "zefir-seed-sveta",
        createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
        name: "Света",
        phone: "+7 900 111-10-01",
        summary:
          "Пионы из зефира. дата 2026-10-12. повод День рождения. бюджет Как на фото, 2 400 ₽. открытка: С днём рождения. получение Доставка. адрес: в пределах города. метка Букет",
        image: "/demo/zefir/peonies.png",
        status: "new",
      },
      {
        id: "zefir-seed-pavel",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
        name: "Павел",
        phone: "+7 900 111-10-02",
        summary:
          "Тюльпаны из зефира. дата 2026-10-20. повод Без повода. бюджет До 2 500 ₽. открытка: без открытки. получение Самовывоз. метка Букет",
        status: "in_progress",
      },
    ];
  }

  if (id === "sjedobnye") {
    return [
      {
        id: "sjedobnye-seed-katya",
        createdAt: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
        name: "Катя",
        phone: "+7 900 111-20-01",
        summary:
          "Клубника и виноград. дата 2026-10-14. повод День рождения. бюджет Как на фото, 3 500 ₽. открытка: С днём рождения. получение Доставка. адрес: в пределах города. метка Букет",
        image: "/demo/sjedobnye/berry.png",
        status: "new",
      },
      {
        id: "sjedobnye-seed-roman",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        name: "Роман",
        phone: "+7 900 111-20-02",
        summary:
          "Конфеты и шоколад. дата 2026-10-22. повод Мужчине. бюджет До 3 000 ₽. открытка: без открытки. получение Самовывоз. метка Букет",
        status: "in_progress",
      },
    ];
  }

  return [
    {
      id: "shary-seed-lena",
      createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      name: "Лена",
      phone: "+7 900 111-30-01",
      summary:
        "Набор с цифрой. дата 2026-10-11. повод День рождения. бюджет Как на фото, 2 900 ₽. надпись: Ане 7. получение Доставка. адрес: в пределах города. метка Композиция",
      image: "/demo/shary/number.png",
      status: "new",
    },
    {
      id: "shary-seed-artem",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      name: "Артём",
      phone: "+7 900 111-30-02",
      summary:
        "Шары в коробке. дата 2026-10-19. повод Выписка. бюджет До 3 000 ₽. надпись: без надписи. получение Самовывоз. метка Композиция",
      status: "in_progress",
    },
  ];
}
