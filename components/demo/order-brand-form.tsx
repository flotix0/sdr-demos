"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { orderBrand, type OrderBrandId } from "@/lib/demo/order-brands";
import { cn } from "@/lib/utils";

function formatRuMobile(raw: string) {
  const digits = raw.replace(/\D/g, "");
  let rest = digits;
  if (rest.startsWith("8") || rest.startsWith("7")) {
    rest = rest.slice(1);
  }
  rest = rest.slice(0, 10);
  if (!rest) {
    return "";
  }

  let out = `+7 ${rest.slice(0, 3)}`;
  if (rest.length > 3) {
    out += ` ${rest.slice(3, 6)}`;
  }
  if (rest.length > 6) {
    out += `-${rest.slice(6, 8)}`;
  }
  if (rest.length > 8) {
    out += `-${rest.slice(8, 10)}`;
  }
  return out;
}

function formatRuDate(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  let out = digits.slice(0, 2);
  if (digits.length > 2) {
    out += `.${digits.slice(2, 4)}`;
  }
  if (digits.length > 4) {
    out += `.${digits.slice(4, 8)}`;
  }
  return out;
}

function toIsoDate(value: string) {
  const match = value.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (!match) {
    return null;
  }
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (date < today) {
    return null;
  }
  return `${match[3]}-${match[2]}-${match[1]}`;
}

function budgetsFor(price: number, budgets: readonly string[]) {
  return budgets.filter((option) => {
    if (option === "Как на фото") {
      return true;
    }
    const amount = Number(option.replace(/\D/g, ""));
    return amount >= price;
  });
}

function Chips({
  value,
  options,
  onChange,
}: {
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((option) => {
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              "border-2 border-foreground px-2 py-1 text-xs",
              active
                ? "bg-foreground text-background"
                : "bg-background hover:bg-foreground/5"
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export function OrderBrandForm({
  brandId,
  productTitle,
  listedPrice,
}: {
  brandId: OrderBrandId;
  productTitle: string;
  listedPrice: number;
}) {
  const brand = orderBrand(brandId);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [occasion, setOccasion] = useState<string>(brand.occasions[0]);
  const [card, setCard] = useState("");
  const [budget, setBudget] = useState<string>(brand.budgets[0]);
  const [receive, setReceive] = useState<string>(brand.receive[0]);
  const [address, setAddress] = useState("");
  const [pending, setPending] = useState(false);
  const budgets = budgetsFor(listedPrice, brand.budgets);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const isoDate = toIsoDate(date);
    if (!name.trim() || phone.replace(/\D/g, "").length < 11) {
      toast.error("Нужны имя и номер");
      return;
    }
    if (!isoDate) {
      toast.error("Дата в формате дд.мм.гггг, не раньше сегодня");
      return;
    }
    if (receive === "Доставка" && !address.trim()) {
      toast.error("Напишите, куда привезти");
      return;
    }

    const budgetText =
      budget === "Как на фото"
        ? `Как на фото, ${listedPrice.toLocaleString("ru-RU")} ₽`
        : budget;
    const noteText = card.trim() ? card.trim() : brand.noteEmpty;
    const summary = [
      `${productTitle}. дата ${isoDate}. повод ${occasion}. бюджет ${budgetText}. ${brand.noteKey}: ${noteText}. получение ${receive}`,
      receive === "Доставка" ? `адрес: ${address.trim()}` : "",
      `метка ${brand.itemLabel}`,
    ]
      .filter(Boolean)
      .join(". ");

    setPending(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand: brandId,
          name: name.trim(),
          phone,
          summary,
        }),
      });
      if (!response.ok) {
        throw new Error("lead");
      }
      toast.success("Заявка ушла");
      setName("");
      setPhone("");
      setDate("");
      setCard("");
      setAddress("");
    } catch {
      toast.error("Не отправилось, попробуйте ещё раз");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="space-y-1">
        <Label htmlFor={`${brandId}-date`}>Дата</Label>
        <Input
          id={`${brandId}-date`}
          value={date}
          placeholder="дд.мм.гггг"
          inputMode="numeric"
          onChange={(event) => setDate(formatRuDate(event.target.value))}
          required
        />
      </div>
      <div className="space-y-1">
        <Label>Повод</Label>
        <Chips value={occasion} options={brand.occasions} onChange={setOccasion} />
      </div>
      <div className="space-y-1">
        <Label htmlFor={`${brandId}-card`}>{brand.noteLabel}</Label>
        <Input
          id={`${brandId}-card`}
          value={card}
          placeholder="Если не нужна, оставьте пустым"
          onChange={(event) => setCard(event.target.value)}
        />
      </div>
      <div className="space-y-1">
        <Label>Бюджет</Label>
        <Chips value={budget} options={budgets} onChange={setBudget} />
      </div>
      <div className="space-y-1">
        <Label>Как получить</Label>
        <Chips value={receive} options={brand.receive} onChange={setReceive} />
      </div>
      {receive === "Доставка" ? (
        <div className="space-y-1">
          <Label htmlFor={`${brandId}-address`}>Куда привезти</Label>
          <Input
            id={`${brandId}-address`}
            value={address}
            onChange={(event) => setAddress(event.target.value)}
          />
        </div>
      ) : null}
      <div className="space-y-1">
        <Label htmlFor={`${brandId}-name`}>Имя</Label>
        <Input
          id={`${brandId}-name`}
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor={`${brandId}-phone`}>Номер</Label>
        <Input
          id={`${brandId}-phone`}
          inputMode="tel"
          value={phone}
          placeholder="+7 900 000-00-00"
          onChange={(event) => setPhone(formatRuMobile(event.target.value))}
          required
        />
      </div>
      <Button
        type="submit"
        disabled={pending}
        className="w-full rounded-none border-2 border-foreground bg-accent text-accent-foreground hover:bg-foreground hover:text-background"
      >
        Оставить заявку
      </Button>
    </form>
  );
}
