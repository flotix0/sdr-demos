"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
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
  editId?: string | null;
}

const MAX_PHOTOS = 8;

type CatalogDraft = {
  title: string;
  price: string;
  blurb: string;
  detail: string;
  duration: string;
  category: string;
  photos: string[];
};

const EMPTY_DRAFT: CatalogDraft = {
  title: "",
  price: "",
  blurb: "",
  detail: "",
  duration: "",
  category: "",
  photos: [],
};

function uniquePhotos(photos: string[]) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const src of photos) {
    const value = src.trim();
    if (!value || seen.has(value)) {
      continue;
    }
    seen.add(value);
    out.push(value);
  }
  return out;
}

function draftFromItem(item: DemoCatalogItem): CatalogDraft {
  return {
    title: item.title,
    price: String(item.price),
    blurb: item.blurb,
    detail: item.detail,
    duration: item.duration ?? "",
    category: item.category ?? "",
    photos: uniquePhotos([item.image, ...(item.gallery ?? [])]),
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

function GalleryPicker({
  id,
  photos,
  onChange,
  label,
}: {
  id: string;
  photos: string[];
  onChange: (photos: string[]) => void;
  label: string;
}) {
  const canAdd = photos.length < MAX_PHOTOS;

  async function onPick(event: React.ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])];
    event.target.value = "";
    if (!files.length) {
      return;
    }

    const next = [...photos];
    for (const file of files) {
      if (next.length >= MAX_PHOTOS) {
        toast.error(`Можно не больше ${MAX_PHOTOS} фото`);
        break;
      }
      try {
        next.push(await compressCatalogPhoto(file));
      } catch {
        toast.error("Нужна картинка: jpg, png или фото с телефона");
      }
    }
    onChange(uniquePhotos(next).slice(0, MAX_PHOTOS));
  }

  function removeAt(index: number) {
    onChange(photos.filter((_, i) => i !== index));
  }

  function makeCover(index: number) {
    const next = [...photos];
    const [picked] = next.splice(index, 1);
    if (picked) {
      onChange([picked, ...next]);
    }
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {photos.map((src, index) => (
          <div
            key={`${index}-${src.length}-${src.slice(-20)}`}
            className="relative aspect-square overflow-hidden border border-foreground/15 bg-background"
          >
            <img src={src} alt="" className="size-full object-cover" />
            {index === 0 ? (
              <span className="absolute left-1 top-1 bg-background/90 px-1.5 py-0.5 text-[10px] uppercase tracking-wide">
                главное
              </span>
            ) : (
              <button
                type="button"
                onClick={() => makeCover(index)}
                className="absolute left-1 top-1 bg-background/90 px-1.5 py-0.5 text-[10px] uppercase tracking-wide hover:bg-background"
              >
                на витрину
              </button>
            )}
            <button
              type="button"
              aria-label="Убрать фото"
              onClick={() => removeAt(index)}
              className="absolute right-1 top-1 bg-background/90 px-1.5 py-0.5 text-sm leading-none hover:bg-background"
            >
              ×
            </button>
          </div>
        ))}
        {canAdd ? (
          <label
            htmlFor={id}
            className="flex aspect-square cursor-pointer items-center justify-center border border-dashed border-foreground/25 bg-background px-3 text-center text-sm text-foreground/50"
          >
            {photos.length ? "Ещё фото" : "Добавить фото"}
          </label>
        ) : null}
      </div>
      <input
        id={id}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(event) => void onPick(event)}
      />
      <p className="text-xs text-foreground/50">
        До {MAX_PHOTOS} кадров. На сайте их можно листать. Первое фото видно на
        витрине.
      </p>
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
    <div className="grid gap-4">
      <GalleryPicker
        id={`${idPrefix}-photo`}
        photos={draft.photos}
        onChange={(photos) => set("photos", photos)}
        label={
          brand === "mamin" ||
          brand === "bakery" ||
          brand === "galkina" ||
          brand === "venchik" ||
          brand === "tvoi"
            ? "Фото торта"
            : "Фото"
        }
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
  editId = null,
}: DemoCatalogAdminProps) {
  const pathname = usePathname();
  const { items, categories, refresh } = useDemoCatalog(brand);
  const [newCategory, setNewCategory] = useState("");
  const [pending, setPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const wantedEdit =
    editId ||
    (typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("edit")
      : null);
  const [draft, setDraft] = useState<CatalogDraft>(EMPTY_DRAFT);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [trackedEdit, setTrackedEdit] = useState<string | null>(null);
  const [draftDirty, setDraftDirty] = useState(false);

  if (wantedEdit !== trackedEdit) {
    setTrackedEdit(wantedEdit);
    setEditingId(wantedEdit);
    setDraftDirty(false);
    const match = wantedEdit
      ? items.find((entry) => entry.id === wantedEdit)
      : undefined;
    setDraft(match ? draftFromItem(match) : EMPTY_DRAFT);
  }

  useEffect(() => {
    if (!editingId || draftDirty) {
      return;
    }
    const match = items.find((entry) => entry.id === editingId);
    if (!match) {
      return;
    }
    const next = draftFromItem(match);
    setDraft((prev) =>
      prev.photos.join("|") === next.photos.join("|") &&
      prev.title === next.title &&
      prev.price === next.price &&
      prev.category === next.category &&
      prev.blurb === next.blurb &&
      prev.detail === next.detail
        ? prev
        : next
    );
  }, [items, editingId, draftDirty]);

  const editingItem = items.find((item) => item.id === editingId);
  const catalogHref = `${pathname}?tab=catalog`;

  function resetForm() {
    setTrackedEdit(null);
    setEditingId(null);
    setDraftDirty(false);
    setDraft(EMPTY_DRAFT);
  }

  async function submitForm(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.title.trim() || !draft.price.trim()) {
      toast.error("Название и цена обязательны");
      return;
    }
    if (!draft.category) {
      toast.error("Выберите категорию");
      return;
    }

    const price = Number(
      String(draft.price).replace(/\s/g, "").replace(",", ".")
    );
    if (!Number.isFinite(price) || price <= 0) {
      toast.error("Цена должна быть числом больше нуля");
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
          price,
          blurb: draft.blurb.trim(),
          detail: draft.detail.trim(),
          duration: draft.duration.trim(),
          category: draft.category,
          image: draft.photos[0] || undefined,
          gallery: draft.photos.slice(1),
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!response.ok) {
        throw new Error(payload.error || "fail");
      }
      toast.success(editingId ? "Позиция обновлена" : "Позиция уже на витрине");
      window.history.replaceState(null, "", catalogHref);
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

  async function deleteCategory(name: string) {
    const used = items.filter((item) => item.category === name).length;
    const ok = window.confirm(
      used
        ? `Удалить «${name}»? Категория снимется с ${used} позиций.`
        : `Удалить категорию «${name}»?`
    );
    if (!ok) {
      return;
    }

    const response = await fetch("/api/catalog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ brand, removeCategory: name }),
    });
    if (!response.ok) {
      toast.error("Не удалось удалить категорию");
      return;
    }

    if (draft.category === name) {
      setDraft({ ...draft, category: "" });
    }
    toast.success("Категория удалена");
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
              <form
                key={category}
                onSubmit={(event) => {
                  event.preventDefault();
                  void deleteCategory(category);
                }}
                className="inline-flex items-center gap-1 border border-foreground/15 px-2 py-1 text-sm"
              >
                <span>{category}</span>
                <button
                  type="submit"
                  aria-label={`Удалить ${category}`}
                  className="px-1 text-foreground/45 hover:text-foreground"
                >
                  ×
                </button>
              </form>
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
          onChange={(next) => {
            setDraftDirty(true);
            setDraft(next);
          }}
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
            <a
              href={catalogHref}
              className="inline-flex h-8 items-center border border-border bg-background px-3 text-sm hover:bg-muted"
            >
              Отмена
            </a>
          ) : null}
        </div>
      </form>

      <div className="grid gap-3 xl:grid-cols-2">
        {items.map((item) => {
          const editing = editingId === item.id;
          const photoCount = uniquePhotos([
            item.image,
            ...(item.gallery ?? []),
          ]).length;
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
                        {photoCount > 1 ? ` · ${photoCount} фото` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`/${brand}/${item.id}`}
                      className="inline-flex h-7 items-center border border-border bg-background px-2.5 text-[0.8rem] hover:bg-muted"
                    >
                      На сайте
                    </a>
                    <a
                      href={`${catalogHref}&edit=${item.id}`}
                      className="inline-flex h-7 items-center border border-border bg-background px-2.5 text-[0.8rem] hover:bg-muted"
                    >
                      Изменить
                    </a>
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
