"use client";
import { text, type Lang } from "@/lib/text";
import { Submit } from "./Submit";

/** يسأل قبل الحذف */
export function DeleteButton({ action, id, lang, what }: { action: (f: FormData) => Promise<void>; id: number; lang: Lang; what: string }) {
  const t = text[lang];
  return (
    <form action={action} onSubmit={(e) => { if (!confirm(`${what}\n${t.sureDel}`)) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="lang" value={lang} />
      <Submit className="text-btn" wait={t.wait}>{t.del}<span className="sr"> {what}</span></Submit>
    </form>
  );
}
