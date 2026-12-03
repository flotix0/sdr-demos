"use client";

import { useCallback, useEffect, useState } from "react";

import {
  barberProducts,
  bakeryProducts,
  beautyProducts,
  floristProducts,
  galkinaProducts,
  maminProducts,
  venchikProducts,
  tvoiProducts,
  photoProducts,
  serviceItems,
  type DemoCatalogItem,
} from "@/lib/demo/catalog";

const SEEDS: Record<string, DemoCatalogItem[]> = {
  florist: floristProducts,
  bakery: bakeryProducts,
  mamin: maminProducts,
  galkina: galkinaProducts,
  venchik: venchikProducts,
  tvoi: tvoiProducts,
  photo: photoProducts,
  beauty: beautyProducts,
  barber: barberProducts,
  service: serviceItems,
};

function categoriesFrom(items: DemoCatalogItem[]) {
  const names: string[] = [];
  for (const item of items) {
    const name = item.category?.trim();
    if (!name || names.includes(name)) {
      continue;
    }
    names.push(name);
  }
  return names;
}

export function useDemoCatalog(
  brand: string,
  initialItems?: DemoCatalogItem[]
) {
  const [items, setItems] = useState<DemoCatalogItem[]>(
    () =>
      initialItems && initialItems.length > 0
        ? initialItems
        : (SEEDS[brand] ?? [])
  );
  const [categories, setCategories] = useState<string[]>(() =>
    categoriesFrom(
      initialItems && initialItems.length > 0
        ? initialItems
        : (SEEDS[brand] ?? [])
    )
  );

  const refresh = useCallback(async () => {
    try {
      const response = await fetch(`/api/catalog?brand=${brand}`);
      if (!response.ok) {
        return;
      }
      const data = (await response.json()) as {
        items: DemoCatalogItem[];
        categories?: string[];
      };
      if (Array.isArray(data.items) && data.items.length > 0) {
        setItems(data.items);
      }
      setCategories(data.categories ?? []);
    } catch {
      // Витрина уже из сида. Если API через туннель не открылся, карточки остаются.
    }
  }, [brand]);

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => {
      void refresh();
    }, 2500);
    return () => window.clearInterval(timer);
  }, [refresh]);

  return {
    items,
    categories,
    visible: items.filter((item) => item.available !== false),
    refresh,
  };
}
