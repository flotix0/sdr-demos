import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Шары" },
  description:
    "Шары и фотозоны на заказ в Екатеринбурге. Повод, надпись и доставка в одной заявке.",
};

export default function SharyLayout({ children }: LayoutProps<"/shary">) {
  return children;
}
