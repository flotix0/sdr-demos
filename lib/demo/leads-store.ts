import {
  type DemoLead,
  type DemoLeadStatus,
} from "@/lib/demo/leads";

/** Память процесса: на ноуте телефон клиента и админка видят одни заявки. */
const byBrand = new Map<string, DemoLead[]>();

export function listDemoLeads(brand: string): DemoLead[] {
  return byBrand.get(brand) ?? [];
}

export function createDemoLead(
  brand: string,
  lead: Omit<DemoLead, "id" | "createdAt" | "status">
): DemoLead {
  const next: DemoLead = {
    ...lead,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  byBrand.set(brand, [next, ...(byBrand.get(brand) ?? [])]);
  return next;
}

export function patchDemoLeadStatus(
  brand: string,
  id: string,
  status: DemoLeadStatus
): DemoLead | null {
  const list = byBrand.get(brand) ?? [];
  let updated: DemoLead | null = null;
  const next = list.map((lead) => {
    if (lead.id !== id) {
      return lead;
    }
    updated = { ...lead, status };
    return updated;
  });
  byBrand.set(brand, next);
  return updated;
}
