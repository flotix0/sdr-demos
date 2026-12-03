"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  VENCHIK_BENTO_WEIGHT,
  VENCHIK_FILLINGS,
  VENCHIK_OWN_CAKE,
  VENCHIK_PICKUP,
  VENCHIK_WEIGHTS,
} from "@/lib/demo/venchik";
import { TVOI_PICKUP } from "@/lib/demo/tvoi";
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
    out += ` ${rest.slice(6, 8)}`;
  }
  if (rest.length > 8) {
    out += `-${rest.slice(8, 10)}`;
  }
  return out;
}

function ChipRow({
  value,
  options,
  onChange,
  compact = false,
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  compact?: boolean;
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
              "rounded-full",
              compact ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm",
              active
                ? "bg-foreground text-background"
                : "bg-background ring-1 ring-foreground/15 hover:bg-foreground/5"
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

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

export function VenchikOrderForm({
  brand = "venchik",
  productTitle,
  cakeOptions = [],
  compact = false,
}: {
  brand?: "venchik" | "tvoi";
  productTitle?: string;
  cakeOptions?: string[];
  compact?: boolean;
}) {
  const pickupOptions = brand === "tvoi" ? TVOI_PICKUP : VENCHIK_PICKUP;
  const fieldId = brand === "tvoi" ? "tvoi" : "venchik";
  const footerNote =
    brand === "tvoi"
      ? "Бенто за 4 часа без доплаты. Самовывоз на Уктусе, ул. Рощинская."
      : "За 3-5 дней до даты. Адрес самовывоза пришлём после брони.";
  const showCakePicker = !productTitle && cakeOptions.length > 0;
  const [cake, setCake] = useState(
    productTitle ?? cakeOptions[0] ?? "Торт на заказ"
  );
  const isBento = cake.toLowerCase().includes("бенто");
  const [customCake, setCustomCake] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [weight, setWeight] = useState(
    isBento ? VENCHIK_BENTO_WEIGHT : VENCHIK_WEIGHTS[0]
  );
  const [filling, setFilling] = useState(VENCHIK_FILLINGS[0]);
  const [customFilling, setCustomFilling] = useState("");
  const [inscription, setInscription] = useState("");
  const [pickup, setPickup] = useState(pickupOptions[0]);
  const [street, setStreet] = useState("");
  const [house, setHouse] = useState("");
  const [reference, setReference] = useState("");
  const [pending, setPending] = useState(false);

  const needsAddress = pickup === "Доставка";
  const needsCustomFilling = filling === "Напишу свой вкус";
  const needsCustomCake = showCakePicker && cake === VENCHIK_OWN_CAKE;

  useEffect(() => {
    if (isBento && weight !== VENCHIK_BENTO_WEIGHT) {
      setWeight(VENCHIK_BENTO_WEIGHT);
    }
    if (!isBento && weight === VENCHIK_BENTO_WEIGHT) {
      setWeight(VENCHIK_WEIGHTS[0]);
    }
  }, [isBento, weight]);

  async function onPickReference(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }

    try {
      const data = await compressReference(file);
      setReference(data);
    } catch {
      toast.error("Нужна картинка: jpg, png или фото с телефона");
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    if (!date) {
      toast.error("Укажите дату торжества");
      return;
    }

    if (!name.trim() || !phone.trim()) {
      toast.error("Имя и телефон обязательны");
      return;
    }

    if (needsAddress && (!street.trim() || !house.trim())) {
      toast.error("Для доставки нужны улица и дом");
      return;
    }

    const address = [
      street.trim() && `ул. ${street.trim()}`,
      house.trim() && `д. ${house.trim()}`,
    ]
      .filter(Boolean)
      .join(", ");

    const cakeText = needsCustomCake
      ? customCake.trim() || "свой вариант"
      : cake;
    const fillingText = needsCustomFilling
      ? customFilling.trim() || "вкус уточним"
      : filling;

    const summary = [
      cakeText,
      `дата ${date}`,
      `вес ${weight}`,
      `начинка ${fillingText}`,
      inscription.trim() ? `надпись: ${inscription.trim()}` : "без надписи",
      reference ? "есть картинка оформления" : "без картинки",
      pickup,
      address.trim() && `адрес: ${address.trim()}`,
    ]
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
          image: reference || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error("save failed");
      }

      toast.success("Заявка принята. Перезвоним, чтобы подтвердить.");
      setName("");
      setPhone("");
      setDate("");
      setInscription("");
      setStreet("");
      setHouse("");
      setCustomFilling("");
      setCustomCake("");
      setReference("");
    } catch {
      toast.error("Не удалось отправить заявку");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className={cn(compact ? "space-y-3" : "space-y-4")} onSubmit={submit}>
      {showCakePicker ? (
        <div className="space-y-2">
          <Label htmlFor={`${fieldId}-cake`}>Какой торт</Label>
          <ChipRow
            value={cake}
            options={[...cakeOptions, VENCHIK_OWN_CAKE]}
            onChange={setCake}
            compact={compact}
          />
          {needsCustomCake ? (
            <Input
              value={customCake}
              onChange={(event) => setCustomCake(event.target.value)}
              placeholder="Напишите, какой торт нужен"
            />
          ) : null}
        </div>
      ) : null}
      <div className={compact ? "grid gap-3" : "space-y-2"}>
        <div className="space-y-1">
          <Label htmlFor={`${fieldId}-date`}>Дата торжества</Label>
          <Input
            id={`${fieldId}-date`}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor={`${fieldId}-inscription`}>Надпись на торте</Label>
          <Input
            id={`${fieldId}-inscription`}
            value={inscription}
            onChange={(event) => setInscription(event.target.value)}
            placeholder="Если не нужна, оставьте пустым"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Вес</Label>
        {isBento ? (
          <p className="text-xs text-foreground/50">Бенто на 1-2 человека.</p>
        ) : (
          <>
            <ChipRow
              value={weight}
              options={VENCHIK_WEIGHTS}
              onChange={setWeight}
              compact={compact}
            />
            <p className="text-xs text-foreground/50">150-200 г на человека.</p>
          </>
        )}
      </div>
      <div className="space-y-1.5">
        <Label>Начинка</Label>
        <ChipRow
          value={filling}
          options={VENCHIK_FILLINGS}
          onChange={setFilling}
          compact={compact}
        />
        {needsCustomFilling ? (
          <Input
            value={customFilling}
            onChange={(event) => setCustomFilling(event.target.value)}
            placeholder="Любимый вкус"
          />
        ) : null}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${fieldId}-ref`}>Картинка оформления</Label>
        <input
          id={`${fieldId}-ref`}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => void onPickReference(event)}
        />
        {reference ? (
          <div className="flex items-center gap-3">
            <img
              src={reference}
              alt="Референс оформления"
              className={cn(
                "rounded-xl object-cover ring-1 ring-foreground/10",
                compact ? "h-16 w-16" : "h-40 w-full"
              )}
            />
            <button
              type="button"
              onClick={() => setReference("")}
              className="text-sm underline decoration-foreground/30 underline-offset-4"
            >
              Убрать картинку
            </button>
          </div>
        ) : (
          <label
            htmlFor={`${fieldId}-ref`}
            className={cn(
              "block cursor-pointer rounded-xl border border-dashed border-foreground/25 text-center text-sm text-foreground/65 hover:bg-foreground/5",
              compact ? "px-3 py-2.5" : "px-4 py-6"
            )}
          >
            Приложить фото или эскиз
          </label>
        )}
      </div>
      <div className="space-y-1.5">
        <Label>Как получить</Label>
        <ChipRow
          value={pickup}
          options={pickupOptions}
          onChange={setPickup}
          compact={compact}
        />
      </div>
      {needsAddress ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor={`${fieldId}-street`}>Улица</Label>
            <Input
              id={`${fieldId}-street`}
              value={street}
              onChange={(event) => setStreet(event.target.value)}
              placeholder="Белинского"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor={`${fieldId}-house`}>Дом</Label>
            <Input
              id={`${fieldId}-house`}
              value={house}
              onChange={(event) => setHouse(event.target.value)}
              placeholder="12"
            />
          </div>
        </div>
      ) : null}
      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "space-y-4"}>
        <div className="space-y-1">
          <Label htmlFor={`${fieldId}-name`}>Имя</Label>
          <Input
            id={`${fieldId}-name`}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Как к вам обращаться"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor={`${fieldId}-phone`}>Телефон</Label>
          <Input
            id={`${fieldId}-phone`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(formatRuMobile(event.target.value))}
            placeholder="+7 000 000 00-00"
          />
        </div>
      </div>
      <Button
        type="submit"
        disabled={pending}
        size="lg"
        className={cn(
          "w-full rounded-full bg-accent text-accent-foreground hover:bg-foreground hover:text-background",
          compact ? "h-10 text-sm" : "h-12 text-base"
        )}
      >
        {pending ? "Отправляем…" : "Оставить заявку"}
      </Button>
      <p className="text-xs leading-relaxed text-foreground/45">
        {footerNote}
      </p>
    </form>
  );
}
