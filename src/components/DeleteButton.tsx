"use client";
import { text, type Lang } from "@/lib/text";
import { Submit } from "./Submit";

/** يسأل قبل الحذف */
export function DeleteButton({ action, id, lang, what, icon }: { action: (f: FormData) => Promise<void>; id: number; lang: Lang; what: string; icon?: boolean }) {
  const t = text[lang];
  return (
    <form action={action} onSubmit={(e) => { if (!confirm(`${what}\n${t.sureDel}`)) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="lang" value={lang} />
      <Submit className={icon ? "x-btn" : "text-btn"} wait={icon ? "…" : t.wait}>{icon ? <><span aria-hidden="true">×</span><span className="sr">{t.del}</span></> : t.del}<span className="sr"> {what}</span></Submit>
    </form>
  );
}
