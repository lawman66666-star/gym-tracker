"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { text, type Lang, type Text } from "@/lib/text";

// الرابط، والاسم، ورسم الأيقونة
const pages: [string, keyof Text, string][] = [
  ["", "home", "M4 11 12 4l8 7v9h-5v-6H9v6H4z"],
  ["workouts", "workouts", "M7 12h10M4 9v6M7 6v12M17 6v12M20 9v6"],
  ["records", "records", "M5 20v-7h4v7M10 20V5h4v15M15 20v-10h4v10M3 20h18"],
  ["schedule", "schedule", "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"],
];

export function Nav({ lang }: { lang: Lang }) {
  const t = text[lang], path = usePathname();
  return (
    <nav className="nav" aria-label={t.menu}>
      
        {pages.map(([page, label, d]) => {
          const href = `/${lang}${page && `/${page}`}`;
          return <Link key={page} href={href} aria-current={path === href ? "page" : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{t[label]}</Link>;
        })}
    </nav>
  );
}
