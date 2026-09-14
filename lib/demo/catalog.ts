export type DemoProduct = {
  id: string;
  title: string;
  price: number;
  blurb: string;
  accent: string;
};

export const floristProducts: DemoProduct[] = [
  {
    id: "roses",
    title: "Монобукет роз",
    price: 3900,
    blurb: "25 роз, упаковка на выбор, открытка в подарок.",
    accent: "bg-gradient-to-br from-rose-200 to-primary",
  },
  {
    id: "tulips",
    title: "Весенние тюльпаны",
    price: 2400,
    blurb: "51 тюльпан, собираем в день заказа.",
    accent: "bg-gradient-to-br from-pink-100 to-amber-50",
  },
  {
    id: "author",
    title: "Авторский букет",
    price: 4500,
    blurb: "Сезонные цветы под повод: день рождения, свидание, извинение.",
    accent: "bg-gradient-to-br from-emerald-100 to-primary",
  },
  {
    id: "box",
    title: "Коробка с пионами",
    price: 6200,
    blurb: "Шляпная коробка, стабилизированный мох, доставка по району.",
    accent: "bg-gradient-to-br from-fuchsia-100 to-rose-50",
  },
  {
    id: "dried",
    title: "Сухоцветы",
    price: 1800,
    blurb: "Стоит месяцами. Для кабинета и подарка «без повода».",
    accent: "bg-gradient-to-br from-amber-100 to-primary",
  },
  {
    id: "wedding",
    title: "Свадебный букет",
    price: 8900,
    blurb: "Бутоньерка жениху в комплекте. Примерки по фото.",
    accent: "bg-gradient-to-br from-stone-100 to-rose-50",
  },
];

export function findFloristProduct(id: string) {
  return floristProducts.find((item) => item.id === id);
}

export const bakeryProducts: DemoProduct[] = [
  {
    id: "honey",
    title: "Медовик",
    price: 2200,
    blurb: "От 1,5 кг. Сметанный крем, без мастики.",
    accent: "bg-gradient-to-br from-amber-200 to-primary",
  },
  {
    id: "berry",
    title: "Ягодный бисквит",
    price: 2600,
    blurb: "Клубника или вишня. Надпись на торте бесплатно.",
    accent: "bg-gradient-to-br from-red-100 to-primary",
  },
  {
    id: "kids",
    title: "Детский торт",
    price: 3100,
    blurb: "Фигурки из шоколада, фото по эскизу в WhatsApp.",
    accent: "bg-gradient-to-br from-sky-100 to-primary",
  },
  {
    id: "napoleon",
    title: "Наполеон",
    price: 2400,
    blurb: "Классика к чаю и на юбилей. Нарезаем к подаче.",
    accent: "bg-gradient-to-br from-yellow-100 to-primary",
  },
  {
    id: "cupcakes",
    title: "Капкейки 9 шт",
    price: 1350,
    blurb: "Один вкус на набор. Упаковка с лентой.",
    accent: "bg-gradient-to-br from-pink-100 to-primary",
  },
  {
    id: "pie",
    title: "Пирог с капустой",
    price: 890,
    blurb: "Как в «Деле в тесте»: к корпоративу или домой.",
    accent: "bg-gradient-to-br from-lime-100 to-primary",
  },
];

export function findBakeryProduct(id: string) {
  return bakeryProducts.find((item) => item.id === id);
}

export const serviceItems = [
  {
    id: "tires",
    title: "Шиномонтаж",
    priceFrom: 2000,
    blurb: "Сезонная смена, ремонт боковых порезов, хранение.",
  },
  {
    id: "to",
    title: "ТО и замена масла",
    priceFrom: 3500,
    blurb: "Фильтры, жидкости, компьютерная диагностика.",
  },
  {
    id: "chassis",
    title: "Ходовая",
    priceFrom: 2500,
    blurb: "Стойки, сайлентблоки, развал после ремонта.",
  },
  {
    id: "brakes",
    title: "Тормоза",
    priceFrom: 1800,
    blurb: "Колодки, диски, прокачка контура.",
  },
];

export function findServiceItem(id: string) {
  return serviceItems.find((item) => item.id === id);
}
