export type DemoCatalogItem = {
  id: string;
  title: string;
  price: number;
  blurb: string;
  detail: string;
  image: string;
  badge?: string;
  duration?: string;
  category?: string;
  composition?: string;
  available?: boolean;
};

export const floristProducts: DemoCatalogItem[] = [
  {
    id: "roses",
    title: "Коробка с ранункулюсами",
    price: 3900,
    blurb: "Шляпная коробка, открытка в подарок.",
    detail:
      "Собираем в день заказа. Можно выбрать ленту и карточку. Доставка по Уралмашу обычно за 90 минут.",
    composition: "Ранункулюс, эвкалипт, лента, шляпная коробка",
    category: "Коробки",
    image: "/demo/florist/roses.jpg",
    badge: "Хит",
    available: true,
  },
  {
    id: "tulips",
    title: "Весенние тюльпаны",
    price: 2400,
    blurb: "51 тюльпан, собираем в день заказа.",
    detail: "Плотный букет, крафт или прозрачная плёнка. Без «шара» из сетки.",
    composition: "51 тюльпан, зелень по сезону, крафт",
    category: "Букеты",
    image: "/demo/florist/tulips.jpg",
    available: true,
  },
  {
    id: "author",
    title: "Авторский букет",
    price: 4500,
    blurb: "Сезонные цветы под повод: день рождения, свидание, извинение.",
    detail:
      "Пришлите фото или напишите повод — флорист соберёт композицию в бюджете.",
    composition: "Сезонный микс, флорист собирает утром",
    category: "Авторские",
    image: "/demo/florist/author.jpg",
    badge: "Сегодня",
    available: true,
  },
  {
    id: "box",
    title: "Коробка с пионами",
    price: 6200,
    blurb: "Шляпная коробка, сезонный микс, доставка по району.",
    detail: "Стоит несколько дней без вазы. Удобно в офис и если нет дома вазы.",
    composition: "Пионы или сезонный аналог, оазис, коробка",
    category: "Коробки",
    image: "/demo/florist/box.jpg",
    available: true,
  },
  {
    id: "dried",
    title: "Сухоцветы",
    price: 1800,
    blurb: "Стоит месяцами. Для кабинета и подарка «без повода».",
    detail: "Не нужно ставить в воду. Отправляем таксистом или заберёте сами.",
    composition: "Лагурус, статика, эвкалипт, крафт",
    category: "Сухоцветы",
    image: "/demo/florist/dried.jpg",
    available: true,
  },
  {
    id: "wedding",
    title: "Свадебный букет",
    price: 8900,
    blurb: "Бутоньерка жениху в комплекте. Примерки по фото.",
    detail:
      "Согласуем палитру по платью. Бутоньерка и браслет для подружек — отдельно.",
    composition: "Роза, пион или ранункулюс, лента под платье",
    category: "Свадьба",
    image: "/demo/florist/wedding.jpg",
    available: true,
  },
];

