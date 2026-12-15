import type { Lang } from "./text";

// أرقام 123 وتقويم ميلادي في اللغتين
const locale = { ar: "ar-u-nu-latn-ca-gregory", en: "en-GB" };

/** يوم محفوظ بلا وقت مثل 2026-12-15 */
export const showDay = (day: string, lang: Lang) =>
  new Intl.DateTimeFormat(locale[lang], { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));

/** اسم اليوم القصير للشريط الأسبوعي */
export const shortDay = (n: number, lang: Lang) => (lang === "ar" ? weekdayName(n, lang).replace(/^ال/, "") : weekdayName(n, lang).slice(0, 3));

/** 0 = الأحد */
export const weekdayName = (n: number, lang: Lang) =>
  new Intl.DateTimeFormat(locale[lang], { weekday: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2023, 0, 1 + n)));

/** وقت من اليوم مثل 18:30 */
export const showTime = (time: string, lang: Lang) =>
  new Intl.DateTimeFormat(locale[lang], { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "UTC" }).format(new Date(`2023-01-01T${time.slice(0, 5)}:00Z`));

/** لحظة حقيقية بتوقيت الجهاز. تُستخدم في المتصفح فقط */
export const showMoment = (iso: string, lang: Lang, what: "time" | "both") =>
  new Intl.DateTimeFormat(locale[lang], { ...(what === "both" && { weekday: "short", day: "numeric", month: "short" }), hour: "numeric", minute: "2-digit", hour12: true }).format(new Date(iso));

/** يوم الجهاز بصيغة 2026-12-15 */
export const localDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
