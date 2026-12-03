import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Твой десерт",
  },
  description:
    "Торты на заказ на Уктусе. Самовывоз, ул. Рощинская. Бенто за 4 часа без доплаты.",
};

export default function TvoiLayout({ children }: LayoutProps<"/tvoi">) {
  return children;
}
