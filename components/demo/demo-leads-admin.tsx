"use client";

import { useCallback, useEffect, useState } from "react";
import { Phone } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { type DemoLead, type DemoLeadStatus } from "@/lib/demo/leads";
import { leadSummaryFields } from "@/lib/demo/lead-summary";

const STATUS_LABEL: Record<DemoLeadStatus, string> = {
  new: "Новая",
  in_progress: "В работе",
  done: "Готово",
};

const STATUS_CLASS: Record<DemoLeadStatus, string> = {
  new: "bg-amber-500 text-white",
  in_progress: "bg-accent text-accent-foreground",
  done: "bg-foreground/20 text-foreground",
};

interface DemoLeadsAdminProps {
  brand: string;
  title: string;
  emptyText: string;
  statusLabels?: Record<DemoLeadStatus, string>;
  kicker?: string;
  imageAlt?: string;
  initialLeads?: DemoLead[];
}

export function DemoLeadsAdmin({
  brand,
  title,
  emptyText,
  statusLabels = STATUS_LABEL,
  kicker = "Кабинет мастера",
  imageAlt = "Картинка оформления",
  initialLeads = [],
}: DemoLeadsAdminProps) {
  const [leads, setLeads] = useState<DemoLead[]>(initialLeads);
  const [showTime, setShowTime] = useState(false);

  const refresh = useCallback(async () => {
    const response = await fetch(`/api/leads?brand=${brand}`);
    if (!response.ok) {
      return;
    }
    const data = (await response.json()) as { leads: DemoLead[] };
    setLeads(data.leads);
  }, [brand]);

  useEffect(() => {
    setShowTime(true);
    void refresh();
    const timer = window.setInterval(() => {
      void refresh();
    }, 2000);
    return () => window.clearInterval(timer);
  }, [refresh]);

  async function setStatus(id: string, status: DemoLeadStatus) {
    await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ brand, id, status }),
    });
    await refresh();
  }

  const newCount = leads.filter((lead) => lead.status === "new").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          {kicker ? (
            <p className="text-sm text-foreground/55">{kicker}</p>
          ) : null}
          <h1 className="font-heading text-3xl font-semibold">{title}</h1>
        </div>
        <div className="rounded-2xl border border-foreground/10 bg-background px-4 py-3 text-sm">
          <p className="text-foreground/55">Новых</p>
          <p className="font-heading text-2xl font-semibold">{newCount}</p>
        </div>
      </div>
      {leads.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-foreground/20 bg-background/60 px-6 py-16 text-center">
          <p className="font-heading text-xl">Пока тихо</p>
          <p className="mx-auto mt-2 max-w-md text-foreground/60">{emptyText}</p>
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {leads.map((lead) => (
            <Card key={lead.id} className="border-foreground/10 bg-card py-0">
              <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-start md:justify-between">
                <div className="flex gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/15 font-heading text-lg font-semibold text-accent">
                    {lead.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold">{lead.name}</p>
                      <Badge className={STATUS_CLASS[lead.status]}>
                        {statusLabels[lead.status]}
                      </Badge>
                    </div>
                    <a
                      href={`tel:${lead.phone}`}
                      className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
                    >
                      <Phone className="size-3.5" />
                      {lead.phone}
                    </a>
                    <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
                      {leadSummaryFields(lead.summary).map((field, index) => (
                        <div key={`${field.label}-${index}`} className="contents">
                          <dt className="text-foreground/45">{field.label}</dt>
                          <dd className="text-foreground/80">{field.value}</dd>
                        </div>
                      ))}
                    </dl>
                    {lead.image ? (
                      <img
                        src={lead.image}
                        alt={imageAlt}
                        className="mt-2 h-36 w-36 border border-foreground/15 object-cover"
                      />
                    ) : null}
                    {showTime ? (
                      <p className="text-xs text-foreground/45">
                        {new Date(lead.createdAt).toLocaleString("ru-RU", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    ) : null}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {(Object.keys(STATUS_LABEL) as DemoLeadStatus[]).map(
                    (status) => (
                      <Button
                        key={status}
                        size="sm"
                        variant={lead.status === status ? "secondary" : "outline"}
                        onClick={() => void setStatus(lead.id, status)}
                      >
                        {statusLabels[status]}
                      </Button>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
