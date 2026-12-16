"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { saveNote, type Fresh } from "@/lib/gym-actions";
import { text, type Lang } from "@/lib/text";
import { Message } from "./Message";

/** بعد حفظ التمرين: يطلب الملاحظة من دالة سوبابيس وحده، ثم يعرضها لتعديلها قبل حفظها */
export function NoteDraft({ lang, fresh }: { lang: Lang; fresh: Fresh }) {
  const t = text[lang], box = useRef<HTMLElement>(null);
  const [note, setNote] = useState<string | null>(null); // فارغ: ما زال يفكر
  const [failed, setFailed] = useState(false);
  const [closed, close] = useState(false);
  const [state, action, pending] = useActionState(saveNote, {});

  useEffect(() => {
    const stop = new AbortController();
    const timer = setTimeout(async () => {
      box.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      const late = setTimeout(() => stop.abort("late"), 45_000);
      try {
        const answer = await fetch(fresh.url, {
          method: "POST", signal: stop.signal,
          headers: { authorization: `Bearer ${fresh.token}`, apikey: fresh.key, "content-type": "application/json" },
          body: JSON.stringify(fresh.workout),
        });
        const body = await answer.json();
        if (!answer.ok || !body.note) throw new Error("no note");
        setNote(body.note);
      } catch {
        if (stop.signal.aborted && stop.signal.reason !== "late") return;
        setFailed(true); setNote(""); // يكتبها العضو بنفسه
      }
      clearTimeout(late);
    }, 50);
    return () => { clearTimeout(timer); stop.abort(); };
  }, [fresh]);

  if (closed) return null;
  return (
    <section ref={box} className="card note-draft" aria-live="polite">
      <h2>{t.noteTitle} {fresh.workout.exercise}</h2>
      {note === null ? <p className="thinking"><span aria-hidden="true">🤔</span> {t.noteThinking}</p>
        : state.ok ? <><p className="note">{note}</p><Message state={state} lang={lang} /></>
        : (
          <form action={action} className="stack">
            <input type="hidden" name="lang" value={lang} /><input type="hidden" name="id" value={fresh.id} />
            {failed && <p className="error">{t.eNote}</p>}
            <div className="field">
              <label htmlFor="draft">{t.noteEdit}</label>
              <textarea id="draft" name="note" rows={4} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} aria-describedby="draft-help" />
              <small id="draft-help">{t.noteHelp}</small>
            </div>
            <Message state={state} lang={lang} />
            <div className="actions">
              <button className="btn btn-dark" disabled={pending || !note.trim()}>{pending ? t.saving : t.noteSave}</button>
              <button type="button" className="text-btn" onClick={() => close(true)}>{t.noteSkip}</button>
            </div>
          </form>
        )}
    </section>
  );
}
