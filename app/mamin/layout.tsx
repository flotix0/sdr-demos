import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Мамин торт",
  },
  description:
    "Торты на заказ в Екатеринбурге. Самовывоз: Горный Щит и Солнечный. Заказ за 3-5 дней.",
};

export default function MaminLayout({ children }: LayoutProps<"/mamin">) {
  return children;
}
