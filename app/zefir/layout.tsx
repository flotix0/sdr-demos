import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Зефир" },
  description:
    "Букеты из зефира на заказ в Екатеринбурге. Повод, открытка и доставка в одной заявке.",
};

export default function ZefirLayout({ children }: LayoutProps<"/zefir">) {
  return children;
}
