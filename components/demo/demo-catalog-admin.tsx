"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDemoCatalog } from "@/components/demo/use-demo-catalog";
import type { DemoCatalogItem } from "@/lib/demo/catalog";

interface DemoCatalogAdminProps {
  brand: string;
  noun: string;
  showDuration?: boolean;
}

type CatalogDraft = {
  title: string;
  price: string;
  blurb: string;
  detail: string;
  duration: string;
  category: string;
  image: string;
};

const EMPTY_DRAFT: CatalogDraft = {
  title: "",
  price: "",
  blurb: "",
  detail: "",
  duration: "",
  category: "",
  image: "",
};

function draftFromItem(item: DemoCatalogItem): CatalogDraft {
  return {
    title: item.title,
    price: String(item.price),
    blurb: item.blurb,
    detail: item.detail,
    duration: item.duration ?? "",
    category: item.category ?? "",
    image: item.image,
  };
}

async function compressCatalogPhoto(file: File) {
  if (!file.type.startsWith("image/")) {
    throw new Error("not image");
  }

  const bitmap = await createImageBitmap(file);
  const max = 1200;
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("canvas");
  }
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.72);
}

function PhotoPicker({
  id,
  value,
  onChange,
  label,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  async function onPick(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }

    try {
      onChange(await compressCatalogPhoto(file));
    } catch {
      toast.error("Нужна картинка: jpg, png или фото с телефона");
    }
  }

  return (
    <div className="space-y-1">
      <Label htmlFor={id}>{label}</Label>
      <label
        htmlFor={id}
        className="relative flex aspect-[4/5] w-full cursor-pointer overflow-hidden border border-dashed border-foreground/25 bg-background"
      >
        {value ? (
          <img src={value} alt="" className="size-full object-cover" />
        ) : (
          <span className="m-auto px-3 text-center text-sm text-foreground/50">
            Нажмите, чтобы добавить фото
          </span>
        )}
      </label>
      <input
        id={id}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => void onPick(event)}
      />
    </div>
  );
}

function CatalogFields({
  brand,
  draft,
  onChange,
  showDuration,
  idPrefix,
}: {
  brand: string;
  draft: CatalogDraft;
  onChange: (draft: CatalogDraft) => void;
  showDuration: boolean;
  idPrefix: string;
}) {
  function set<K extends keyof CatalogDraft>(key: K, value: CatalogDraft[K]) {
    onChange({ ...draft, [key]: value });
  }

  return (
    <div className="grid gap-4 md:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)]">
      <PhotoPicker
        id={`${idPrefix}-photo`}
        value={draft.image}
        onChange={(image) => set("image", image)}
        label={brand === "mamin" || brand === "bakery" ? "Фото торта" : "Фото"}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor={`${idPrefix}-title`}>Название</Label>
          <Input
            id={`${idPrefix}-title`}
            value={draft.title}
            onChange={(event) => set("title", event.target.value)}
            placeholder={showDuration ? "Маникюр без покрытия" : "Детский торт"}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor={`${idPrefix}-price`}>Цена, ₽</Label>
          <Input
            id={`${idPrefix}-price`}
            inputMode="numeric"
            value={draft.price}
            onChange={(event) => set("price", event.target.value)}
            placeholder="1700"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor={`${idPrefix}-category`}>Категория</Label>
          <Input
            id={`${idPrefix}-category`}
            value={draft.category}
            onChange={(event) => set("category", event.target.value)}
            placeholder={brand === "mamin" ? "Детские" : "Раздел на витрине"}
          />
        </div>
        {showDuration ? (
          <div className="space-y-1">
            <Label htmlFor={`${idPrefix}-duration`}>Длительность</Label>
            <Input
              id={`${idPrefix}-duration`}
              value={draft.duration}
              onChange={(event) => set("duration", event.target.value)}
              placeholder="45 мин"
            />
          </div>
        ) : null}
        <div className={`space-y-1 ${showDuration ? "" : "sm:col-span-2"}`}>
          <Label htmlFor={`${idPrefix}-blurb`}>Коротко на карточке</Label>
          <Input
            id={`${idPrefix}-blurb`}
            value={draft.blurb}
            onChange={(event) => set("blurb", event.target.value)}
            placeholder="Одна фраза для витрины"
          />
        </div>
        <div className="space-y-1 sm:col-span-2">
          <Label htmlFor={`${idPrefix}-detail`}>Описание внутри карточки</Label>
          <Textarea
            id={`${idPrefix}-detail`}
            value={draft.detail}
            onChange={(event) => set("detail", event.target.value)}
            placeholder="Что входит, сколько ждать, как забрать"
          />
        </div>
      </div>
    </div>
  );
}

