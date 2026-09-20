"use client";

import { useCallback, useEffect, useState } from "react";

import type { DemoCatalogItem } from "@/lib/demo/catalog";

export function useDemoCatalog(brand: string) {
  const [items, setItems] = useState<DemoCatalogItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const refresh = useCallback(async () => {
    const response = await fetch(`/api/catalog?brand=${brand}`);
    if (!response.ok) {
      return;
    }
    const data = (await response.json()) as {
      items: DemoCatalogItem[];
      categories?: string[];
    };
    setItems(data.items ?? []);
    setCategories(data.categories ?? []);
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
