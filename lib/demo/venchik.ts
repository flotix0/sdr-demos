import type { DemoCatalogItem } from "./catalog";

export const VENCHIK_FILLINGS = [
  "Ваниль",
  "Шоколад",
  "Ягода",
  "Фисташка",
  "Карамель",
  "Напишу свой вкус",
];

export const VENCHIK_WEIGHTS = ["1 кг", "1,5 кг", "2 кг", "2,5 кг"];

export const VENCHIK_PICKUP = ["Самовывоз", "Доставка"];

export const VENCHIK_OWN_CAKE = "Свой вариант";

export const VENCHIK_BENTO_WEIGHT = "Бенто";

export const venchikProducts: DemoCatalogItem[] = [
  {
    id: "bento",
    title: "Бенто с надписью",
    price: 1800,
    blurb: "На 1-2 человека, надпись в цене.",
    detail:
      "Маленький торт к дате. Надпись пишете в заявке, картинку можно приложить.",
    image: "/demo/venchik/bento.jpg",
    category: "Бенто",
    badge: "к дате",
    available: true,
  },
  {
    id: "berry",
    title: "Ягодный",
    price: 2200,
    blurb: "Свежие ягоды сверху.",
    detail: "Бисквит, крем, ягоды. Вес считаем 150-200 г на гостя.",
    image: "/demo/venchik/berry.jpg",
    category: "Торты",
    available: true,
  },
  {
    id: "chocolate",
    title: "Шоколадный",
    price: 2100,
    blurb: "Плотный, не приторный.",
    detail: "Какао в бисквите и креме. Надпись и вес в одной заявке.",
    image: "/demo/venchik/chocolate.jpg",
    category: "Торты",
    available: true,
  },
  {
    id: "kids",
    title: "Детский",
    price: 2300,
    blurb: "Рисунок или персонаж по эскизу.",
    detail: "Приложите картинку в заявке. Срок 3-5 дней.",
    image: "/demo/venchik/kids.jpg",
    category: "Детские",
    available: true,
  },
  {
    id: "velvet",
    title: "Красный бархат",
    price: 2400,
    blurb: "Классика на день рождения.",
    detail: "Красный бисквит, сливочный крем. Можно без декора, только надпись.",
    image: "/demo/venchik/velvet.jpg",
    category: "Торты",
    available: true,
  },
  {
    id: "wedding",
    title: "Свадебный",
    price: 8900,
    blurb: "Два яруса, цветы живые или крем.",
    detail: "От 3 кг. Имена и дату напишите в заявке, эскиз можно приложить.",
    image: "/demo/venchik/wedding.jpg",
    category: "Свадьба",
    available: true,
  },
  {
    id: "cupcakes",
    title: "Капкейки",
    price: 2200,
    blurb: "Набор из 9 штук.",
    detail: "Один вкус на набор или микс. Надпись на топперах по желанию.",
    image: "/demo/venchik/cupcakes.jpg",
    category: "Наборы",
    available: true,
  },
  {
    id: "set",
    title: "Набор к чаю",
    price: 1900,
    blurb: "Капкейки и мини-торты в одной коробке.",
    detail: "К корпоративу или в гости. Количество уточним после заявки.",
    image: "/demo/venchik/set.jpg",
    category: "Наборы",
    available: true,
  },
];
