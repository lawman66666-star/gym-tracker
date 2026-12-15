"use client";
import { useActionState } from "react";
import { makeSummary } from "@/lib/gym-actions";
import { text, type Lang } from "@/lib/text";
import { Moment } from "./clock";
import { Message } from "./Message";

export type SavedSummary = { body: string; created_at: string };

export function Summary({ lang, last }: { lang: Lang; last?: SavedSummary }) {
  const t = text[lang];
  const [state, action, pending] = useActionState(makeSummary, {});
  return (
    <section className="panel summary">
      <div className="head"><h2>{t.summary}</h2>{last && <p className="quiet"><Moment iso={last.created_at} lang={lang} /></p>}</div>
      {last && <p className="summary-text">{last.body}</p>}
      <Message state={state} lang={lang} />
      <form action={action} className="actions">
        <input type="hidden" name="lang" value={lang} />
        <button className="btn btn-dark" disabled={pending}>{pending ? t.writing : last ? t.summaryAgain : t.summaryMake}</button>
      </form>
      <p className="quiet">{t.summaryHelp}</p>
    </section>
  );
}
