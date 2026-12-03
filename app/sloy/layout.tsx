import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Слой, пескоструй и порошок Екатеринбург",
  },
  description:
    "Пескоструй и порошковая окраска в Екатеринбурге. Заявка: фото детали, цвет RAL, дата. Цех на Химмаше, без витрины с улицы.",
};

export default function SloyLayout({ children }: LayoutProps<"/sloy">) {
  return children;
}
