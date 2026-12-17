"use client";
import { startTransition, useActionState } from "react";
import { weekdayName } from "@/lib/dates";
import { saveProgramItem } from "@/lib/gym-actions";
import { text, type Lang } from "@/lib/text";
import { ExercisePicker } from "./ExercisePicker";
import { Message } from "./Message";

export function ProgramForm({ lang, own, save = saveProgramItem }: { lang: Lang; own: string[]; save?: typeof saveProgramItem }) {
  const t = text[lang];
  const [state, action, pending] = useActionState(save, {});
  return (
    <form className="stack" noValidate onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); startTransition(() => action(f)); }}>
      <input type="hidden" name="lang" value={lang} />
      <p className="quiet">{t.addHelp}</p>
      <div className="fields program-fields">
        <div className="field wide">
          <label htmlFor="weekday">{t.day}</label>
          <select id="weekday" name="weekday">{[0, 1, 2, 3, 4, 5, 6].map((d) => <option key={d} value={d}>{weekdayName(d, lang)}</option>)}</select>
        </div>
        <ExercisePicker key={state.ok ? state.at : "first"} lang={lang} own={own} />
        <div className="field"><label htmlFor="sets">{t.sets}</label><input id="sets" name="sets" type="number" inputMode="numeric" min={1} max={20} defaultValue={3} /></div>
        <div className="field"><label htmlFor="reps_min">{t.repsMin}</label><input id="reps_min" name="reps_min" type="number" inputMode="numeric" min={1} max={100} defaultValue={8} /></div>
        <div className="field"><label htmlFor="reps_max">{t.repsMax}</label><input id="reps_max" name="reps_max" type="number" inputMode="numeric" min={1} max={100} defaultValue={12} /></div>
      </div>
      <Message state={state} lang={lang} />
      <button className="btn btn-red" disabled={pending}>{pending ? t.wait : t.add}</button>
    </form>
  );
}
