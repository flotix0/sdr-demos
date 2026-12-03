"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  GALKINA_BENTO_WEIGHT,
  GALKINA_CAKE_DECOR,
  GALKINA_FILLINGS,
  GALKINA_OWN_CAKE,
  GALKINA_PICKUP,
  GALKINA_WEIGHTS,
  galkinaDecorOptions,
  galkinaInitialDecor,
  galkinaNeedsSketch,
  galkinaQuote,
} from "@/lib/demo/galkina";
import {
  MAMIN_FILLINGS,
  MAMIN_OWN_CAKE,
  MAMIN_PICKUP,
  MAMIN_WEIGHTS,
} from "@/lib/demo/mamin";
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
  catalogPrices = {},
  listedPrice,
  compact = false,
  brand = "mamin",
}: {
  productTitle?: string;
  cakeOptions?: string[];
  catalogPrices?: Record<string, number>;
  listedPrice?: number;
  compact?: boolean;
  brand?: "mamin" | "galkina";
}) {
  const isGalkina = brand === "galkina";
  const fillings = isGalkina ? GALKINA_FILLINGS : MAMIN_FILLINGS;
  const pickupOptions = isGalkina ? GALKINA_PICKUP : MAMIN_PICKUP;
  const ownCake = isGalkina ? GALKINA_OWN_CAKE : MAMIN_OWN_CAKE;
  const fieldId = isGalkina ? "galkina" : "mamin";
  const showCakePicker = !productTitle && cakeOptions.length > 0;
  const [cake, setCake] = useState(productTitle ?? cakeOptions[0] ?? "Торт на заказ");
  const isBentoProduct = cake.toLowerCase().includes("бенто");
  const weights = isGalkina ? GALKINA_WEIGHTS : MAMIN_WEIGHTS;
  const [customCake, setCustomCake] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [weight, setWeight] = useState(
    isGalkina && cake.toLowerCase().includes("бенто")
      ? GALKINA_BENTO_WEIGHT
      : weights[0]
  );
  const [filling, setFilling] = useState(fillings[0]);
  const [customFilling, setCustomFilling] = useState("");
  const [inscription, setInscription] = useState("");
  const [pickup, setPickup] = useState(pickupOptions[0]);
  const [street, setStreet] = useState("");
  const [house, setHouse] = useState("");
  const [entrance, setEntrance] = useState("");
  const [floor, setFloor] = useState("");
  const [apartment, setApartment] = useState("");
  const [reference, setReference] = useState("");
  const [pending, setPending] = useState(false);
  const isBentoOrder = weight === GALKINA_BENTO_WEIGHT || isBentoProduct;
  const lockedTitle = showCakePicker ? cake : productTitle;
  const decorOptions = isGalkina
    ? galkinaDecorOptions(lockedTitle, isBentoOrder)
    : [];
  const [decor, setDecor] = useState(() =>
    isGalkina ? galkinaInitialDecor(productTitle) : GALKINA_CAKE_DECOR[0]
  );
  const skuPrice = listedPrice ?? catalogPrices[cake];
  const quote = isGalkina
    ? galkinaQuote(weight, decor, isBentoOrder, skuPrice)
    : null;
  const needsSketch = isGalkina && galkinaNeedsSketch(decor);

  const needsAddress = pickup === "Доставка";
  const needsCustomFilling = filling === "Напишу свой вкус";
  const needsCustomCake = showCakePicker && cake === ownCake;

  useEffect(() => {
    if (!isGalkina) {
      return;
    }
    setDecor((current) =>
      decorOptions.includes(current) ? current : decorOptions[0]
    );
  }, [isGalkina, isBentoOrder, lockedTitle]);

  useEffect(() => {
    if (!isGalkina) {
      return;
    }
    if (isBentoProduct && weight !== GALKINA_BENTO_WEIGHT) {
      setWeight(GALKINA_BENTO_WEIGHT);
    }
    if (!isBentoProduct && weight === GALKINA_BENTO_WEIGHT) {
      setWeight(GALKINA_WEIGHTS[0]);
    }
  }, [isGalkina, isBentoProduct, weight]);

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

    if (needsSketch && !reference) {
      toast.error("Приложите эскиз, без него оформление не посчитаю");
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
      isGalkina && `декор ${decor}`,
      quote && quote.summary,
      reference ? "есть картинка оформления" : "без картинки",
      pickup,
      address.trim() && `адрес: ${address.trim()}`,
      isGalkina ? "первый заказ минус 5%" : "бронь даты 1000 ₽",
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
    <form
      className={cn(
        compact ? "space-y-2.5" : "space-y-4",
        isGalkina &&
          "lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-5 lg:gap-y-3 lg:space-y-0"
      )}
      onSubmit={submit}
    >
      {showCakePicker ? (
        <div className={cn("space-y-2", isGalkina && "lg:col-span-2")}>
          <Label htmlFor={`${fieldId}-cake`}>Какой торт</Label>
          {isGalkina ? (
            <select
              id={`${fieldId}-cake`}
              value={cake}
              onChange={(event) => {
                const next = event.target.value;
                setCake(next);
                if (next.toLowerCase().includes("бенто")) {
                  setWeight(GALKINA_BENTO_WEIGHT);
                } else if (weight === GALKINA_BENTO_WEIGHT) {
                  setWeight(GALKINA_WEIGHTS[0]);
                }
              }}
              className="h-10 w-full border-2 border-foreground bg-background px-3 text-sm outline-none"
            >
              {[...cakeOptions, ownCake].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <ChipRow
              value={cake}
              options={[...cakeOptions, ownCake]}
              onChange={setCake}
              compact={compact}
            />
          )}
          {needsCustomCake ? (
            <Input
              value={customCake}
              onChange={(event) => setCustomCake(event.target.value)}
              placeholder="Напишите, какой торт нужен"
            />
          ) : null}
        </div>
      ) : null}
      <div
        className={cn(
          compact ? "grid gap-2.5 sm:grid-cols-2" : "space-y-2",
          isGalkina && "lg:contents"
        )}
      >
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
        {isGalkina && isBentoProduct ? null : (
          <ChipRow
            value={weight}
            options={weights}
            onChange={setWeight}
            compact={compact}
          />
        )}
        <p className="text-xs text-foreground/50">
          {isGalkina && isBentoProduct
            ? "Бенто на 1-2 человека."
            : isGalkina
              ? "Торт считаем 150-200 г на гостя."
              : "150-200 г на человека."}
        </p>
      </div>
      {isGalkina ? (
        <div className={cn("space-y-1.5", "lg:col-span-2")}>
          <Label>{isBentoOrder ? "Оформление бенто" : "Оформление торта"}</Label>
          <ChipRow
            value={decor}
            options={decorOptions}
            onChange={setDecor}
            compact={compact}
          />
          {quote ? (
            <div className="border-2 border-foreground px-3 py-2 text-sm leading-snug">
              {quote.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="space-y-1.5">
        <Label>Начинка</Label>
        <ChipRow
          value={filling}
          options={fillings}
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
            htmlFor={`${fieldId}-ref`}
            className={cn(
              "block cursor-pointer border-2 border-dashed text-center text-sm hover:bg-foreground/5",
              needsSketch
                ? "border-accent bg-accent/10 text-foreground"
                : "border-foreground text-foreground/70",
              compact ? "px-3 py-2.5" : "px-4 py-6"
            )}
          >
            {needsSketch
              ? "Эскиз обязателен, без него оформление не посчитаю"
              : isGalkina
                ? decor === "Как на фото"
                  ? "Можно без картинки, оформление как на фото"
                  : "Можно без картинки, если торт белый"
                : "Приложить фото или эскиз"}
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
        <div
          className={cn(
            compact ? "grid gap-2 sm:grid-cols-6" : "grid gap-3 sm:grid-cols-6",
            isGalkina && "lg:col-span-2"
          )}
        >
          <div className="space-y-1 sm:col-span-4">
            <Label htmlFor={`${fieldId}-street`}>Улица</Label>
            <Input
              id={`${fieldId}-street`}
              value={street}
              onChange={(event) => setStreet(event.target.value)}
              placeholder="Белинского"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor={`${fieldId}-house`}>Дом</Label>
            <Input
              id={`${fieldId}-house`}
              value={house}
              onChange={(event) => setHouse(event.target.value)}
              placeholder="12"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor={`${fieldId}-entrance`}>Подъезд</Label>
            <Input
              id={`${fieldId}-entrance`}
              value={entrance}
              onChange={(event) => setEntrance(event.target.value)}
              placeholder="2"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor={`${fieldId}-floor`}>Этаж</Label>
            <Input
              id={`${fieldId}-floor`}
              value={floor}
              onChange={(event) => setFloor(event.target.value)}
              placeholder="5"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor={`${fieldId}-apartment`}>Квартира</Label>
            <Input
              id={`${fieldId}-apartment`}
              value={apartment}
              onChange={(event) => setApartment(event.target.value)}
              placeholder="18"
            />
          </div>
        </div>
      ) : null}
      <div
        className={cn(
          compact ? "grid gap-2.5 sm:grid-cols-2" : "space-y-4",
          isGalkina && "lg:contents"
        )}
      >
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
          "w-full rounded-none border-2 border-foreground bg-accent text-accent-foreground hover:bg-foreground hover:text-background",
          compact ? "h-10 text-sm" : "h-12 text-base",
          isGalkina && "lg:col-span-2"
        )}
      >
        {pending ? "Отправляем…" : "Оставить заявку"}
      </Button>
      <p
        className={cn(
          "text-xs leading-relaxed text-foreground/50",
          isGalkina && "lg:col-span-2"
        )}
      >
        {isGalkina
          ? "Первый заказ минус 5%. Перезвоним, чтобы подтвердить."
          : "За 3-5 дней до даты берём 1000 ₽ как бронь."}
      </p>
    </form>
  );
}
