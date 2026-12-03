export const SLOY_JOBS = [
  "Диски",
  "Забор или ворота",
  "Рама",
  "Мелкие детали",
  "Только пескоструй",
  "Своё",
] as const;

export const SLOY_HANDLING = ["Привезу сам", "Забрать у меня"] as const;

export type SloyRal = {
  code: string;
  name: string;
  hex: string;
};

export const SLOY_RALS: SloyRal[] = [
  { code: "RAL 9005", name: "Чёрный", hex: "#0a0a0a" },
  { code: "RAL 9010", name: "Белый", hex: "#f1f0ea" },
  { code: "RAL 7016", name: "Антрацит", hex: "#383e42" },
  { code: "RAL 3000", name: "Красный", hex: "#a72920" },
  { code: "RAL 2004", name: "Оранжевый", hex: "#e25303" },
  { code: "RAL 5010", name: "Синий", hex: "#0e518d" },
  { code: "RAL 6005", name: "Зелёный", hex: "#0f4336" },
];

export const SLOY_CUSTOM_COLOR = "Напишу номер";

export const SLOY_STEPS = [
  {
    n: "01",
    title: "Пескоструй",
    text: "Снимаем ржавчину и старую краску. Без этого порошок не держится.",
    image: "/demo/sloy/blast.jpg",
  },
  {
    n: "02",
    title: "Порошок",
    text: "Напыляем цвет. Ровный слой, без подтёков.",
    image: "/demo/sloy/parts.jpg",
  },
  {
    n: "03",
    title: "Печь",
    text: "Запекаем 180-200 °C. Поэтому не «напылили и за час», а 2-5 дней.",
    image: "/demo/sloy/oven.jpg",
  },
];

export type SloyWork = {
  id: string;
  title: string;
  caption: string;
  image: string;
  before?: string;
};

export const SLOY_WORKS: SloyWork[] = [
  {
    id: "rims",
    title: "Диски",
    caption: "Литьё, живой кадр",
    image: "/demo/sloy/rims.jpg",
  },
  {
    id: "rusty",
    title: "Ржавчина",
    caption: "Так часто приезжает",
    image: "/demo/sloy/rusty.jpg",
  },
  {
    id: "frame",
    title: "Рама",
    caption: "Моторама",
    image: "/demo/sloy/frame.jpg",
  },
];

export type SloyPackage = {
  id: string;
  job: (typeof SLOY_JOBS)[number];
  title: string;
  priceFrom: number;
  unit: string;
  per?: string;
  includes: string;
  ready: string;
  excludes: string[];
};

export const SLOY_PACKAGES: SloyPackage[] = [
  {
    id: "rims",
    job: "Диски",
    title: "Комплект дисков",
    priceFrom: 8000,
    unit: "4 шт до R18",
    includes: "Пескоструй, порошок, печь. Один цвет на комплект.",
    ready: "3-5 дней",
    excludes: ["разбор и сборка колеса", "правка диска", "доставка"],
  },
  {
    id: "small",
    job: "Мелкие детали",
    title: "Мелкие детали",
    priceFrom: 1500,
    unit: "партия до 10 кг",
    includes: "Пескоструй и порошок. Цвет из палитры или ваш RAL.",
    ready: "2-4 дня",
    excludes: ["разборка узла", "хром «как новый»", "доставка"],
  },
  {
    id: "fence",
    job: "Забор или ворота",
    title: "Забор и ворота",
    priceFrom: 900,
    unit: "считаем по площади",
    per: "/м²",
    includes: "Пескоструй, порошок, печь. Считаем по площади.",
    ready: "4-7 дней",
    excludes: ["демонтаж с участка", "сварка", "вывоз"],
  },
];

export const SLOY_FAQ: [string, string][] = [
  [
    "Сколько ждать?",
    "Обычный срок 2-5 дней после того, как деталь у нас. Забор и большой объём ближе к неделе. Срочно напишите в заявке, скажем, реально ли.",
  ],
  [
    "Нужно снимать детали?",
    "Да, лучше привезти уже снятые. Разбор и сборку не делаем, это в «не входит».",
  ],
  [
    "Как выбрать цвет?",
    "В заявке чипы частых RAL. Нет нужного: напишите номер. По фото с телефона цвет не угадаем.",
  ],
  [
    "Можете забрать?",
    "Да, если отметите «забрать у меня». Дорога отдельно, по району скажем в ответе.",
  ],
  [
    "Цена за диск или за комплект?",
    "В пакете комплект из четырёх. Один диск или литьё сложной формы: пришлите фото, посчитаем отдельно.",
  ],
  [
    "Если ржавчина толстая?",
    "Пескоструй в базе. Если слой старой краски и рыхлая ржавчина, время камеры больше: напишем доплату до старта, не после.",
  ],
];
