"use client";

import { useState } from "react";

import { DemoCatalogAdmin } from "@/components/demo/demo-catalog-admin";
import { DemoLeadsAdmin } from "@/components/demo/demo-leads-admin";
import { cn } from "@/lib/utils";
import type { DemoLeadStatus } from "@/lib/demo/leads";

interface DemoStudioAdminProps {
  brand: string;
  leadsTitle: string;
  emptyText: string;
  catalogNoun: string;
  showDuration?: boolean;
  statusLabels?: Record<DemoLeadStatus, string>;
}

export function DemoStudioAdmin({
  brand,
  leadsTitle,
  emptyText,
  catalogNoun,
  showDuration = false,
  statusLabels,
}: DemoStudioAdminProps) {
  const [tab, setTab] = useState<"leads" | "catalog">("leads");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["leads", "Заявки"],
            ["catalog", "Витрина"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "border px-4 py-2 text-sm transition",
              tab === id
                ? "border-accent bg-accent text-accent-foreground"
                : "border-foreground/15 hover:border-accent/50"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "leads" ? (
        <DemoLeadsAdmin
          brand={brand}
          title={leadsTitle}
          emptyText={emptyText}
          statusLabels={statusLabels}
        />
      ) : (
        <DemoCatalogAdmin
          brand={brand}
          noun={catalogNoun}
          showDuration={showDuration}
        />
      )}
    </div>
  );
}
