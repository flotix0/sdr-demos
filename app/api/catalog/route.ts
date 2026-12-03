import { NextResponse } from "next/server";

import {
  addCategory,
  createCatalogItem,
  findCatalogItem,
  listCatalog,
  listCategories,
  patchCatalogItem,
  removeCategory,
  type CatalogItemPatch,
} from "@/lib/demo/catalog-store";

const BRANDS = new Set([
  "florist",
  "bakery",
  "service",
  "beauty",
  "barber",
  "mamin",
  "galkina",
  "venchik",
  "tvoi",
  "photo",
]);

const MAX_IMAGE_CHARS = 1_400_000;

function parseCatalogImage(value: unknown) {
  if (typeof value !== "string") {
    return undefined;
  }

  const image = value.trim();
  if (image.startsWith("data:image/") && image.length <= MAX_IMAGE_CHARS) {
    return image;
  }
  if (image.startsWith("/demo/") && !image.includes("..")) {
    return image;
  }
  if (/^https:\/\/[^\s]+$/i.test(image) && !image.includes("..")) {
    return image;
  }

  return undefined;
}

function parseCatalogImages(value: unknown) {
  if (!Array.isArray(value)) {
    return undefined;
  }

  const out: string[] = [];
  for (const entry of value) {
    const image = parseCatalogImage(entry);
    if (!image || out.includes(image)) {
      continue;
    }
    out.push(image);
    if (out.length >= 8) {
      break;
    }
  }
  return out;
}

export async function GET(request: Request) {
  const brand = new URL(request.url).searchParams.get("brand") ?? "";
  if (!BRANDS.has(brand)) {
    return NextResponse.json({ error: "unknown brand" }, { status: 400 });
  }

  return NextResponse.json({
    items: listCatalog(brand),
    categories: listCategories(brand),
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    brand?: string;
    title?: string;
    price?: number;
    blurb?: string;
    detail?: string;
    duration?: string;
    category?: string;
    image?: string;
    gallery?: string[];
    addCategory?: string;
    removeCategory?: string;
  };

  if (!body.brand || !BRANDS.has(body.brand)) {
    return NextResponse.json({ error: "invalid item" }, { status: 400 });
  }

  if (typeof body.addCategory === "string") {
    const result = addCategory(body.brand, body.addCategory);
    if (result.error === "empty") {
      return NextResponse.json({ error: "empty category" }, { status: 400 });
    }
    if (result.error === "duplicate") {
      return NextResponse.json(
        { error: "duplicate category", category: result.category },
        { status: 409 }
      );
    }
    return NextResponse.json({
      category: result.category,
      categories: listCategories(body.brand),
    });
  }

  if (typeof body.removeCategory === "string") {
    const result = removeCategory(body.brand, body.removeCategory);
    if (result.error === "empty") {
      return NextResponse.json({ error: "empty category" }, { status: 400 });
    }
    return NextResponse.json({
      category: result.category,
      affected: result.affected,
      categories: listCategories(body.brand),
      items: listCatalog(body.brand),
    });
  }

  if (!body.title?.trim()) {
    return NextResponse.json({ error: "invalid item" }, { status: 400 });
  }

  const price = Number(body.price);
  if (!Number.isFinite(price) || price <= 0) {
    return NextResponse.json({ error: "invalid price" }, { status: 400 });
  }

  const item = createCatalogItem(body.brand, {
    title: body.title.trim(),
    price,
    blurb: body.blurb?.trim() ?? "",
    detail: body.detail?.trim(),
    duration: body.duration?.trim(),
    category: body.category?.trim(),
    image: parseCatalogImage(body.image),
    gallery: parseCatalogImages(body.gallery),
  });

  return NextResponse.json({ item });
}

export async function PATCH(request: Request) {
  const body = (await request.json()) as {
    brand?: string;
    id?: string;
    available?: boolean;
    title?: string;
    price?: number;
    blurb?: string;
    detail?: string;
    duration?: string;
    category?: string;
    image?: string;
    gallery?: string[];
  };

  if (!body.brand || !BRANDS.has(body.brand) || !body.id) {
    return NextResponse.json({ error: "invalid patch" }, { status: 400 });
  }

  if (!findCatalogItem(body.brand, body.id)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const patch: CatalogItemPatch = {};

  if (typeof body.available === "boolean") {
    patch.available = body.available;
  }
  if (typeof body.title === "string" && body.title.trim()) {
    patch.title = body.title.trim();
  }
  if (body.price !== undefined) {
    const price = Number(body.price);
    if (!Number.isFinite(price) || price <= 0) {
      return NextResponse.json({ error: "invalid price" }, { status: 400 });
    }
    patch.price = price;
  }
  if (typeof body.blurb === "string") {
    patch.blurb = body.blurb.trim();
  }
  if (typeof body.detail === "string") {
    patch.detail = body.detail.trim();
  }
  if (typeof body.duration === "string") {
    patch.duration = body.duration.trim();
  }
  if (typeof body.category === "string") {
    patch.category = body.category.trim();
  }

  const image = parseCatalogImage(body.image);
  if (image) {
    patch.image = image;
  }
  if (Array.isArray(body.gallery)) {
    patch.gallery = parseCatalogImages(body.gallery) ?? [];
  }

  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "empty patch" }, { status: 400 });
  }

  const item = patchCatalogItem(body.brand, body.id, patch);
  return NextResponse.json({ item });
}
