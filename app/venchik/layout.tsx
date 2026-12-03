import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Венчик",
  },
  description:
    "Торты на заказ с домашней кухни в Екатеринбурге. Вес, начинка и дата в одной заявке. Самовывоз после брони.",
};

export default function VenchikLayout({ children }: LayoutProps<"/venchik">) {
  return children;
}
