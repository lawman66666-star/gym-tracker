"use client";
import { startTransition, useActionState, useState } from "react";
import { weekdayName } from "@/lib/dates";
import { savePlan } from "@/lib/gym-actions";
import { text, type Lang } from "@/lib/text";
import type { PlanDay } from "@/lib/types";
import { Message } from "./Message";

export function PlanForm({ lang, plan }: { lang: Lang; plan: PlanDay[] }) {
  const t = text[lang];
  const [state, action, pending] = useActionState(savePlan, {});
  return (
    <form className="card plan" noValidate onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); startTransition(() => action(f)); }}>
      <h2>{t.gymTimes}</h2>
      <p>{t.planHelp}</p>
      <input type="hidden" name="lang" value={lang} />
      <ul>{[0, 1, 2, 3, 4, 5, 6].map((d) => <Day key={d} d={d} lang={lang} saved={plan.find((p) => p.weekday === d)} />)}</ul>
      <Message state={state} lang={lang} />
      <button className="btn btn-red" disabled={pending}>{pending ? t.wait : t.savePlan}</button>
    </form>
  );
}

function Day({ d, lang, saved }: { d: number; lang: Lang; saved?: PlanDay }) {
  const t = text[lang], name = weekdayName(d, lang);
  const [on, setOn] = useState(!!saved);
  return (
    <li>
      <label className="check"><input type="checkbox" name={`on${d}`} checked={on} onChange={(e) => setOn(e.target.checked)} />{name}</label>
      {on && (
        <div className="times">
          <label>{t.leaveAt}<input type="time" name={`leave${d}`} aria-label={`${t.leaveAt} ${name}`} defaultValue={saved?.leave_at.slice(0, 5) ?? "18:00"} /></label>
          <label>{t.returnAt}<input type="time" name={`return${d}`} aria-label={`${t.returnAt} ${name}`} defaultValue={saved?.return_at.slice(0, 5) ?? "19:30"} /></label>
        </div>
      )}
    </li>
  );
}
