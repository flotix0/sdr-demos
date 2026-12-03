export const GALKINA_FILLINGS = [
  "Ваниль",
  "Шоколад",
  "Ягода",
  "Фисташка",
  "Карамель",
  "Сникерс",
  "Напишу свой вкус",
];

export const GALKINA_BENTO_WEIGHT = "Бенто";
export const GALKINA_WEIGHTS = ["1 кг", "1,5 кг", "2 кг", "2,5 кг"];

export const GALKINA_PICKUP = ["Самовывоз", "Доставка"];

export const GALKINA_BENTO_DECOR = [
  "Обычная надпись",
  "Рисунок или печать +300 ₽",
  "Ягоды или цветы +1 000 ₽",
];

export const GALKINA_CAKE_DECOR = [
  "Белый торт",
  "Ягоды +500 ₽",
  "Декор по эскизу",
];

export const GALKINA_CAKE_KG = 2500;
export const GALKINA_BENTO_BASE = 2000;
export const GALKINA_BENTO_PRINT_EXTRA = 300;
export const GALKINA_BENTO_BERRY_EXTRA = 1000;
export const GALKINA_CAKE_BERRY_EXTRA = 500;

export const GALKINA_OWN_CAKE = "Свой вариант";

export const GALKINA_DECOR_AS_PHOTO = "Как на фото";

export function galkinaDesignLocked(title?: string) {
  const t = title?.trim().toLowerCase() ?? "";
  if (!t || t === GALKINA_OWN_CAKE.toLowerCase()) {
    return false;
  }
  if (t.includes("с вашей надписью") || t.includes("с вашим дизайном")) {
    return false;
  }
  if (t === "торт") {
    return false;
  }
  return true;
}

export function galkinaDecorOptions(title: string | undefined, isBento: boolean) {
  if (galkinaDesignLocked(title)) {
    return [GALKINA_DECOR_AS_PHOTO];
  }
  return isBento ? GALKINA_BENTO_DECOR : GALKINA_CAKE_DECOR;
}

export function galkinaKgFromWeight(weight: string): number | null {
  if (weight === GALKINA_BENTO_WEIGHT) {
    return null;
  }
  const match = weight.match(/^(\d+(?:,\d+)?)\s*кг/);
  if (!match) {
    return null;
  }
  return Number(match[1].replace(",", "."));
}

export function galkinaNeedsSketch(decor: string) {
  return (
    decor === "Декор по эскизу" || decor === "Рисунок или печать +300 ₽"
  );
}

export function galkinaInitialDecor(productTitle?: string) {
  if (galkinaDesignLocked(productTitle)) {
    return GALKINA_DECOR_AS_PHOTO;
  }
  const title = productTitle?.toLowerCase() ?? "";
  if (title.includes("бенто")) {
    return GALKINA_BENTO_DECOR[0];
  }
  return GALKINA_CAKE_DECOR[0];
}

export function galkinaDecorBadge(_category?: string) {
  return undefined;
}

function money(value: number) {
  return value.toLocaleString("ru-RU");
}

export function galkinaQuote(
  weight: string,
  decor: string,
  isBento: boolean,
  listedPrice?: number
) {
  if (decor === GALKINA_DECOR_AS_PHOTO && listedPrice) {
    return {
      summary: `как на фото ${money(listedPrice)} ₽`,
      lines: [`Как на фото: ${money(listedPrice)} ₽`],
    };
  }
  if (isBento) {
    const print = decor === GALKINA_BENTO_DECOR[1];
    const berries = decor === GALKINA_BENTO_DECOR[2];
    const extra = print
      ? GALKINA_BENTO_PRINT_EXTRA
      : berries
        ? GALKINA_BENTO_BERRY_EXTRA
        : 0;
    const total = GALKINA_BENTO_BASE + extra;
    if (print) {
      return {
        summary: `база ${money(GALKINA_BENTO_BASE)} ₽ плюс ${GALKINA_BENTO_PRINT_EXTRA} ₽ за рисунок`,
        lines: [
          `База: ${money(GALKINA_BENTO_BASE)} ₽`,
          `Рисунок или печать: +${GALKINA_BENTO_PRINT_EXTRA} ₽`,
          `Итого: ${money(total)} ₽`,
        ],
      };
    }
    if (berries) {
      return {
        summary: `база ${money(GALKINA_BENTO_BASE)} ₽ плюс ${money(GALKINA_BENTO_BERRY_EXTRA)} ₽ ягоды или цветы`,
        lines: [
          `База: ${money(GALKINA_BENTO_BASE)} ₽`,
          `Ягоды или цветы: +${money(GALKINA_BENTO_BERRY_EXTRA)} ₽`,
          `Итого: ${money(total)} ₽`,
        ],
      };
    }
    return {
      summary: `база ${money(GALKINA_BENTO_BASE)} ₽, надпись в цене`,
      lines: [`База: ${money(GALKINA_BENTO_BASE)} ₽, обычная надпись`],
    };
  }

  const kg = galkinaKgFromWeight(weight) ?? 1;
  const base = Math.round(kg * GALKINA_CAKE_KG);
  const kgLabel = String(kg).replace(".", ",");
  const white = decor === GALKINA_CAKE_DECOR[0];
  const berries = decor === "Ягоды +500 ₽";
  if (berries) {
    const total = base + GALKINA_CAKE_BERRY_EXTRA;
    return {
      summary: `база ${money(base)} ₽ (${kgLabel} кг × ${GALKINA_CAKE_KG}) плюс ${GALKINA_CAKE_BERRY_EXTRA} ₽ ягоды`,
      lines: [
        `База: ${money(base)} ₽ (${kgLabel} кг × ${GALKINA_CAKE_KG})`,
        `Ягоды: +${money(GALKINA_CAKE_BERRY_EXTRA)} ₽`,
        `Итого: ${money(total)} ₽`,
      ],
    };
  }
  return {
    summary: white
      ? `база ${money(base)} ₽ (${kgLabel} кг × ${GALKINA_CAKE_KG})`
      : `база ${money(base)} ₽ (${kgLabel} кг × ${GALKINA_CAKE_KG}). оформление по эскизу`,
    lines: white
      ? [`База: ${money(base)} ₽ (${kgLabel} кг × ${GALKINA_CAKE_KG}), белый торт`]
      : [
          `База: ${money(base)} ₽ (${kgLabel} кг × ${GALKINA_CAKE_KG}), белый торт`,
          "Оформление: назову после эскиза",
        ],
  };
}

export const GALKINA_PLACE = {
  title: "Екатеринбург",
  address: "Самовывоз после брони, адрес в ответе",
  note: "Бенто могу собрать от 3 часов.",
};
