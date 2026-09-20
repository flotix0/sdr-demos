"use client";

import { useRef, useState } from "react";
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
  categories,
}: {
  brand: string;
  draft: CatalogDraft;
  onChange: (draft: CatalogDraft) => void;
  showDuration: boolean;
  idPrefix: string;
  categories: string[];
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
          <select
            id={`${idPrefix}-category`}
            value={draft.category}
            onChange={(event) => set("category", event.target.value)}
            className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
          >
            <option value="">
              {categories.length ? "Выберите категорию" : "Сначала добавьте категорию"}
            </option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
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
  const { items, categories, refresh } = useDemoCatalog(brand);
  const [draft, setDraft] = useState<CatalogDraft>(EMPTY_DRAFT);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newCategory, setNewCategory] = useState("");
  const [pending, setPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const editingItem = items.find((item) => item.id === editingId);

  function resetForm() {
    setEditingId(null);
    setDraft(EMPTY_DRAFT);
  }

  function startEdit(item: DemoCatalogItem) {
    setEditingId(item.id);
    setDraft(draftFromItem(item));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submitForm(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.title.trim() || !draft.blurb.trim() || !draft.price.trim()) {
      toast.error("Название, цена и короткое описание обязательны");
      return;
    }
    if (!draft.category) {
      toast.error("Выберите категорию");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/catalog", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand,
          id: editingId || undefined,
          title: draft.title.trim(),
          price: Number(draft.price),
          blurb: draft.blurb.trim(),
          detail: draft.detail.trim(),
          duration: draft.duration.trim(),
          category: draft.category,
          image: draft.image || undefined,
        }),
      });
      if (!response.ok) {
        throw new Error("fail");
      }
      toast.success(editingId ? "Позиция обновлена" : "Позиция уже на витрине");
      resetForm();
      await refresh();
    } catch {
      toast.error(editingId ? "Не удалось сохранить" : "Не удалось добавить");
    } finally {
      setPending(false);
    }
  }

  async function createCategory(event: React.FormEvent) {
    event.preventDefault();
    const name = newCategory.trim();
    if (!name) {
      toast.error("Напишите название категории");
      return;
    }

    const response = await fetch("/api/catalog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ brand, addCategory: name }),
    });

    if (response.status === 409) {
      toast.error("Такая категория уже есть");
      return;
    }
    if (!response.ok) {
      toast.error("Не удалось добавить категорию");
      return;
    }

    const data = (await response.json()) as { category?: string };
    setNewCategory("");
    if (data.category && !draft.category) {
      setDraft({ ...draft, category: data.category });
    }
    toast.success("Категория добавлена");
    await refresh();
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
          Категории задаются отдельно, в карточке только выбор. Скрытая
          позиция пропадает с витрины, но остаётся здесь.
        </p>
      </div>

      <form
        onSubmit={createCategory}
        className="space-y-3 rounded-3xl border border-foreground/10 bg-card p-5"
      >
        <p className="text-sm font-medium">Категории</p>
        {categories.length ? (
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="border border-foreground/15 px-3 py-1 text-sm"
              >
                {category}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-foreground/55">Пока ни одной. Добавьте первую.</p>
        )}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            value={newCategory}
            onChange={(event) => setNewCategory(event.target.value)}
            placeholder="Например, Детские"
            className="sm:max-w-xs"
          />
          <Button type="submit" variant="outline">
            Добавить категорию
          </Button>
        </div>
      </form>

      <form
        ref={formRef}
        onSubmit={submitForm}
        className="space-y-4 rounded-3xl border border-foreground/10 bg-card p-5"
      >
        <p className="text-sm font-medium">
          {editingItem ? `Изменить: ${editingItem.title}` : "Новая позиция"}
        </p>
        <CatalogFields
          brand={brand}
          draft={draft}
          onChange={setDraft}
          showDuration={showDuration}
          idPrefix={`${brand}-form`}
          categories={categories}
        />
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={pending} className="bg-accent text-accent-foreground">
            {pending
              ? editingId
                ? "Сохраняем…"
                : "Добавляем…"
              : editingId
                ? "Сохранить"
                : `Добавить ${noun.toLowerCase()}`}
          </Button>
          {editingId ? (
            <Button type="button" variant="outline" onClick={resetForm}>
              Отмена
            </Button>
          ) : null}
        </div>
      </form>

      <div className="grid gap-3 xl:grid-cols-2">
        {items.map((item) => {
          const editing = editingId === item.id;
          return (
            <Card
              key={item.id}
              className={`border-foreground/10 bg-card py-0 ${
                editing ? "border-accent" : ""
              }`}
            >
              <CardContent className="p-4">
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
                      onClick={() => startEdit(item)}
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
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
