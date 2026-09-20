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
const extraCategories = new Map<string, string[]>();

function uniqueNames(names: string[]): string[] {
  const result: string[] = [];
  for (const raw of names) {
    const name = raw.trim();
    if (!name) {
      continue;
    }
    if (result.some((item) => item.toLowerCase() === name.toLowerCase())) {
      continue;
    }
    result.push(name);
  }
  return result;
}

export function listCategories(brand: string): string[] {
  const fromItems = listCatalog(brand).map((item) => item.category ?? "");
  const extras = extraCategories.get(brand) ?? [];
  return uniqueNames([...fromItems, ...extras]);
}

export function resolveCategory(brand: string, raw?: string) {
  const name = raw?.trim();
  if (!name) {
    return undefined;
  }
  return listCategories(brand).find(
    (item) => item.toLowerCase() === name.toLowerCase()
  );
}

export function addCategory(brand: string, raw: string) {
  const name = raw.trim().replace(/\s+/g, " ");
  if (!name) {
    return { error: "empty" as const };
  }

  const existing = listCategories(brand).find(
    (item) => item.toLowerCase() === name.toLowerCase()
  );
  if (existing) {
    return { error: "duplicate" as const, category: existing };
  }

  extraCategories.set(brand, [...(extraCategories.get(brand) ?? []), name]);
  return { category: name };
}

function cloneItems(items: DemoCatalogItem[]): DemoCatalogItem[] {
  return items.map((item) => ({ ...item, available: item.available !== false }));
}

export function listCatalog(brand: string): DemoCatalogItem[] {
  if (!catalogs.has(brand)) {
    catalogs.set(brand, cloneItems(SEEDS[brand] ?? []));
  } else if (brand === "mamin") {
    const current = catalogs.get(brand) ?? [];
    const have = new Set(current.map((item) => item.id));
    const missing = cloneItems(SEEDS.mamin).filter((item) => !have.has(item.id));
    if (missing.length) {
      catalogs.set(brand, [...current, ...missing]);
    }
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
    category: resolveCategory(brand, input.category),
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
    const nextItem = { ...item, ...patch };
    if (patch.category !== undefined) {
      nextItem.category = resolveCategory(brand, patch.category);
    }
    updated = nextItem;
    return updated;
  });
  catalogs.set(brand, next);
  return updated;
}
