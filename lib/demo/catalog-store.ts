import {
  barberProducts,
  bakeryProducts,
  maminProducts,
  beautyProducts,
  floristProducts,
  serviceItems,
  type DemoCatalogItem,
} from "@/lib/demo/catalog";

const SEEDS: Record<string, DemoCatalogItem[]> = {
  florist: floristProducts,
  bakery: bakeryProducts,
  mamin: maminProducts,
  beauty: beautyProducts,
  barber: barberProducts,
  service: serviceItems.map((item) => ({
    id: item.id,
    title: item.title,
    price: item.priceFrom,
    blurb: item.blurb,
    detail: item.blurb,
    image: item.image,
    duration: item.minutes,
    available: true,
  })),
};

const catalogs = new Map<string, DemoCatalogItem[]>();

function cloneItems(items: DemoCatalogItem[]): DemoCatalogItem[] {
  return items.map((item) => ({ ...item, available: item.available !== false }));
}

export function listCatalog(brand: string): DemoCatalogItem[] {
  if (!catalogs.has(brand)) {
    catalogs.set(brand, cloneItems(SEEDS[brand] ?? []));
  }
  return catalogs.get(brand) ?? [];
}

export function listVisibleCatalog(brand: string): DemoCatalogItem[] {
  return listCatalog(brand).filter((item) => item.available !== false);
}

export function findCatalogItem(brand: string, id: string) {
  return listCatalog(brand).find((item) => item.id === id);
}

export function createCatalogItem(
  brand: string,
  input: {
    title: string;
    price: number;
    blurb: string;
    detail?: string;
    duration?: string;
    category?: string;
    image?: string;
  }
): DemoCatalogItem {
  const current = listCatalog(brand);
  const fallbackImage = current[0]?.image ?? "/demo/florist/roses.jpg";
  const item: DemoCatalogItem = {
    id: `new-${Date.now().toString(36)}`,
    title: input.title,
    price: input.price,
    blurb: input.blurb,
    detail: input.detail?.trim() || input.blurb,
    duration: input.duration,
    category: input.category,
    image: input.image || fallbackImage,
    badge: "Новое",
    available: true,
  };
  catalogs.set(brand, [item, ...current]);
  return item;
}

export type CatalogItemPatch = Partial<
  Pick<
    DemoCatalogItem,
    | "available"
    | "title"
    | "price"
    | "blurb"
    | "detail"
    | "duration"
    | "category"
    | "image"
  >
>;

export function patchCatalogItem(
  brand: string,
  id: string,
  patch: CatalogItemPatch
): DemoCatalogItem | null {
  const current = listCatalog(brand);
  let updated: DemoCatalogItem | null = null;
  const next = current.map((item) => {
    if (item.id !== id) {
      return item;
    }
    updated = { ...item, ...patch };
    return updated;
  });
  catalogs.set(brand, next);
  return updated;
}
