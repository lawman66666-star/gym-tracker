"use client";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/text";

export function LangSwitch({ lang }: { lang: Lang }) {
  const other = lang === "ar" ? "en" : "ar";
  // رابط عادي: يعيد تحميل الصفحة ليتغير الاتجاه بالكامل
  return <a className="tool" href={usePathname().replace(/^\/(ar|en)/, `/${other}`)} lang={other}>{other === "ar" ? "العربية" : "English"}</a>;
}
