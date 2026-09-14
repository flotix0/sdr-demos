"use client";

import { useCallback, useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { type DemoLead, type DemoLeadStatus } from "@/lib/demo/leads";

const STATUS_LABEL: Record<DemoLeadStatus, string> = {
  new: "Новая",
  in_progress: "В работе",
  done: "Готово",
};

interface DemoLeadsAdminProps {
  brand: string;
  title: string;
  emptyText: string;
}

/** Заявки с витрины: общий сервер ноута, не localStorage телефона. */
export function DemoLeadsAdmin({
  brand,
  title,
  emptyText,
}: DemoLeadsAdminProps) {
  const [leads, setLeads] = useState<DemoLead[]>([]);

  const refresh = useCallback(async () => {
    const response = await fetch(`/api/leads?brand=${brand}`);
    if (!response.ok) {
      return;
    }
    const data = (await response.json()) as { leads: DemoLead[] };
    setLeads(data.leads);
  }, [brand]);

  useEffect(() => {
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

  return (
    <div className="space-y-4">
      <h1 className="font-heading text-3xl font-semibold">{title}</h1>
      <p className="text-sm text-secondary/70">
        Оформите заказ на телефоне клиента, эта страница сама подтянет заявку.
      </p>
      {leads.length === 0 ? (
        <p className="text-secondary/70">{emptyText}</p>
      ) : (
        <div className="space-y-3">
          {leads.map((lead) => (
            <Card key={lead.id}>
              <CardContent className="space-y-3 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{lead.name}</p>
                  <Badge className="bg-accent text-white">
                    {STATUS_LABEL[lead.status]}
                  </Badge>
                </div>
                <p className="text-sm">{lead.phone}</p>
                <p className="text-sm text-secondary/80">{lead.summary}</p>
                <p className="text-xs text-secondary/50">
                  {new Date(lead.createdAt).toLocaleString("ru-RU")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(STATUS_LABEL) as DemoLeadStatus[]).map(
                    (status) => (
                      <Button
                        key={status}
                        size="sm"
                        variant={lead.status === status ? "secondary" : "outline"}
                        onClick={() => void setStatus(lead.id, status)}
                      >
                        {STATUS_LABEL[status]}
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
