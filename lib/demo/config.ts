/** Номер для кнопки WhatsApp в демо. Подставьте свой перед показом. */
export const DEMO_WHATSAPP =
  process.env.NEXT_PUBLIC_DEMO_WHATSAPP?.replace(/\D/g, "") || "79000000000";

export function whatsappHref(text: string) {
  return `https://wa.me/${DEMO_WHATSAPP}?text=${encodeURIComponent(text)}`;
}
