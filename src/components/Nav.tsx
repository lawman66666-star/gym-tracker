"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { text, type Lang, type Text } from "@/lib/text";

const pages: [string, keyof Text][] = [["", "home"], ["workouts", "workouts"], ["records", "records"], ["schedule", "schedule"]];

export function Nav({ lang }: { lang: Lang }) {
  const t = text[lang], path = usePathname();
  return (
    <nav className="nav" aria-label={t.menu}>
      <div className="wrap">
        {pages.map(([page, label]) => {
          const href = `/${lang}${page && `/${page}`}`;
          return <Link key={page} href={href} aria-current={path === href ? "page" : undefined}>{t[label]}</Link>;
        })}
      </div>
    </nav>
  );
}
