"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  SLOY_CUSTOM_COLOR,
  SLOY_HANDLING,
  SLOY_JOBS,
  SLOY_RALS,
} from "@/lib/demo/sloy";
import { cn } from "@/lib/utils";

async function compressReference(file: File) {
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

export function SloyOrderForm({ defaultJob }: { defaultJob?: string }) {
  const initialJob =
    defaultJob && SLOY_JOBS.includes(defaultJob as (typeof SLOY_JOBS)[number])
      ? defaultJob
      : SLOY_JOBS[0];
  const [job, setJob] = useState(initialJob);
  const [customJob, setCustomJob] = useState("");
  const [color, setColor] = useState(SLOY_RALS[0].code);
  const [customColor, setCustomColor] = useState("");
  const [date, setDate] = useState("");
  const [handling, setHandling] = useState<(typeof SLOY_HANDLING)[number]>(
    SLOY_HANDLING[0]
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [reference, setReference] = useState("");
  const [pending, setPending] = useState(false);

  const needsCustomJob = job === "Своё";
  const needsCustomColor = color === SLOY_CUSTOM_COLOR;
  const needsColor = job !== "Только пескоструй";

  async function onFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    try {
      setReference(await compressReference(file));
    } catch {
      toast.error("Нужно фото детали, не другой файл");
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!name.trim() || !phone.trim()) {
      toast.error("Имя и телефон обязательны");
      return;
    }

    if (!date) {
      toast.error("Нужна дата, к которой деталь должна быть готова");
      return;
    }

    if (needsCustomJob && !customJob.trim()) {
      toast.error("Напишите, что красить");
      return;
    }

    if (needsColor && needsCustomColor && !customColor.trim()) {
      toast.error("Напишите номер RAL или название цвета");
      return;
    }

    const title = needsCustomJob ? customJob.trim() : job;
    const colorLabel = !needsColor
      ? "без окраски"
      : needsCustomColor
        ? customColor.trim()
        : color;
    const note = comment.trim();
    const summary = [
      title,
      `дата ${date}`,
      `цвет ${colorLabel}`,
      `сдача ${handling}`,
      reference ? "есть фото детали" : "без фото",
      note ? `пожелание: ${note}` : null,
    ]
      .filter(Boolean)
      .join(". ");

    setPending(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand: "sloy",
          name: name.trim(),
          phone: phone.trim(),
          summary,
          image: reference || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error("save failed");
      }

      toast.success("Заявка в цехе. Ответим по сроку и сумме.");
      setName("");
      setPhone("");
      setComment("");
      setCustomJob("");
      setCustomColor("");
      setReference("");
    } catch {
      toast.error("Не удалось сохранить заявку");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={submit}>
      <ChipField
        label="Что красить"
        value={job}
        options={[...SLOY_JOBS]}
        onChange={setJob}
      />
      {needsCustomJob ? (
        <div className="space-y-1">
          <Label htmlFor="sloy-custom-job">Своя деталь</Label>
          <Input
            id="sloy-custom-job"
            value={customJob}
            onChange={(event) => setCustomJob(event.target.value)}
            placeholder="Калитка, диски R20, мебель"
            className="h-11 rounded-none border-foreground/20"
          />
        </div>
      ) : null}

      <div className="space-y-2">
        <p className="text-sm font-medium">Фото детали</p>
        <label
          htmlFor="sloy-photo"
          className="relative block cursor-pointer overflow-hidden border border-foreground/20 bg-muted"
        >
          {reference ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={reference}
                alt="Фото детали"
                className="aspect-[16/10] w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-background/90 px-3 py-1.5 text-[11px] tracking-[0.16em] uppercase">
                сменить фото
              </span>
            </>
          ) : (
            <span className="relative block aspect-[16/10] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/demo/sloy/rusty.jpg"
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
              <span className="absolute inset-0 bg-black/50" />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-sm text-white">
                <span>Прикрепить фото детали</span>
                <span className="text-[11px] tracking-[0.16em] uppercase text-white/70">
                  jpg, png
                </span>
              </span>
            </span>
          )}
        </label>
        <input
          id="sloy-photo"
          type="file"
          accept="image/*"
          onChange={(event) => void onFile(event)}
          className="sr-only"
        />
      </div>

      {needsColor ? (
        <>
          <div className="space-y-2">
            <Label>Цвет</Label>
            <div className="flex flex-wrap gap-2">
              {SLOY_RALS.map((ral) => {
                const active = color === ral.code;
                return (
                  <button
                    key={ral.code}
                    type="button"
                    onClick={() => setColor(ral.code)}
                    className={cn(
                      "flex items-center gap-2 border px-3 py-1.5 text-sm transition",
                      active
                        ? "border-foreground bg-foreground text-background"
                        : "border-foreground/15 bg-background hover:border-foreground/40"
                    )}
                  >
                    <span
                      className="size-3.5 shrink-0 border border-foreground/30"
                      style={{ backgroundColor: ral.hex }}
                    />
                    {ral.name}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setColor(SLOY_CUSTOM_COLOR)}
                className={cn(
                  "border px-3 py-1.5 text-sm transition",
                  needsCustomColor
                    ? "border-foreground bg-foreground text-background"
                    : "border-foreground/15 bg-background hover:border-foreground/40"
                )}
              >
                {SLOY_CUSTOM_COLOR}
              </button>
            </div>
          </div>
          {needsCustomColor ? (
            <div className="space-y-1">
              <Label htmlFor="sloy-custom-color">Номер RAL</Label>
              <Input
                id="sloy-custom-color"
                value={customColor}
                onChange={(event) => setCustomColor(event.target.value)}
                placeholder="RAL 7040 или «как на фото»"
                className="h-11 rounded-none border-foreground/20"
              />
            </div>
          ) : null}
        </>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="sloy-date">К какой дате готово</Label>
        <Input
          id="sloy-date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="h-11 rounded-none border-foreground/20"
        />
      </div>

      <ChipField
        label="Как отдаёте"
        value={handling}
        options={[...SLOY_HANDLING]}
        onChange={(value) =>
          setHandling(value as (typeof SLOY_HANDLING)[number])
        }
      />

      <div className="space-y-1">
        <Label htmlFor="sloy-name">Имя</Label>
        <Input
          id="sloy-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Павел"
          className="h-11 rounded-none border-foreground/20"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="sloy-phone">Телефон</Label>
        <Input
          id="sloy-phone"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="+7 900 000-00-00"
          className="h-11 rounded-none border-foreground/20"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="sloy-comment">Габарит, материал, что ещё важно</Label>
        <Textarea
          id="sloy-comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="4 диска 17, литьё. Сталь, не хром."
          className="rounded-none border-foreground/20"
        />
      </div>
      <Button
        type="submit"
        disabled={pending}
        size="lg"
        className="h-12 w-full rounded-none bg-accent text-accent-foreground hover:bg-foreground hover:text-background"
      >
        {pending ? "Отправляем…" : "Оставить заявку"}
      </Button>
      <p className="text-xs leading-relaxed text-foreground/50">
        Это не бронь печи. Ответим по сроку и сумме. Если фото нет, всё равно
        можно отправить: досчитаем, когда деталь приедет.
      </p>
    </form>
  );
}

function ChipField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={cn(
                "border px-3 py-1.5 text-sm transition",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-foreground/15 bg-background hover:border-foreground/40"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