export const bakeryProducts: DemoCatalogItem[] = [
  {
    id: "honey",
    title: "Чизкейк",
    price: 2200,
    blurb: "От 1,5 кг. Сливочный сыр, ягода сверху.",
    detail:
      "Плотный чизкейк, ягодный слой. Надпись шоколадной плиткой бесплатно.",
    image: "/demo/bakery/honey.jpg",
    badge: "Хит недели",
    available: true,
  },
  {
    id: "berry",
    title: "Ягодный бисквит",
    price: 2600,
    blurb: "Клубника или вишня. Надпись на торте бесплатно.",
    detail:
      "Ванильный бисквит, крем-чиз, свежая ягода по сезону. Держит форму на жаре.",
    image: "/demo/bakery/berry.jpg",
    available: true,
  },
  {
    id: "kids",
    title: "Детский торт",
    price: 3100,
    blurb: "Фигурки из шоколада, эскиз согласуем до выпечки.",
    detail:
      "Без мастики на вкус. Декор съедобный. Эскиз подтверждаем до выпечки.",
    image: "/demo/bakery/kids.jpg",
    badge: "На праздник",
    available: true,
  },
  {
    id: "napoleon",
    title: "Фруктовый торт",
    price: 2400,
    blurb: "Сливки, манго и вишня. На юбилей и к чаю.",
    detail: "Лёгкий бисквит, масляный крем, свежие фрукты. Лучше заказать за сутки.",
    image: "/demo/bakery/napoleon.jpg",
    available: true,
  },
  {
    id: "cupcakes",
    title: "Капкейки 9 шт",
    price: 1350,
    blurb: "Один вкус на набор. Упаковка с лентой.",
    detail: "Ваниль, шоколад или ягода. Коробка с окном — сразу на стол.",
    image: "/demo/bakery/cupcakes.jpg",
    available: true,
  },
  {
    id: "pie",
    title: "Шоколадный торт",
    price: 2500,
    blurb: "Плотный шоколад, ганаш. На 8–10 человек.",
    detail: "Без мастики. Держит форму, удобно резать на празднике.",
    image: "/demo/bakery/pie.jpg",
    available: true,
  },
];

export const serviceItems = [
  {
    id: "tires",
    title: "Шиномонтаж",
    priceFrom: 2000,
    blurb: "Сезонная смена, ремонт боковых порезов, хранение.",
    image: "/demo/service/tires.jpg",
    minutes: "40–70 мин",
  },
  {
    id: "to",
    title: "ТО и замена масла",
    priceFrom: 3500,
    blurb: "Фильтры, жидкости, компьютерная диагностика.",
    image: "/demo/service/to.jpg",
    minutes: "1–2 часа",
  },
  {
    id: "chassis",
    title: "Ходовая",
    priceFrom: 2500,
    blurb: "Стойки, сайлентблоки, развал после ремонта.",
    image: "/demo/service/chassis.jpg",
    minutes: "от 2 часов",
  },
  {
    id: "brakes",
    title: "Тормоза",
    priceFrom: 1800,
    blurb: "Колодки, диски, прокачка контура.",
    image: "/demo/service/brakes.jpg",
    minutes: "1–1,5 часа",
  },
];

export const beautyProducts: DemoCatalogItem[] = [
  {
    id: "manicure",
    title: "Маникюр + покрытие",
    price: 1800,
    duration: "60 мин",
    category: "Ногти",
    blurb: "Снятие, форма, гель. Цвет из палитры студии.",
    detail:
      "Комбинированный маникюр, укрепление, покрытие. Не сушим «на улицу» — сидите до конца. Цвет можно прислать фото до визита.",
    composition: "Снятие, маникюр, гель-лак, масло кутикулы",
    image: "/demo/beauty/manicure.jpg",
    badge: "Окно сегодня",
    available: true,
  },
  {
    id: "pedicure",
    title: "Педикюр",
    price: 2400,
    duration: "70 мин",
    category: "Ногти",
    blurb: "Аппарат + покрытие. Без агрессивной срезки.",
    detail:
      "Обработка стопы, покрытие или гигиена без цвета. Если натирает обувь — напишите, подберём форму.",
    composition: "Обработка, покрытие по желанию, крем",
    image: "/demo/beauty/pedicure.jpg",
    available: true,
  },
  {
    id: "lashes",
    title: "Наращивание ресниц",
    price: 3200,
    duration: "90 мин",
    category: "Взгляд",
    blurb: "Классика или 2D. Эффект заранее по фото.",
    detail:
      "Схема и изгиб согласуем до начала. Коррекция через 3 недели. Не мочить сутки.",
    composition: "Снятие старого объёма, наращивание, расчёска",
    image: "/demo/beauty/lashes.jpg",
    available: true,
  },
  {
    id: "brows",
    title: "Брови",
    price: 1500,
    duration: "40 мин",
    category: "Взгляд",
    blurb: "Форма, окрашивание, укладка. Без татуажа.",
    detail:
      "Сначала рисуем форму на лице, потом работа. Цвет держится 3–4 недели. Если кожа чувствительная — скажите до визита.",
    composition: "Коррекция, краска или хна, фиксация",
    image: "/demo/beauty/brows.jpg",
    badge: "Быстро",
    available: true,
  },
  {
    id: "massage",
    title: "Массаж лица",
    price: 2800,
    duration: "50 мин",
    category: "Уход",
    blurb: "Скульптурный, без аппаратов. После — можно на работу.",
    detail:
      "Снятие отёка, проработка мышц. Макияж лучше не наносить сразу после. Крем студии или ваш.",
    composition: "Демакияж, массаж, маска, крем",
    image: "/demo/beauty/massage.jpg",
    available: true,
  },
  {
    id: "care",
    title: "Уходовая процедура",
    price: 3500,
    duration: "80 мин",
    category: "Уход",
    blurb: "Чистка или карбамид по состоянию кожи. Смотрим на месте.",
    detail:
      "Не «курс на год». Один визит: осмотр, процедура, домашний уход в двух фразах. Если прыщи воспалены — перенесём чистку.",
    composition: "Осмотр, процедура дня, SPF",
    image: "/demo/beauty/care.jpg",
    available: true,
  },
];

