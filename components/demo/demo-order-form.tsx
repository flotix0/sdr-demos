"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappHref } from "@/lib/demo/config";

interface DemoOrderFormProps {
  brand: string;
  productTitle: string;
  defaultSummary: string;
}

export function DemoOrderForm({
  brand,
  productTitle,
  defaultSummary,
}: DemoOrderFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!name.trim() || !phone.trim()) {
      toast.error("Имя и телефон обязательны");
      return;
    }

    const summary = `${productTitle}. ${comment.trim() || defaultSummary}`;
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

      toast.success("Заявка в админке. Можно открыть WhatsApp.");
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
    <form className="space-y-3" onSubmit={submit}>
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
        <Label htmlFor={`comment-${brand}`}>Комментарий</Label>
        <Textarea
          id={`comment-${brand}`}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Дата, адрес, пожелания"
        />
      </div>
      <Button
        type="submit"
        disabled={pending}
        className="bg-accent text-white hover:bg-accent/90"
      >
        Оставить заявку и открыть WhatsApp
      </Button>
    </form>
  );
}
