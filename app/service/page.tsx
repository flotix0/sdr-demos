"use client";

import { useState } from "react";
import { toast } from "sonner";

import { DemoPanel, DemoShell } from "@/components/demo/demo-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { findServiceItem, serviceItems } from "@/lib/demo/catalog";
import { whatsappHref } from "@/lib/demo/config";

export default function ServiceDemoPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState(serviceItems[0].id);
  const [when, setWhen] = useState("");
  const [comment, setComment] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!name.trim() || !phone.trim()) {
      toast.error("Имя и телефон обязательны");
      return;
    }

    const service = findServiceItem(serviceId);
    const summary = `${service?.title ?? "Услуга"}, слот: ${when || "уточнить"}. ${comment}`.trim();
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        brand: "service",
        name: name.trim(),
        phone: phone.trim(),
        summary,
      }),
    });
    if (!response.ok) {
      toast.error("Не удалось сохранить запись");
      return;
    }
    toast.success("Запись в админке");
    window.open(
      whatsappHref(`Запись: ${name.trim()}, ${phone.trim()}, ${summary}`),
      "_blank"
    );
  }

  return (
    <DemoShell brand="service">
      <DemoPanel>
        <h1 className="font-heading text-3xl font-semibold md:text-4xl">
          Запись в автосервис
        </h1>
        <p className="mt-3 max-w-lg text-secondary/70">
          Выберите работу и удобное время. Мастер увидит заявку сразу, без
          трёх звонков «вы ещё работаете?».
        </p>
      </DemoPanel>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {serviceItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setServiceId(item.id)}
            className={`rounded-3xl border bg-white p-4 text-left shadow-sm ${
              serviceId === item.id
                ? "border-accent"
                : "border-white/80"
            }`}
          >
            <h2 className="font-heading text-lg font-semibold">{item.title}</h2>
            <p className="mt-1 text-sm text-secondary/70">{item.blurb}</p>
            <p className="mt-2 font-semibold">
              от {item.priceFrom.toLocaleString("ru-RU")} ₽
            </p>
          </button>
        ))}
      </div>
      <DemoPanel className="mt-4">
        <form className="max-w-md space-y-3" onSubmit={submit}>
          <div className="space-y-1">
            <Label htmlFor="service-name">Имя</Label>
            <Input
              id="service-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Павел"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="service-phone">Телефон</Label>
            <Input
              id="service-phone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+7 904 000-00-00"
            />
          </div>
          <div className="space-y-1">
            <Label>Услуга</Label>
            <Select
              value={serviceId}
              onValueChange={(value) => {
                if (typeof value === "string") {
                  setServiceId(value);
                }
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {serviceItems.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="service-when">Когда удобно</Label>
            <Input
              id="service-when"
              value={when}
              onChange={(event) => setWhen(event.target.value)}
              placeholder="Завтра после 16:00"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="service-comment">Авто и задача</Label>
            <Textarea
              id="service-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Солярис 2018, стук спереди"
            />
          </div>
          <Button type="submit" className="bg-accent text-white hover:bg-accent/90">
            Записаться и открыть WhatsApp
          </Button>
        </form>
      </DemoPanel>
    </DemoShell>
  );
}
