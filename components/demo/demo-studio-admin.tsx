"use client";

import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";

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

function DemoStudioAdminInner({
  brand,
  leadsTitle,
  emptyText,
  catalogNoun,
  showDuration = false,
  statusLabels,
}: DemoStudioAdminProps) {
  const pathname = usePathname();
  const params = useSearchParams();
  const tab = params.get("tab") === "catalog" ? "catalog" : "leads";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ["leads", "Заявки"],
            ["catalog", "Витрина"],
          ] as const
        ).map(([id, label]) => (
          <a
            key={id}
            href={id === "leads" ? pathname : `${pathname}?tab=catalog`}
            className={cn(
              "border px-4 py-2 text-sm transition",
              tab === id
                ? "border-accent bg-accent text-accent-foreground"
                : "border-foreground/15 hover:border-accent/50"
            )}
          >
            {label}
          </a>
        ))}
        <a
          href={`/${brand}`}
          className="ml-auto border border-foreground/15 px-4 py-2 text-sm hover:border-accent/50"
        >
          На сайт
        </a>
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
          editId={params.get("edit")}
        />
      )}
    </div>
  );
}

export function DemoStudioAdmin(props: DemoStudioAdminProps) {
  return (
    <Suspense fallback={null}>
      <DemoStudioAdminInner {...props} />
    </Suspense>
  );
}
