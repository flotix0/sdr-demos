"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

type ExtraField =
  | { type: "chips"; label: string; options: string[] }
  | { type: "date"; label: string };

interface DemoOrderFormProps {
  brand: string;
  productTitle: string;
  defaultSummary: string;
  cta?: string;
  extras?: ExtraField[];
  look?: "pill" | "atelier" | "ticket";
  commentPlaceholder?: string;
}

export function DemoOrderForm({
  brand,
  productTitle,
  defaultSummary,
  cta = "Оставить заявку в WhatsApp",
  extras = [],
  look = "pill",
  commentPlaceholder = "Дата, адрес, надпись на торте",
}: DemoOrderFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [pending, setPending] = useState(false);
  const [extraValues, setExtraValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    extras.forEach((field) => {
      if (field.type === "chips") {
        initial[field.label] = field.options[0] ?? "";
      }
    });
    return initial;
  });

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!name.trim() || !phone.trim()) {
      toast.error("Имя и телефон обязательны");
      return;
    }

    const extraText = extras
      .map((field) => {
        const value = extraValues[field.label];
        return value ? `${field.label}: ${value}` : null;
      })
      .filter(Boolean)
      .join(", ");

    const summary = [productTitle, extraText, comment.trim() || defaultSummary]
      .filter(Boolean)
      .join(". ");

    setPending(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand,
          name: name.trim(),
          phone: phone.trim(),
          summary,
        }),
      });

      if (!response.ok) {
        throw new Error("save failed");
      }

      toast.success("Заявка уже в кабинете");
      window.open(
        whatsappHref(
          `Здравствуйте! ${name.trim()}, заказ: ${summary}. Телефон: ${phone.trim()}`
        ),
        "_blank"
      );
    } catch {
      toast.error("Не удалось сохранить заявку");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={submit}>
      {extras.map((field) => (
        <div key={field.label} className="space-y-2">
          <Label>{field.label}</Label>
          {field.type === "chips" ? (
            <div className="flex flex-wrap gap-2">
              {field.options.map((option) => {
                const active = extraValues[field.label] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setExtraValues((current) => ({
                        ...current,
                        [field.label]: option,
                      }))
                    }
                    className={cn(
                      "border px-3 py-1.5 text-sm transition",
                      look === "atelier" || look === "ticket"
                        ? "rounded-none"
                        : "rounded-full",
                      look === "ticket" && "border-foreground",
                      active
                        ? look === "ticket"
                          ? "border-foreground bg-foreground text-background"
                          : "border-accent bg-accent text-accent-foreground"
                        : "border-foreground/15 bg-background hover:border-accent/50"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          ) : (
            <Input
              type="date"
              value={extraValues[field.label] ?? ""}
              onChange={(event) =>
                setExtraValues((current) => ({
                  ...current,
                  [field.label]: event.target.value,
                }))
              }
            />
          )}
        </div>
      ))}
      <div className="space-y-1">
        <Label htmlFor={`name-${brand}`}>Имя</Label>
        <Input
          id={`name-${brand}`}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Анна"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor={`phone-${brand}`}>Телефон</Label>
        <Input
          id={`phone-${brand}`}
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="+7 900 000-00-00"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor={`comment-${brand}`}>Пожелания</Label>
        <Textarea
          id={`comment-${brand}`}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder={commentPlaceholder}
        />
      </div>
      <Button
        type="submit"
        disabled={pending}
        size="lg"
        className={cn(
          "h-12 w-full text-base",
          look === "atelier"
            ? "rounded-none border border-accent bg-transparent text-accent hover:bg-accent hover:text-accent-foreground"
            : look === "ticket"
              ? "rounded-none border-2 border-foreground bg-accent text-accent-foreground hover:bg-foreground hover:text-background"
              : "rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
        )}
      >
        {pending ? "Отправляем…" : cta}
      </Button>
      <p className="text-xs leading-relaxed text-foreground/50">
        Заявка сразу появится в кабинете. WhatsApp откроется, чтобы подтвердить
        детали.
      </p>
    </form>
  );
}
