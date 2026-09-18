/** Номер для кнопки WhatsApp в демо. Подставьте свой перед показом. */
export const DEMO_WHATSAPP =
  process.env.NEXT_PUBLIC_DEMO_WHATSAPP?.replace(/\D/g, "") || "79000000000";

export function whatsappHref(text: string) {
  return `https://wa.me/${DEMO_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function formatDemoPhone(digits = DEMO_WHATSAPP) {
  const d = digits.replace(/\D/g, "");
  if (d.length === 11) {
    return `+${d[0]} ${d.slice(1, 4)} ${d.slice(4, 7)}-${d.slice(7, 9)}-${d.slice(9)}`;
  }
  return `+${d}`;
}
