export type LeadSummaryField = {
  label: string;
  value: string;
};

function formatLeadDate(value: string) {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    return value;
  }
  return `${match[3]}.${match[2]}.${match[1]}`;
}

function parseCakeLead(summary: string): LeadSummaryField[] | null {
  if (!/дата \d{4}-\d{2}-\d{2}/.test(summary) || !/вес /.test(summary)) {
    return null;
  }

  const fields: LeadSummaryField[] = [];
  const cake = summary.split(/\. дата /)[0]?.trim();
  if (cake) {
    fields.push({ label: "Торт", value: cake });
  }

  const date = summary.match(/дата (\d{4}-\d{2}-\d{2})/);
  if (date) {
    fields.push({ label: "Дата", value: formatLeadDate(date[1]) });
  }

  const weight = summary.match(/вес (.+?)(?:\. |$)/);
  if (weight) {
    fields.push({ label: "Вес", value: weight[1] });
  }

  const filling = summary.match(/начинка (.+?)(?:\. |$)/);
  if (filling) {
    fields.push({ label: "Начинка", value: filling[1] });
  }

  const decor = summary.match(/декор (.+?)(?:\. |$)/);
  if (decor) {
    fields.push({ label: "Декор", value: decor[1] });
  }

  const base = summary.match(/база (.+?)(?:\. |$)/);
  if (base) {
    fields.push({ label: "База", value: base[1] });
  }
  if (summary.includes("оформление по эскизу")) {
    fields.push({ label: "Оформление", value: "по эскизу, без цифры" });
  }

  const inscription = summary.match(/надпись: (.+?)(?:\. |$)/);
  if (inscription) {
    fields.push({ label: "Надпись", value: inscription[1] });
  } else if (summary.includes("без надписи")) {
    fields.push({ label: "Надпись", value: "нет" });
  }

  if (summary.includes("есть картинка оформления")) {
    fields.push({ label: "Картинка", value: "есть" });
  } else if (summary.includes("без картинки")) {
    fields.push({ label: "Картинка", value: "нет" });
  }

  const pickup = summary.match(/(Самовывоз(?:, [^.]+)?|Доставка)(?:\. |$)/);
  if (pickup) {
    fields.push({ label: "Получение", value: pickup[1] });
  }

  const address = summary.match(
    /адрес: (.+?)(?:\. (?:первый заказ|бронь даты)|$)/
  );
  if (address) {
    fields.push({
      label: "Адрес",
      value: address[1].replace(/\.$/, "").trim(),
    });
  }

  if (summary.includes("первый заказ минус 5%")) {
    fields.push({ label: "Условие", value: "первый заказ минус 5%" });
  } else {
    const hold = summary.match(/бронь даты[^.]+/);
    if (hold) {
      fields.push({ label: "Условие", value: hold[0] });
    }
  }

  return fields.length > 1 ? fields : null;
}

function parseLooseLead(summary: string): LeadSummaryField[] {
  const parts = summary
    .split(/\.\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length <= 1) {
    return [{ label: "Заявка", value: summary }];
  }

  return parts.map((part, index) => {
    const labeled = part.match(/^([^:]{1,28}):\s*(.+)$/);
    if (labeled) {
      return { label: labeled[1], value: labeled[2] };
    }
    return { label: index === 0 ? "Заявка" : "Ещё", value: part };
  });
}

export function leadSummaryFields(summary: string): LeadSummaryField[] {
  return (
    parseCakeLead(summary) ??
    parseBuketLead(summary) ??
    parsePhotoLead(summary) ??
    parseSloyLead(summary) ??
    parseLooseLead(summary)
  );
}

