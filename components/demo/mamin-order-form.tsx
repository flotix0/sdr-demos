"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  MAMIN_FILLINGS,
  MAMIN_OWN_CAKE,
  MAMIN_PICKUP,
  MAMIN_WEIGHTS,
} from "@/lib/demo/mamin";
import { cn } from "@/lib/utils";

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
              "border-2 border-foreground",
              compact ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-sm",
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

export function MaminOrderForm({
  productTitle,
  cakeOptions = [],
  compact = false,
}: {
  productTitle?: string;
  cakeOptions?: string[];
  compact?: boolean;
}) {
  const showCakePicker = !productTitle && cakeOptions.length > 0;
  const [cake, setCake] = useState(productTitle ?? cakeOptions[0] ?? "Торт на заказ");
  const [customCake, setCustomCake] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [weight, setWeight] = useState(MAMIN_WEIGHTS[1]);
  const [filling, setFilling] = useState(MAMIN_FILLINGS[0]);
  const [customFilling, setCustomFilling] = useState("");
  const [inscription, setInscription] = useState("");
  const [pickup, setPickup] = useState(MAMIN_PICKUP[0]);
  const [street, setStreet] = useState("");
  const [house, setHouse] = useState("");
  const [entrance, setEntrance] = useState("");
  const [floor, setFloor] = useState("");
  const [apartment, setApartment] = useState("");
  const [reference, setReference] = useState("");
  const [pending, setPending] = useState(false);

  const needsAddress = pickup === "Доставка";
  const needsCustomFilling = filling === "Напишу свой вкус";
  const needsCustomCake = showCakePicker && cake === MAMIN_OWN_CAKE;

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
      entrance.trim() && `подъезд ${entrance.trim()}`,
      floor.trim() && `этаж ${floor.trim()}`,
      apartment.trim() && `кв. ${apartment.trim()}`,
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
      "бронь даты 1000 ₽",
    ]
      .filter(Boolean)
      .join(". ");

    setPending(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand: "mamin",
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
      setEntrance("");
      setFloor("");
      setApartment("");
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
    <form className={compact ? "space-y-2.5" : "space-y-4"} onSubmit={submit}>
      {showCakePicker ? (
        <div className="space-y-2">
          <Label>Какой торт</Label>
          <ChipRow
            value={cake}
            options={[...cakeOptions, MAMIN_OWN_CAKE]}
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
      <div className={compact ? "grid gap-2.5 sm:grid-cols-2" : "space-y-2"}>
        <div className="space-y-1">
          <Label htmlFor="mamin-date">Дата торжества</Label>
          <Input
            id="mamin-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="mamin-inscription">Надпись на торте</Label>
          <Input
            id="mamin-inscription"
            value={inscription}
            onChange={(event) => setInscription(event.target.value)}
            placeholder="Если не нужна, оставьте пустым"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Вес</Label>
        <ChipRow
          value={weight}
          options={MAMIN_WEIGHTS}
          onChange={setWeight}
          compact={compact}
        />
        <p className="text-xs text-foreground/50">150-200 г на человека.</p>
      </div>
      <div className="space-y-1.5">
        <Label>Начинка</Label>
        <ChipRow
          value={filling}
          options={MAMIN_FILLINGS}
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
        <Label htmlFor="mamin-ref">Картинка оформления</Label>
        <input
          id="mamin-ref"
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
                "border-2 border-foreground object-cover",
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
            htmlFor="mamin-ref"
            className={cn(
              "block cursor-pointer border-2 border-dashed border-foreground text-center text-sm text-foreground/70 hover:bg-foreground/5",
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
          options={MAMIN_PICKUP}
          onChange={setPickup}
          compact={compact}
        />
      </div>
      {needsAddress ? (
        <div className={compact ? "grid gap-2 sm:grid-cols-6" : "grid gap-3 sm:grid-cols-6"}>
          <div className="space-y-1 sm:col-span-4">
            <Label htmlFor="mamin-street">Улица</Label>
            <Input
              id="mamin-street"
              value={street}
              onChange={(event) => setStreet(event.target.value)}
              placeholder="Белинского"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="mamin-house">Дом</Label>
            <Input
              id="mamin-house"
              value={house}
              onChange={(event) => setHouse(event.target.value)}
              placeholder="12"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="mamin-entrance">Подъезд</Label>
            <Input
              id="mamin-entrance"
              value={entrance}
              onChange={(event) => setEntrance(event.target.value)}
              placeholder="2"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="mamin-floor">Этаж</Label>
            <Input
              id="mamin-floor"
              value={floor}
              onChange={(event) => setFloor(event.target.value)}
              placeholder="5"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="mamin-apartment">Квартира</Label>
            <Input
              id="mamin-apartment"
              value={apartment}
              onChange={(event) => setApartment(event.target.value)}
              placeholder="18"
            />
          </div>
        </div>
      ) : null}
      <div className={compact ? "grid gap-2.5 sm:grid-cols-2" : "space-y-4"}>
        <div className="space-y-1">
          <Label htmlFor="mamin-name">Имя</Label>
          <Input
            id="mamin-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Как к вам обращаться"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="mamin-phone">Телефон</Label>
          <Input
            id="mamin-phone"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+7 900 000-00-00"
          />
        </div>
      </div>
      <Button
        type="submit"
        disabled={pending}
        size="lg"
        className={cn(
          "w-full rounded-none border-2 border-foreground bg-accent text-accent-foreground hover:bg-foreground hover:text-background",
          compact ? "h-10 text-sm" : "h-12 text-base"
        )}
      >
        {pending ? "Отправляем…" : "Оставить заявку"}
      </Button>
      <p className="text-xs leading-relaxed text-foreground/50">
        За 3-5 дней до даты берём 1000 ₽ как бронь.
      </p>
    </form>
  );
}