export const barberProducts: DemoCatalogItem[] = [
  {
    id: "cut",
    title: "Мужская стрижка",
    price: 1500,
    duration: "45 мин",
    category: "Волосы",
    blurb: "Ножницы + машинка. Фото референса можно прислать.",
    detail:
      "Сначала смотрим рост волос и то, как носите. Не стрижём «как в инсте», если череп не тот. Укладка в цене.",
    composition: "Стрижка, шампунь, укладка",
    image: "/demo/barber/cut.jpg",
    badge: "Ходовая",
    available: true,
  },
  {
    id: "fade",
    title: "Фейд",
    price: 1800,
    duration: "50 мин",
    category: "Волосы",
    blurb: "Низкий, средний или высокий. Чёткая линия по желанию.",
    detail:
      "Переход без лесенки. Если волосы жёсткие — скажем честно, как будет выглядеть через неделю.",
    composition: "Фейд, окантовка, укладка",
    image: "/demo/barber/fade.jpg",
    available: true,
  },
  {
    id: "beard",
    title: "Борода",
    price: 900,
    duration: "25 мин",
    category: "Борода",
    blurb: "Контур, длина, масло. Можно вместе со стрижкой.",
    detail:
      "Не выбриваем налысо, если пятна. Подбородок и шея — по росту щетины, не по тренду.",
    composition: "Коррекция, опасная или триммер, масло",
    image: "/demo/barber/beard.jpg",
    available: true,
  },
  {
    id: "combo",
    title: "Стрижка + борода",
    price: 2200,
    duration: "70 мин",
    category: "Комбо",
    blurb: "Один визит, одна цена. Укладка и масло в комплекте.",
    detail:
      "Сначала голова, потом борода — чтобы линии совпали. Если опаздываете больше чем на 10 минут, слот сдвигается.",
    composition: "Стрижка, борода, укладка",
    image: "/demo/barber/combo.jpg",
    badge: "Выгодно",
    available: true,
  },
  {
    id: "son",
    title: "Отец и сын",
    price: 2300,
    duration: "70 мин",
    category: "Комбо",
    blurb: "Две стрижки подряд. Сыну от 5 лет.",
    detail:
      "Сначала ребёнок, пока не устал. Игрушек мало — лучше мультик в телефоне. Фото «как в прошлый раз» помогает.",
    composition: "Две стрижки, две укладки",
    image: "/demo/barber/shop.jpg",
    available: true,
  },
];

export const SERVICE_SLOTS = [
  { id: "today-16", label: "Сегодня, 16:00" },
  { id: "today-18", label: "Сегодня, 18:00" },
  { id: "tomorrow-10", label: "Завтра, 10:00" },
  { id: "tomorrow-14", label: "Завтра, 14:00" },
  { id: "tomorrow-17", label: "Завтра, 17:00" },
];

