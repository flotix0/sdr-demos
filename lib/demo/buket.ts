import type { DemoCatalogItem } from "./catalog";

export const BUKET_OCCASIONS = [
  "Свидание",
  "День рождения",
  "Извинение",
  "Без повода",
] as const;

export const BUKET_BUDGETS = [
  "Как на фото",
  "До 3 000 ₽",
  "До 5 000 ₽",
  "До 8 000 ₽",
] as const;

export const BUKET_RECEIVE = ["Самовывоз", "Доставка"] as const;

export const buketProducts: DemoCatalogItem[] = [
  {
    id: "ranunculus",
    title: "Ранункулюсы в коробке",
    price: 3900,
    blurb: "Шляпная коробка и открытка.",
    detail: "Цена за этот вид, как на фото. Состав не меняет сумму.",
    composition: "Ранункулюс, эвкалипт, лента, коробка",
    category: "Коробки",
    image: "/demo/florist/roses.jpg",
    available: true,
  },
  {
    id: "bouquet",
    title: "Ранункулюсы",
    price: 4500,
    blurb: "Плотный букет.",
    detail: "Цена за этот вид, как на фото. Если нужен другой состав, напишите в заявке.",
    composition: "Ранункулюс",
    category: "Букеты",
    image: "/demo/florist/hero.jpg",
    available: true,
  },
  {
    id: "peonies",
    title: "Пионы и розы",
    price: 6200,
    blurb: "Смешанный букет.",
    detail: "Цена за этот вид, как на фото.",
    composition: "Пион, роза, зелень",
    category: "Букеты",
    image: "/demo/florist/box.jpg",
    available: true,
  },
];
