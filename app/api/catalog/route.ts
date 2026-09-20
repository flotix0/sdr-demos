import { NextResponse } from "next/server";

import {
  createCatalogItem,
  findCatalogItem,
  listCatalog,
  patchCatalogItem,
} from "@/lib/demo/catalog-store";

const BRANDS = new Set([
  "florist",
  "bakery",
  "service",
  "beauty",
  "barber",
  "mamin",
]);

export async function GET(request: Request) {
  const brand = new URL(request.url).searchParams.get("brand") ?? "";
  if (!BRANDS.has(brand)) {
    return NextResponse.json({ error: "unknown brand" }, { status: 400 });
  }

  return NextResponse.json({ items: listCatalog(brand) });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    brand?: string;
    title?: string;
    price?: number;
    blurb?: string;
    detail?: string;
    duration?: string;
  };

  if (!body.brand || !BRANDS.has(body.brand) || !body.title?.trim() || !body.blurb?.trim()) {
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
  });

  return NextResponse.json({ item });
}

export async function PATCH(request: Request) {
  const body = (await request.json()) as {
    brand?: string;
    id?: string;
    available?: boolean;
  };

  if (!body.brand || !BRANDS.has(body.brand) || !body.id || typeof body.available !== "boolean") {
    return NextResponse.json({ error: "invalid patch" }, { status: 400 });
  }

  if (!findCatalogItem(body.brand, body.id)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const item = patchCatalogItem(body.brand, body.id, { available: body.available });
  return NextResponse.json({ item });
}
