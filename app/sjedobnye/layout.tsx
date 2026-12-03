import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Съедобные букеты" },
  description:
    "Съедобные букеты на заказ в Екатеринбурге. Повод, открытка и доставка в одной заявке.",
};

export default function SjedobnyeLayout({
  children,
}: LayoutProps<"/sjedobnye">) {
  return children;
}
