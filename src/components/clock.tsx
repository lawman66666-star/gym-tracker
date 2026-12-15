"use client";
import { useSyncExternalStore } from "react";
import { localDay, showMoment } from "@/lib/dates";
import type { Lang } from "@/lib/text";

// الوقت يُقرأ من جهاز العضو لا من الخادم، ويتجدد كل نصف دقيقة
const listen = (changed: () => void) => { const t = setInterval(changed, 15_000); return () => clearInterval(t); };
const tick = () => Math.floor(Date.now() / 30_000) * 30_000;

/** الوقت الآن، أو null قبل أن تعمل الصفحة في المتصفح */
export const useNow = () => useSyncExternalStore<number | null>(listen, tick, () => null);
/** يوم الجهاز، أو نص فارغ على الخادم */
export const useToday = () => useSyncExternalStore(listen, () => localDay(new Date()), () => "");

export function Moment({ iso, lang, what = "both" }: { iso: string; lang: Lang; what?: "time" | "both" }) {
  const ready = useNow() !== null;
  return <time dateTime={iso}>{ready ? showMoment(iso, lang, what) : "…"}</time>;
}
