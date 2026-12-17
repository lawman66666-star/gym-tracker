"use client";
import { useActionState } from "react";
import { addCoach, removeCoach } from "@/lib/staff-actions";
import { text, type Lang } from "@/lib/text";
import { Message } from "./Message";

/** للمدير العام: تعيين المدرّبين وسحب الدور منهم */
export function Coaches({ lang, coaches }: { lang: Lang; coaches: { id: string; email: string | null }[] }) {
  const t = text[lang];
  const [added, add, adding] = useActionState(addCoach, {});
  const [removed, remove, removing] = useActionState(removeCoach, {});
  const last = (added.at ?? 0) > (removed.at ?? 0) ? added : removed;
  return (
    <section className="panel stack">
      <h2>{t.coaches} <bdi>({coaches.length}/2)</bdi></h2>
      {!coaches.length && <p className="quiet">{t.noCoaches}</p>}
      {coaches.map((c) => (
        <form key={c.id} action={remove} className="coach" onSubmit={(e) => { if (!confirm(t.sureRemove)) e.preventDefault(); }}>
          <input type="hidden" name="lang" value={lang} /><input type="hidden" name="member" value={c.id} />
          <p className="email"><strong dir="ltr">{c.id.slice(0, 8)}</strong><br /><bdi className="quiet" dir="ltr">{c.email}</bdi></p>
          <button className="text-btn" disabled={removing}>{t.removeCoach}<span className="sr"> {c.id.slice(0, 8)}</span></button>
        </form>
      ))}
      {coaches.length < 2 && (
        <form action={add} className="stack" noValidate>
          <input type="hidden" name="lang" value={lang} />
          <p className="quiet">{t.coachHelp}</p>
          <div className="field">
            <label htmlFor="code">{t.coachCode}</label>
            <input id="code" name="code" dir="ltr" autoComplete="off" autoCapitalize="none" maxLength={8} aria-invalid={added.error === "eCode"} />
          </div>
          <button className="btn btn-red" disabled={adding}>{adding ? t.wait : t.addCoach}</button>
        </form>
      )}
      <Message state={last} lang={lang} />
    </section>
  );
}
