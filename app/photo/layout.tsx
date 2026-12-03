import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Кадр, фотограф Екатеринбург",
  },
  description:
    "Свадьба, love story и семья в Екатеринбурге. Пакеты по часам: сколько фото, превью, что не входит. Дата в заявке, бронь после предоплаты.",
};

export default function PhotoLayout({ children }: LayoutProps<"/photo">) {
  return children;
}
