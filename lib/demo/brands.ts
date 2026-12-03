export type DemoBrand =
  | "hub"
  | "florist"
  | "bakery"
  | "service"
  | "beauty"
  | "barber"
  | "mamin"
  | "galkina"
  | "venchik"
  | "tvoi"
  | "photo"
  | "sloy";

export type BrandMeta = {
  title: string;
  short: string;
  home: string;
  admin?: string;
  mark: string;
  city: string;
  address: string;
  hours: string;
  waGreeting: string;
  theme: string;
};

export const BRANDS: Record<DemoBrand, BrandMeta> = {
  hub: {
    title: "Сайты для локального бизнеса",
    short: "Прототипы",
    home: "/",
    mark: "СД",
    city: "Екатеринбург",
    address: "Показ на встрече",
    hours: "",
    waGreeting: "",
    theme: "theme-hub",
  },
  bakery: {
    title: "Тёплое тесто",
    short: "Тёплое тесто",
    home: "/bakery",
    admin: "/bakery/admin",
    mark: "ТТ",
    city: "Уралмаш",
    address: "Екатеринбург, ул. Машиностроителей, 19",
    hours: "Вт–Вс, 10:00–20:00",
    waGreeting: "Здравствуйте! Хочу заказать торт в «Тёплое тесто».",
    theme: "theme-bakery",
  },
  florist: {
    title: "Алый сезон",
    short: "Алый сезон",
    home: "/florist",
    admin: "/florist/admin",
    mark: "АС",
    city: "Уралмаш",
    address: "Екатеринбург, пр. Космонавтов, 41",
    hours: "Ежедневно, 9:00–21:00",
    waGreeting: "Здравствуйте! Нужен букет, подскажите что есть сегодня.",
    theme: "theme-florist",
  },
  service: {
    title: "Бокс 66",
    short: "Бокс 66",
    home: "/service",
    admin: "/service/admin",
    mark: "66",
    city: "Уралмаш",
    address: "Екатеринбург, ул. Фронтовых бригад, 8",
    hours: "Пн–Сб, 9:00–19:00",
    waGreeting: "Здравствуйте! Хочу записаться в Бокс 66.",
    theme: "theme-service",
  },
  beauty: {
    title: "Пудра",
    short: "Пудра",
    home: "/beauty",
    admin: "/beauty/admin",
    mark: "Пд",
    city: "Уралмаш",
    address: "Екатеринбург, ул. Кировградская, 5",
    hours: "Ежедневно, 10:00–20:00",
    waGreeting: "Здравствуйте! Хочу записаться в студию «Пудра».",
    theme: "theme-beauty",
  },
  barber: {
    title: "Стриж",
    short: "Стриж",
    home: "/barber",
    admin: "/barber/admin",
    mark: "Ст",
    city: "Уралмаш",
    address: "Екатеринбург, ул. Победы, 26",
    hours: "Ежедневно, 10:00–20:00",
    waGreeting: "Здравствуйте! Хочу записаться в «Стриж».",
    theme: "theme-barber",
  },
  mamin: {
    title: "Мамин торт",
    short: "Мамин торт",
    home: "/mamin",
    admin: "/mamin/admin",
    mark: "МТ",
    city: "Екатеринбург",
    address: "Горный Щит, ул. Будённого, 1М · Солнечный, ул. Лучистая, 2",
    hours: "Самовывоз 9:00-17:00. Доставка до 21:00. Заказ за 3-5 дней",
    waGreeting: "",
    theme: "theme-bakery",
  },
  galkina: {
    title: "Кондитерская",
    short: "Кондитерская",
    home: "/galkina",
    admin: "/galkina/admin",
    mark: "К",
    city: "Екатеринбург",
    address: "Екатеринбург. Самовывоз после брони, адрес в ответе",
    hours:
      "Бенто 2000 ₽ с надписью, рисунок плюс 300 ₽, ягоды плюс 1000 ₽. Торт 2500 ₽/кг, ягоды плюс 500 ₽, сложный декор по эскизу",
    waGreeting: "Здравствуйте! Хочу заказать десерт.",
    theme: "theme-bakery",
  },
  venchik: {
    title: "Венчик",
    short: "Венчик",
    home: "/venchik",
    admin: "/venchik/admin",
    mark: "Вч",
    city: "Екатеринбург",
    address: "Екатеринбург. Самовывоз после брони, адрес в ответе",
    hours: "Заказ за 3-5 дней. Без витрины с улицы",
    waGreeting: "Здравствуйте! Хочу заказать торт в «Венчик».",
    theme: "theme-venchik",
  },
  tvoi: {
    title: "Твой десерт",
    short: "Твой десерт",
    home: "/tvoi",
    admin: "/tvoi/admin",
    mark: "ТД",
    city: "Екатеринбург",
    address: "Екатеринбург, Уктус, ул. Рощинская",
    hours: "Бенто за 4 часа без доплаты. Самовывоз или такси",
    waGreeting: "Здравствуйте! Хочу заказать в «Твой десерт».",
    theme: "theme-venchik",
  },
  photo: {
    title: "Кадр",
    short: "Кадр",
    home: "/photo",
    admin: "/photo/admin",
    mark: "Кд",
    city: "Екатеринбург",
    address: "Екатеринбург и область. Съёмка на локации",
    hours: "Ответ в течение суток. Бронь после предоплаты 30%",
    waGreeting: "Здравствуйте! Хочу спросить, свободна ли дата съёмки.",
    theme: "theme-photo",
  },
  sloy: {
    title: "Слой",
    short: "Слой",
    home: "/sloy",
    admin: "/sloy/admin",
    mark: "Сл",
    city: "Екатеринбург",
    address: "Екатеринбург, Химмаш. Цех, без витрины с улицы",
    hours: "Пн-Сб, 9:00-18:00. Срок 2-5 дней",
    waGreeting: "Здравствуйте! Хочу узнать по пескострую и порошку.",
    theme: "theme-sloy",
  },
};
