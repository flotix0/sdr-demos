import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Кондитерская",
  },
  description:
    "Торты и бенто на заказ в Екатеринбурге. Самовывоз после брони. Начинка в цене. Бенто 2000 ₽ с надписью, рисунок плюс 300 ₽, ягоды плюс 1000 ₽. Торт 2500 ₽ за кг белый, ягоды плюс 500 ₽, сложный декор по эскизу.",
};

export default function GalkinaLayout({ children }: LayoutProps<"/galkina">) {
  return children;
}
