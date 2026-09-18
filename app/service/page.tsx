"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Clock } from "lucide-react";

import {
  DemoImage,
  DemoPanel,
  DemoShell,
  Price,
} from "@/components/demo/demo-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  findServiceItem,
  SERVICE_SLOTS,
  serviceItems,
} from "@/lib/demo/catalog";
import { whatsappHref } from "@/lib/demo/config";
import { cn } from "@/lib/utils";

export default function ServiceDemoPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState(serviceItems[0].id);
  const [slot, setSlot] = useState(SERVICE_SLOTS[2].label);
  const [comment, setComment] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!name.trim() || !phone.trim()) {
      toast.error("Имя и телефон обязательны");
      return;
    }

    const service = findServiceItem(serviceId);
    const summary =
      `${service?.title ?? "Услуга"}, слот: ${slot}. ${comment}`.trim();
    setPending(true);
    try {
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
      toast.success("Запись в кабинете мастера");
      window.open(
        whatsappHref(`Запись: ${name.trim()}, ${phone.trim()}, ${summary}`),
        "_blank"
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <DemoShell brand="service">
      <section className="relative overflow-hidden rounded-[2rem] min-h-[26rem]">
        <DemoImage
          src="/demo/service/hero.jpg"
          alt="Автосервис"
          className="absolute inset-0 size-full"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
        <div className="relative flex min-h-[26rem] max-w-xl flex-col justify-end px-6 py-10 md:px-12 md:py-14">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Уралмаш · запись без звонка
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight text-white md:text-5xl">
            Свободный подъёмник — не лотерея
          </h1>
          <p className="mt-4 text-white/75">
            Выберите работу и слот. Мастер увидит заявку сразу, без «вы ещё
            работаете?».
          </p>
        </div>
      </section>

      <section id="catalog" className="mt-10 scroll-mt-24 grid gap-4 md:grid-cols-2">
        {serviceItems.map((item) => {
          const active = serviceId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setServiceId(item.id)}
              className={cn(
                "overflow-hidden rounded-3xl border bg-card text-left shadow-sm transition",
                active ? "border-accent ring-2 ring-accent/40" : "border-white/10"
              )}
            >
              <div className="relative h-40">
                <DemoImage src={item.image} alt={item.title} />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-heading text-xl font-semibold">
                    {item.title}
                  </h2>
                  <span className="inline-flex items-center gap-1 text-xs text-foreground/55">
                    <Clock className="size-3.5" />
                    {item.minutes}
                  </span>
                </div>
                <p className="mt-1 text-sm text-foreground/65">{item.blurb}</p>
                <p className="mt-3">
                  <Price value={item.priceFrom} />
                </p>
              </div>
            </button>
          );
        })}
      </section>

      <DemoPanel className="mt-10">
        <h2 className="font-heading text-2xl font-semibold">Записаться</h2>
        <p className="mt-1 text-sm text-foreground/60">
          Слот — это обещание, не «перезвоним». Если время занято, мастер напишет.
        </p>
        <form className="mt-6 grid gap-6 md:grid-cols-2" onSubmit={submit}>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Когда удобно</Label>
              <div className="flex flex-wrap gap-2">
                {SERVICE_SLOTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSlot(item.label)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-sm",
                      slot === item.label
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-foreground/15 hover:border-accent/50"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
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
          </div>
          <div className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="service-comment">Авто и задача</Label>
              <Textarea
                id="service-comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Солярис 2018, стук спереди"
                className="min-h-32"
              />
            </div>
            <Button
              type="submit"
              disabled={pending}
              size="lg"
              className="h-12 w-full rounded-full bg-accent text-base text-accent-foreground hover:bg-accent/90"
            >
              {pending ? "Отправляем…" : "Записаться и открыть WhatsApp"}
            </Button>
          </div>
        </form>
      </DemoPanel>
    </DemoShell>
  );
}
