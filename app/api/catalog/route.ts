import { NextResponse } from "next/server";

import {
  addCategory,
  createCatalogItem,
  findCatalogItem,
  listCatalog,
  listCategories,
  patchCatalogItem,
  type CatalogItemPatch,
} from "@/lib/demo/catalog-store";

const BRANDS = new Set([
  "florist",
  "bakery",
  "service",
  "beauty",
  "barber",
  "mamin",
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

  return undefined;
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
    addCategory?: string;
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

  if (!body.title?.trim() || !body.blurb?.trim()) {
    return NextResponse.json({ error: "invalid item" }, { status: 400 });
  }

  const price = Number(body.price);
  if (!Number.isFinite(price) || price <= 0) {
    return NextResponse.json({ error: "invalid price" }, { status: 400 });
  }

  const item = createCatalogItem(body.brand, {
    title: body.title.trim(),
    price,
    blurb: body.blurb.trim(),
    detail: body.detail?.trim(),
    duration: body.duration?.trim(),
    category: body.category?.trim(),
    image: parseCatalogImage(body.image),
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

  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "empty patch" }, { status: 400 });
  }

  const item = patchCatalogItem(body.brand, body.id, patch);
  return NextResponse.json({ item });
}
