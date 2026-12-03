"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  PHOTO_EXTRAS,
  PHOTO_FORMATS,
  PHOTO_HOURS,
  PHOTO_PLACES,
} from "@/lib/demo/catalog";
import { cn } from "@/lib/utils";

export function PhotoBookForm({
  defaultFormat,
  defaultHours,
  seriesTitle,
}: {
  defaultFormat?: string;
  defaultHours?: string;
  seriesTitle?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [format, setFormat] = useState(defaultFormat ?? PHOTO_FORMATS[0]);
  const [hours, setHours] = useState(defaultHours ?? PHOTO_HOURS[0]);
  const [place, setPlace] = useState(PHOTO_PLACES[0]);
  const [extras, setExtras] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!name.trim() || !phone.trim()) {
      toast.error("Имя и телефон обязательны");
      return;
    }

    if (!date) {
      toast.error("Сначала дата: без неё нельзя понять, свободен ли день");
      return;
    }

    const title = seriesTitle || format;
    const note = comment.trim();
    const summary = [
      title,
      `дата ${date}`,
      `формат ${format}`,
      `часы ${hours}`,
      `место ${place}`,
      extras.length ? `доплата ${extras.join(", ")}` : "без доплат",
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
          brand: "photo",
          name: name.trim(),
          phone: phone.trim(),
          summary,
        }),
      });

      if (!response.ok) {
        throw new Error("save failed");
      }

      toast.success("Заявка уже в кабинете. Отвечу, свободен ли день.");
      setName("");
      setPhone("");
      setComment("");
      setExtras([]);
    } catch {
      toast.error("Не удалось сохранить заявку");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={submit}>
      <ChipField label="Формат" value={format} options={PHOTO_FORMATS} onChange={setFormat} />
      <div className="space-y-2">
        <Label htmlFor="photo-date">Дата съёмки</Label>
        <Input
          id="photo-date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="h-11 rounded-none border-foreground/20"
        />
      </div>
      <ChipField label="Часы" value={hours} options={PHOTO_HOURS} onChange={setHours} />
      <ChipField label="Где" value={place} options={PHOTO_PLACES} onChange={setPlace} />
      <div className="space-y-2">
        <Label>Доплата</Label>
        <div className="flex flex-wrap gap-2">
          {PHOTO_EXTRAS.map((option) => {
            const none = option === "Без доплат";
            const active = none ? extras.length === 0 : extras.includes(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  if (none) {
                    setExtras([]);
                    return;
                  }
                  setExtras((current) =>
                    current.includes(option)
                      ? current.filter((item) => item !== option)
                      : [...current, option]
                  );
                }}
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
      <div className="space-y-1">
        <Label htmlFor="photo-name">Имя</Label>
        <Input
          id="photo-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Анна"
          className="h-11 rounded-none border-foreground/20"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="photo-phone">Телефон</Label>
        <Input
          id="photo-phone"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="+7 900 000-00-00"
          className="h-11 rounded-none border-foreground/20"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="photo-comment">Пожелания</Label>
        <Textarea
          id="photo-comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="ЗАГС, прогулка, сколько человек, студия или улица"
          className="rounded-none border-foreground/20"
        />
      </div>
      <Button
        type="submit"
        disabled={pending}
        size="lg"
        className="h-12 w-full rounded-none bg-accent text-accent-foreground hover:bg-foreground"
      >
        {pending ? "Отправляем…" : "Спросить, свободна ли дата"}
      </Button>
      <p className="text-xs leading-relaxed text-foreground/50">
        Это не бронь. Отвечаю, свободен ли день, в течение суток. Дата
        закрепляется после договора и предоплаты 30%.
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