export const BEAUTY_SLOTS = [
  { id: "today-15", label: "Сегодня, 15:30" },
  { id: "today-18", label: "Сегодня, 18:00" },
  { id: "tomorrow-11", label: "Завтра, 11:00" },
  { id: "tomorrow-14", label: "Завтра, 14:00" },
  { id: "tomorrow-17", label: "Завтра, 17:30" },
];

export const BARBER_SLOTS = [
  { id: "today-16", label: "Сегодня, 16:00" },
  { id: "today-19", label: "Сегодня, 19:00" },
  { id: "tomorrow-11", label: "Завтра, 11:00" },
  { id: "tomorrow-13", label: "Завтра, 13:30" },
  { id: "tomorrow-18", label: "Завтра, 18:00" },
];

export const BEAUTY_MASTERS = ["Алина", "Катя", "Оля", "Любая свободна"];
export const BARBER_MASTERS = ["Игорь", "Макс", "Кто свободен"];

export function findFloristProduct(id: string) {
  return floristProducts.find((item) => item.id === id);
}

export const maminProducts: DemoCatalogItem[] = [
  {
    id: "kids",
    title: "Детский торт",
    price: 1700,
    blurb: "Герой по вашей картинке, ягоды и надпись.",
    detail:
      "Печём по вашей картинке. Картинку и надпись приложите в заявке.",
    image: "/demo/mamin/cake-1.jpg",
    badge: "Для праздника",
    category: "Детские",
    available: true,
  },
  {
    id: "kids-hero",
    title: "Торт с героем",
    price: 1900,
    blurb: "Персонаж из мультфильма, ягоды, имя на креме.",
    detail:
      "Пришлите картинку героя и имя. Вес 150-200 г на ребёнка, начинку выберите в заявке.",
    image: "/demo/mamin/cake-2.jpg",
    category: "Детские",
    available: true,
  },
  {
    id: "kids-one",
    title: "Торт на годик",
    price: 1800,
    blurb: "Цифра 1, нежный крем, ягоды. Можно без мастики.",
    detail:
      "Цифру и цвет согласуем по фото. Самовывоз: Горный Щит или Солнечный.",
    image: "/demo/mamin/cake-4.jpg",
    category: "Детские",
    available: true,
  },
  {
    id: "kids-school",
    title: "Торт в школу",
    price: 1700,
    blurb: "На 1 сентября или выпускной. Надпись и ягоды.",
    detail:
      "Надпись и картинку оформления напишите в заявке. Бронь даты 1000 ₽.",
    image: "/demo/mamin/cake-5.jpg",
    category: "Детские",
    available: true,
  },
  {
    id: "party",
    title: "Праздничный торт",
    price: 1700,
    blurb: "Шоколад, ягода, цифра. На день рождения.",
    detail:
      "Вес считаем 150-200 г на человека. Начинку выберите в заявке или напишите любимый вкус.",
    image: "/demo/mamin/cake-2.jpg",
    category: "Праздник",
    available: true,
  },
  {
    id: "birthday",
    title: "Торт на день рождения",
    price: 1700,
    blurb: "Крем, ягоды, надпись «С днём рождения».",
    detail:
      "Крем, ягоды и надпись. Самовывоз: Горный Щит, Будённого 1М, или Солнечный, Лучистая 2.",
    image: "/demo/mamin/cake-4.jpg",
    category: "Праздник",
    available: true,
  },
  {
    id: "party-number",
    title: "Торт с цифрой",
    price: 1800,
    blurb: "Возраст цифрой, ягоды, шоколадная крошка.",
    detail:
      "Цифру напишите в заявке. Начинку: ваниль, шоколад, ягода или свой вкус.",
    image: "/demo/mamin/cake-1.jpg",
    category: "Праздник",
    available: true,
  },
  {
    id: "party-jubilee",
    title: "Торт на юбилей",
    price: 2000,
    blurb: "Сдержанный декор, надпись с датой, ягоды.",
    detail:
      "Надпись и цвет крема согласуем по фото. Заказ за 3-5 дней, бронь 1000 ₽.",
    image: "/demo/mamin/cake-5.jpg",
    category: "Праздник",
    available: true,
  },
  {
    id: "wedding",
    title: "Свадебный торт",
    price: 2200,
    blurb: "Ярусы, живые цветы, топпер по вашим буквам.",
    detail:
      "Ярусы, цветы и топпер. Эскиз приложите в заявке, бронь 1000 ₽ держит день.",
    image: "/demo/mamin/cake-3.jpg",
    category: "Свадьба",
    available: true,
  },
  {
    id: "wedding-tiers",
    title: "Двухъярусный свадебный",
    price: 2500,
    blurb: "Два яруса, цветы, лента под платье.",
    detail:
      "Вес от 3 кг. Эскиз и начинку на каждый ярус напишите в заявке.",
    image: "/demo/mamin/cake-1.jpg",
    category: "Свадьба",
    available: true,
  },
  {
    id: "wedding-flowers",
    title: "Свадебный с цветами",
    price: 2300,
    blurb: "Живые или сахарные цветы, без яркой мастики.",
    detail:
      "Цвета под букет невесты. Картинку оформления приложите к заявке.",
    image: "/demo/mamin/cake-4.jpg",
    category: "Свадьба",
    available: true,
  },
  {
    id: "wedding-small",
    title: "Торт на роспись",
    price: 1900,
    blurb: "Небольшой, на 6-8 человек. Топпер с инициалами.",
    detail:
      "1,5-2 кг. Самовывоз в день росписи: Горный Щит или Солнечный.",
    image: "/demo/mamin/cake-2.jpg",
    category: "Свадьба",
    available: true,
  },
  {
    id: "corporate",
    title: "Корпоративный торт",
    price: 1700,
    blurb: "Надпись и ягоды под повод компании.",
    detail:
      "Надпись под повод компании. Дата, вес и адрес подъезда собираются в одной заявке.",
    image: "/demo/mamin/cake-5.jpg",
    category: "Корпоратив",
    available: true,
  },
  {
    id: "corporate-logo",
    title: "Торт с логотипом",
    price: 2000,
    blurb: "Логотип компании на креме или сахарной картинке.",
    detail:
      "Пришлите логотип в заявке. Вес считаем по числу гостей, 150-200 г на человека.",
    image: "/demo/mamin/cake-3.jpg",
    category: "Корпоратив",
    available: true,
  },
  {
    id: "corporate-office",
    title: "Торт в офис",
    price: 1800,
    blurb: "Доставка к времени совещания или дня рождения.",
    detail:
      "Адрес офиса, подъезд и этаж напишите в заявке. Доставка до 21:00.",
    image: "/demo/mamin/cake-1.jpg",
    category: "Корпоратив",
    available: true,
  },
  {
    id: "corporate-team",
    title: "Торт на тимбилдинг",
    price: 1900,
    blurb: "Большой, с надписью команды. Режется на всех.",
    detail:
      "От 2,5 кг. Начинку и надпись соберём в одной заявке.",
    image: "/demo/mamin/cake-2.jpg",
    category: "Корпоратив",
    available: true,
  },
];

export function findBakeryProduct(id: string) {
  return bakeryProducts.find((item) => item.id === id);
}

export function findMaminProduct(id: string) {
  return maminProducts.find((item) => item.id === id);
}

export function formatOfferPrice(price: number) {
  if (price <= 0) {
    return "цену уточним";
  }
  return `от ${price.toLocaleString("ru-RU")} ₽`;
}

export function findServiceItem(id: string) {
  return serviceItems.find((item) => item.id === id);
}

export function findBeautyProduct(id: string) {
  return beautyProducts.find((item) => item.id === id);
}

export function findBarberProduct(id: string) {
  return barberProducts.find((item) => item.id === id);
}
