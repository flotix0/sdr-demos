import { NextResponse } from "next/server";

import {
  createDemoLead,
  listDemoLeads,
  patchDemoLeadStatus,
} from "@/lib/demo/leads-store";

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

  return NextResponse.json({ leads: listDemoLeads(brand) });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    brand?: string;
    name?: string;
    phone?: string;
    summary?: string;
  };

  if (!body.brand || !BRANDS.has(body.brand)) {
    return NextResponse.json({ error: "unknown brand" }, { status: 400 });
  }

  if (!body.name?.trim() || !body.phone?.trim() || !body.summary?.trim()) {
    return NextResponse.json({ error: "invalid lead" }, { status: 400 });
  }

  const lead = createDemoLead(body.brand, {
    name: body.name.trim(),
    phone: body.phone.trim(),
    summary: body.summary.trim(),
  });

  return NextResponse.json({ lead });
}

export async function PATCH(request: Request) {
  const body = (await request.json()) as {
    brand?: string;
    id?: string;
    status?: "new" | "in_progress" | "done";
  };

  if (!body.brand || !BRANDS.has(body.brand) || !body.id || !body.status) {
    return NextResponse.json({ error: "invalid patch" }, { status: 400 });
  }

  const lead = patchDemoLeadStatus(body.brand, body.id, body.status);
  if (!lead) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  return NextResponse.json({ lead });
}
