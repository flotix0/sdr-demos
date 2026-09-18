"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDemoCatalog } from "@/components/demo/use-demo-catalog";

interface DemoCatalogAdminProps {
  brand: string;
  noun: string;
  showDuration?: boolean;
}

export function DemoCatalogAdmin({
  brand,
  noun,
  showDuration = false,
}: DemoCatalogAdminProps) {
  const { items, refresh } = useDemoCatalog(brand);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [blurb, setBlurb] = useState("");
  const [detail, setDetail] = useState("");
  const [duration, setDuration] = useState("");
  const [pending, setPending] = useState(false);

  async function addItem(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || !blurb.trim() || !price.trim()) {
      toast.error("Название, цена и короткое описание обязательны");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/catalog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand,
          title: title.trim(),
          price: Number(price),
          blurb: blurb.trim(),
          detail: detail.trim(),
          duration: duration.trim(),
        }),
      });
      if (!response.ok) {
        throw new Error("fail");
      }
      toast.success("Позиция уже на витрине");
      setTitle("");
      setPrice("");
      setBlurb("");
      setDetail("");
      setDuration("");
      await refresh();
    } catch {
      toast.error("Не удалось добавить");
    } finally {
      setPending(false);
    }
  }

  async function setAvailable(id: string, available: boolean) {
    await fetch("/api/catalog", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ brand, id, available }),
    });
    await refresh();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-foreground/55">Витрина</p>
        <h2 className="font-heading text-3xl font-semibold">
          {noun} на сайте
        </h2>
        <p className="mt-2 max-w-xl text-sm text-foreground/60">
          Скрытая позиция пропадает с витрины. Новая появляется сразу — фото
          пока общее, на бою вставят свои.
        </p>
      </div>

      <form
        onSubmit={addItem}
        className="grid gap-3 rounded-3xl border border-foreground/10 bg-card p-5 md:grid-cols-2"
      >
        <div className="space-y-1">
          <Label htmlFor={`${brand}-new-title`}>Название</Label>
          <Input
            id={`${brand}-new-title`}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder={showDuration ? "Маникюр без покрытия" : "Розы 25 шт"}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor={`${brand}-new-price`}>Цена, ₽</Label>
          <Input
            id={`${brand}-new-price`}
            inputMode="numeric"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="1500"
          />
        </div>
        {showDuration ? (
          <div className="space-y-1">
            <Label htmlFor={`${brand}-new-duration`}>Длительность</Label>
            <Input
              id={`${brand}-new-duration`}
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
              placeholder="45 мин"
            />
          </div>
        ) : null}
        <div className={`space-y-1 ${showDuration ? "" : "md:col-span-2"}`}>
          <Label htmlFor={`${brand}-new-blurb`}>Коротко на карточке</Label>
          <Input
            id={`${brand}-new-blurb`}
            value={blurb}
            onChange={(event) => setBlurb(event.target.value)}
            placeholder="Одна фраза для витрины"
          />
        </div>
        <div className="space-y-1 md:col-span-2">
          <Label htmlFor={`${brand}-new-detail`}>Описание внутри карточки</Label>
          <Textarea
            id={`${brand}-new-detail`}
            value={detail}
            onChange={(event) => setDetail(event.target.value)}
            placeholder="Что входит, сколько ждать, как забрать"
          />
        </div>
        <div className="md:col-span-2">
          <Button type="submit" disabled={pending} className="bg-accent text-accent-foreground">
            {pending ? "Добавляем…" : `Добавить ${noun.toLowerCase()}`}
          </Button>
        </div>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <Card key={item.id} className="border-foreground/10 bg-card py-0">
            <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold">
                  {item.title}
                  {item.available === false ? (
                    <span className="ml-2 text-xs font-normal text-foreground/45">
                      скрыто
                    </span>
                  ) : null}
                </p>
                <p className="text-sm text-foreground/60">
                  {item.price.toLocaleString("ru-RU")} ₽
                  {item.duration ? ` · ${item.duration}` : ""}
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  void setAvailable(item.id, item.available === false)
                }
              >
                {item.available === false ? "Показать" : "Скрыть с витрины"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
