import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Цветы" },
  description:
    "Букеты на заказ в Екатеринбурге. Повод, бюджет, текст открытки и доставка в одной заявке.",
};

export default function BuketLayout({ children }: LayoutProps<"/buket">) {
  return children;
}
