import type { DemoCatalogItem } from "./catalog";
import { venchikProducts } from "./venchik";

export const TVOI_PICKUP = ["Самовывоз, Уктус", "Доставка"];

export const TVOI_PLACE = {
  title: "Уктус",
  address: "ул. Рощинская",
  note: "Самовывоз. Бенто за 4 часа без доплаты.",
};

export const tvoiProducts: DemoCatalogItem[] = venchikProducts.map((item) =>
  item.id === "bento"
    ? {
        ...item,
        badge: "4 часа",
        blurb: "Бенто за 4 часа без доплаты.",
        detail:
          "На 1-2 человека. Срочный заказ без доплаты. Надпись в заявке, картинку можно приложить.",
      }
    : item
);