function parseBuketLead(summary: string): LeadSummaryField[] | null {
  if (
    !/дата (?:\d{4}-\d{2}-\d{2}|\d{2}\.\d{2}\.\d{4})/.test(summary) ||
    !/повод /.test(summary)
  ) {
    return null;
  }

  const fields: LeadSummaryField[] = [];
  const mark = summary.match(/метка ([^.]+)/);
  const title = summary.split(/\. дата /)[0]?.trim();
  if (title) {
    fields.push({ label: mark?.[1]?.trim() || "Букет", value: title });
  }

  const date = summary.match(/дата (\d{4}-\d{2}-\d{2}|\d{2}\.\d{2}\.\d{4})/);
  if (date) {
    fields.push({ label: "Дата", value: formatLeadDate(date[1]) });
  }

  const occasion = summary.match(/повод (.+?)(?:\. |$)/);
  if (occasion) {
    fields.push({ label: "Повод", value: occasion[1] });
  }

  const budget = summary.match(/бюджет (.+?)(?:\. |$)/);
  if (budget) {
    fields.push({ label: "Бюджет", value: budget[1] });
  }

  const inscription = summary.match(/надпись: (.+?)(?:\. |$)/);
  const card = summary.match(/открытка: (.+?)(?:\. |$)/);
  if (inscription) {
    fields.push({ label: "Надпись", value: inscription[1] });
  } else if (card) {
    fields.push({ label: "Открытка", value: card[1] });
  }

  const receive = summary.match(/получение (.+?)(?:\. |$)/);
  if (receive) {
    fields.push({ label: "Получение", value: receive[1] });
  }

  const address = summary.match(/адрес: (.+?)(?:\. метка |$)/);
  if (address) {
    fields.push({
      label: "Адрес",
      value: address[1].replace(/\.$/, "").trim(),
    });
  }

  return fields.length > 1 ? fields : null;
}

function parseSloyLead(summary: string): LeadSummaryField[] | null {
  if (!/дата \d{4}-\d{2}-\d{2}/.test(summary) || !/цвет /.test(summary)) {
    return null;
  }

  const fields: LeadSummaryField[] = [];
  const title = summary.split(/\. дата /)[0]?.trim();
  if (title) {
    fields.push({ label: "Деталь", value: title });
  }

  const date = summary.match(/дата (\d{4}-\d{2}-\d{2})/);
  if (date) {
    fields.push({ label: "Дата", value: formatLeadDate(date[1]) });
  }

  const color = summary.match(/цвет (.+?)(?:\. |$)/);
  if (color) {
    fields.push({ label: "Цвет", value: color[1] });
  }

  const handling = summary.match(/сдача (.+?)(?:\. |$)/);
  if (handling) {
    fields.push({ label: "Сдача", value: handling[1] });
  }

  if (summary.includes("есть фото детали")) {
    fields.push({ label: "Фото", value: "есть" });
  } else if (summary.includes("без фото")) {
    fields.push({ label: "Фото", value: "нет" });
  }

  const note = summary.match(/пожелание: (.+)$/);
  if (note) {
    fields.push({
      label: "Пожелание",
      value: note[1].replace(/\.$/, "").trim(),
    });
  }

  return fields.length > 1 ? fields : null;
}

function parsePhotoLead(summary: string): LeadSummaryField[] | null {
  if (!/дата \d{4}-\d{2}-\d{2}/.test(summary) || !/формат /.test(summary)) {
    return null;
  }

  const fields: LeadSummaryField[] = [];
  const title = summary.split(/\. дата /)[0]?.trim();
  if (title) {
    fields.push({ label: "Съёмка", value: title });
  }

  const date = summary.match(/дата (\d{4}-\d{2}-\d{2})/);
  if (date) {
    fields.push({ label: "Дата", value: formatLeadDate(date[1]) });
  }

  const format = summary.match(/формат (.+?)(?:\. |$)/);
  if (format) {
    fields.push({ label: "Формат", value: format[1] });
  }

  const hours = summary.match(/часы (.+?)(?:\. |$)/);
  if (hours) {
    fields.push({ label: "Часы", value: hours[1] });
  }

  const place = summary.match(/место (.+?)(?:\. |$)/);
  if (place) {
    fields.push({ label: "Место", value: place[1] });
  }

  const extra = summary.match(/доплата (.+?)(?:\. |$)/);
  if (extra) {
    fields.push({ label: "Доплата", value: extra[1] });
  } else if (summary.includes("без доплат")) {
    fields.push({ label: "Доплата", value: "нет" });
  }

  const note = summary.match(/пожелание: (.+)$/);
  if (note) {
    fields.push({ label: "Пожелание", value: note[1].replace(/\.$/, "").trim() });
  }

  return fields.length > 1 ? fields : null;
}