export function DemoCatalogAdmin({
  brand,
  noun,
  showDuration = false,
}: DemoCatalogAdminProps) {
  const { items, refresh } = useDemoCatalog(brand);
  const [draft, setDraft] = useState<CatalogDraft>(EMPTY_DRAFT);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<CatalogDraft>(EMPTY_DRAFT);
  const [pending, setPending] = useState(false);

  async function addItem(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.title.trim() || !draft.blurb.trim() || !draft.price.trim()) {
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
          title: draft.title.trim(),
          price: Number(draft.price),
          blurb: draft.blurb.trim(),
          detail: draft.detail.trim(),
          duration: draft.duration.trim(),
          category: draft.category.trim(),
          image: draft.image || undefined,
        }),
      });
      if (!response.ok) {
        throw new Error("fail");
      }
      toast.success("Позиция уже на витрине");
      setDraft(EMPTY_DRAFT);
      await refresh();
    } catch {
      toast.error("Не удалось добавить");
    } finally {
      setPending(false);
    }
  }

  async function saveItem(id: string) {
    if (!editDraft.title.trim() || !editDraft.blurb.trim() || !editDraft.price.trim()) {
      toast.error("Название, цена и короткое описание обязательны");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/catalog", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand,
          id,
          title: editDraft.title.trim(),
          price: Number(editDraft.price),
          blurb: editDraft.blurb.trim(),
          detail: editDraft.detail.trim(),
          duration: editDraft.duration.trim(),
          category: editDraft.category.trim(),
          image: editDraft.image || undefined,
        }),
      });
      if (!response.ok) {
        throw new Error("fail");
      }
      toast.success("Позиция обновлена");
      setEditingId(null);
      await refresh();
    } catch {
      toast.error("Не удалось сохранить");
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
        <p className="mt-2 max-w-2xl text-sm text-foreground/60">
          Можно поменять название, цену, текст и фото. Скрытая позиция
          пропадает с витрины, но остаётся здесь.
        </p>
      </div>

      <form
        onSubmit={addItem}
        className="space-y-4 rounded-3xl border border-foreground/10 bg-card p-5"
      >
        <p className="text-sm font-medium">Новая позиция</p>
        <CatalogFields
          brand={brand}
          draft={draft}
          onChange={setDraft}
          showDuration={showDuration}
          idPrefix={`${brand}-new`}
        />
        <Button type="submit" disabled={pending} className="bg-accent text-accent-foreground">
          {pending && !editingId ? "Добавляем…" : `Добавить ${noun.toLowerCase()}`}
        </Button>
      </form>

      <div className="grid gap-3 xl:grid-cols-2">
        {items.map((item) => {
          const editing = editingId === item.id;
          return (
            <Card
              key={item.id}
              className={`border-foreground/10 bg-card py-0 ${editing ? "xl:col-span-2" : ""}`}
            >
              <CardContent className="p-4">
                {editing ? (
                  <div className="space-y-4">
                    <CatalogFields
                      brand={brand}
                      draft={editDraft}
                      onChange={setEditDraft}
                      showDuration={showDuration}
                      idPrefix={`${brand}-edit-${item.id}`}
                    />
                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        disabled={pending}
                        className="bg-accent text-accent-foreground"
                        onClick={() => void saveItem(item.id)}
                      >
                        {pending ? "Сохраняем…" : "Сохранить"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setEditingId(null)}
                      >
                        Отмена
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={item.image}
                        alt=""
                        className="size-16 shrink-0 object-cover"
                      />
                      <div className="min-w-0">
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
                          {item.category ? ` · ${item.category}` : ""}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingId(item.id);
                          setEditDraft(draftFromItem(item));
                        }}
                      >
                        Изменить
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          void setAvailable(item.id, item.available === false)
                        }
                      >
                        {item.available === false ? "Показать" : "Скрыть"}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
