import fs from "node:fs";
import path from "node:path";

import {
  barberProducts,
  bakeryProducts,
  maminProducts,
  galkinaProducts,
  venchikProducts,
  tvoiProducts,
  photoProducts,
  beautyProducts,
  floristProducts,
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

type CatalogMemory = {
  catalogs: Map<string, DemoCatalogItem[]>;
  extraCategories: Map<string, string[]>;
  deletedCategories: Map<string, string[]>;
  hydrated: Set<string>;
};

const globalForCatalog = globalThis as typeof globalThis & {
  __sdrCatalog?: CatalogMemory;
};

const memory: CatalogMemory = globalForCatalog.__sdrCatalog ?? {
  catalogs: new Map(),
  extraCategories: new Map(),
  deletedCategories: new Map(),
  hydrated: new Set(),
};
memory.hydrated ??= new Set();
globalForCatalog.__sdrCatalog = memory;

const catalogs = memory.catalogs;
const extraCategories = memory.extraCategories;
const deletedCategories = memory.deletedCategories;

const DATA_DIR = path.join(process.cwd(), ".data");

function persistPath(brand: string) {
  return path.join(DATA_DIR, `catalog-${brand}.json`);
}

function loadPersisted(brand: string): {
  items?: DemoCatalogItem[];
  extraCategories?: string[];
  deletedCategories?: string[];
} | null {
  try {
    const raw = fs.readFileSync(persistPath(brand), "utf8");
    const parsed = JSON.parse(raw) as {
      items?: DemoCatalogItem[];
      extraCategories?: string[];
      deletedCategories?: string[];
    };
    if (!Array.isArray(parsed.items) || parsed.items.length === 0) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function persistBrand(brand: string) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(
      persistPath(brand),
      JSON.stringify({
        items: catalogs.get(brand) ?? [],
        extraCategories: extraCategories.get(brand) ?? [],
        deletedCategories: deletedCategories.get(brand) ?? [],
      })
    );
  } catch {
    // Демо. Если диск недоступен, витрина остаётся в памяти.
  }
}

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
  const deleted = new Set(
    (deletedCategories.get(brand) ?? []).map((item) => item.toLowerCase())
  );
  const fromItems = listCatalog(brand).map((item) => item.category ?? "");
  const extras = extraCategories.get(brand) ?? [];
  return uniqueNames([...fromItems, ...extras]).filter(
    (name) => !deleted.has(name.toLowerCase())
  );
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
  deletedCategories.set(
    brand,
    (deletedCategories.get(brand) ?? []).filter(
      (item) => item.toLowerCase() !== name.toLowerCase()
    )
  );
  persistBrand(brand);
  return { category: name };
}

export function removeCategory(brand: string, raw: string) {
  const name = raw.trim().replace(/\s+/g, " ");
  if (!name) {
    return { error: "empty" as const };
  }

  const resolved =
    listCategories(brand).find(
      (item) => item.toLowerCase() === name.toLowerCase()
    ) ?? name;

  extraCategories.set(
    brand,
    (extraCategories.get(brand) ?? []).filter(
      (item) => item.toLowerCase() !== resolved.toLowerCase()
    )
  );
  deletedCategories.set(
    brand,
    uniqueNames([...(deletedCategories.get(brand) ?? []), resolved])
  );

  const current = listCatalog(brand);
  const affected = current.filter(
    (item) => item.category?.toLowerCase() === resolved.toLowerCase()
  ).length;
  catalogs.set(
    brand,
    current.map((item) =>
      item.category?.toLowerCase() === resolved.toLowerCase()
        ? { ...item, category: undefined }
        : item
    )
  );
  persistBrand(brand);

  return { category: resolved, affected };
}

function cloneItems(items: DemoCatalogItem[]): DemoCatalogItem[] {
  return items.map((item) => ({ ...item, available: item.available !== false }));
}

function photoCount(item: DemoCatalogItem) {
  return [item.image, ...(item.gallery ?? [])].filter(Boolean).length;
}

function overlayPersisted(brand: string) {
  const persisted = loadPersisted(brand);
  if (!persisted?.items?.length) {
    return;
  }
  const savedById = new Map(persisted.items.map((item) => [item.id, item]));
  const current = catalogs.get(brand) ?? [];
  let changed = false;
  const next = current.map((item) => {
    const saved = savedById.get(item.id);
    if (!saved || photoCount(saved) <= photoCount(item)) {
      return item;
    }
    changed = true;
    return {
      ...item,
      image: saved.image || item.image,
      gallery: saved.gallery ?? [],
    };
  });
  if (changed) {
    catalogs.set(brand, next);
  }
  if (persisted.extraCategories?.length && !extraCategories.get(brand)?.length) {
    extraCategories.set(brand, persisted.extraCategories);
  }
  if (
    persisted.deletedCategories?.length &&
    !deletedCategories.get(brand)?.length
  ) {
    deletedCategories.set(brand, persisted.deletedCategories);
  }
}

export function listCatalog(brand: string): DemoCatalogItem[] {
  if (!catalogs.has(brand)) {
    const persisted = loadPersisted(brand);
    if (persisted?.items?.length) {
      catalogs.set(brand, cloneItems(persisted.items));
      extraCategories.set(brand, persisted.extraCategories ?? []);
      deletedCategories.set(brand, persisted.deletedCategories ?? []);
    } else {
      catalogs.set(brand, cloneItems(SEEDS[brand] ?? []));
    }
    memory.hydrated.add(brand);
  } else if (!memory.hydrated.has(brand)) {
    overlayPersisted(brand);
    memory.hydrated.add(brand);
  } else if (
    brand === "mamin" ||
    brand === "galkina" ||
    brand === "venchik" ||
    brand === "tvoi" ||
    brand === "photo"
  ) {
    const current = catalogs.get(brand) ?? [];
    const have = new Set(current.map((item) => item.id));
    const missing = cloneItems(SEEDS[brand] ?? []).filter(
      (item) => !have.has(item.id)
    );
    if (missing.length > 0) {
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
    gallery?: string[];
  }
): DemoCatalogItem {
  const current = listCatalog(brand);
  const fallbackImage = current[0]?.image ?? "/demo/florist/roses.jpg";
  const extra = (input.gallery ?? []).filter(
    (src) => src && src !== input.image
  );
  const item: DemoCatalogItem = {
    id: `new-${Date.now().toString(36)}`,
    title: input.title,
    price: input.price,
    blurb: input.blurb,
    detail: input.detail?.trim() || input.blurb,
    duration: input.duration,
    category:
      resolveCategory(brand, input.category) ??
      (input.category?.trim() || undefined),
    image: input.image || fallbackImage,
    gallery: extra,
    badge: "Новое",
    available: true,
  };
  catalogs.set(brand, [item, ...current]);
  persistBrand(brand);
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
    | "gallery"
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
      nextItem.category =
        resolveCategory(brand, patch.category) ??
        (patch.category.trim() || undefined);
    }
    if (patch.gallery !== undefined) {
      nextItem.gallery = patch.gallery.filter(
        (src) => src && src !== nextItem.image
      );
    }
    updated = nextItem;
    return updated;
  });
  catalogs.set(brand, next);
  persistBrand(brand);
  return updated;
}
