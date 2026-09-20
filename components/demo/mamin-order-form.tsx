"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              "border-2 border-foreground px-3 py-1.5 text-sm",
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
}: {
  productTitle?: string;
  cakeOptions?: string[];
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
  const [address, setAddress] = useState("");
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

    if (needsAddress && !address.trim()) {
      toast.error("Для доставки нужен адрес с подъездом и этажом");
      return;
    }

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
      setAddress("");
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
    <form className="space-y-4" onSubmit={submit}>
      {showCakePicker ? (
        <div className="space-y-2">
          <Label>Какой торт</Label>
          <ChipRow
            value={cake}
            options={[...cakeOptions, MAMIN_OWN_CAKE]}
            onChange={setCake}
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
      <div className="space-y-2">
        <Label htmlFor="mamin-date">Дата торжества</Label>
        <Input
          id="mamin-date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label>Вес</Label>
        <ChipRow value={weight} options={MAMIN_WEIGHTS} onChange={setWeight} />
        <p className="text-xs text-foreground/50">Считаем 150-200 г на человека.</p>
      </div>
      <div className="space-y-2">
        <Label>Начинка</Label>
        <ChipRow value={filling} options={MAMIN_FILLINGS} onChange={setFilling} />
        {needsCustomFilling ? (
          <Input
            value={customFilling}
            onChange={(event) => setCustomFilling(event.target.value)}
            placeholder="Любимый вкус"
          />
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="mamin-ref">Картинка оформления</Label>
        <input
          id="mamin-ref"
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => void onPickReference(event)}
        />
        {reference ? (
          <div className="space-y-2">
            <img
              src={reference}
              alt="Референс оформления"
              className="h-40 w-full border-2 border-foreground object-cover"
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
            className="block cursor-pointer border-2 border-dashed border-foreground px-4 py-6 text-center text-sm text-foreground/70 hover:bg-foreground/5"
          >
            Нажмите, чтобы приложить фото или эскиз
          </label>
        )}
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
      <div className="space-y-2">
        <Label>Как получить</Label>
        <ChipRow value={pickup} options={MAMIN_PICKUP} onChange={setPickup} />
      </div>
      {needsAddress ? (
        <div className="space-y-1">
          <Label htmlFor="mamin-address">Адрес доставки</Label>
          <Textarea
            id="mamin-address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Улица, дом, подъезд, этаж, квартира, удобное время"
          />
        </div>
      ) : null}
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
      <Button
        type="submit"
        disabled={pending}
        size="lg"
        className="h-12 w-full rounded-none border-2 border-foreground bg-accent text-base text-accent-foreground hover:bg-foreground hover:text-background"
      >
        {pending ? "Отправляем…" : "Оставить заявку"}
      </Button>
      <p className="text-xs leading-relaxed text-foreground/50">
        Заявка приходит целиком: дата, вес, начинка, надпись и картинка. За 3-5
        дней до даты берём 1000 ₽ как бронь.
      </p>
    </form>
  );
}
