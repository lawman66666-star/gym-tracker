"use client";
import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import { exerciseName, exercises, isReady } from "@/lib/exercises";
import { saveWorkout } from "@/lib/gym-actions";
import { text, type Lang } from "@/lib/text";
import type { Workout } from "@/lib/types";
import { useToday } from "./clock";
import { Message } from "./Message";

type Props = { lang: Lang; own: string[]; row?: Workout };

export function WorkoutForm({ lang, own, row }: Props) {
  const t = text[lang];
  const [state, action, pending] = useActionState(saveWorkout, {});
  return (
    // نرسل النموذج بأنفسنا حتى لا تُمسح الخانات عند وجود خطأ
    <form className="card workout-form" noValidate onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); startTransition(() => action(f)); }}>
      <h2>{row ? t.editWorkout : t.addWorkout}</h2>
      <input type="hidden" name="lang" value={lang} />
      {row && <input type="hidden" name="id" value={row.id} />}
      <Fields key={state.ok ? state.at : "first"} lang={lang} own={own} row={row} />
      <Message state={state} lang={lang} />
      <div className="actions">
        <button className="btn btn-red" disabled={pending}>{pending ? t.wait : t.save}</button>
        {row && <Link className="btn btn-line" href={`/${lang}/workouts`}>{t.cancel}</Link>}
      </div>
    </form>
  );
}

function Fields({ lang, own, row }: Props) {
  const t = text[lang], today = useToday();
  const [picked, setPicked] = useState(row ? (isReady(row.exercise) ? row.exercise : `own:${row.exercise}`) : "");
  const names = Object.keys(exercises).sort((a, b) => exercises[a][lang].localeCompare(exercises[b][lang], lang));
  return (
    <div className="fields">
      <div className="field wide">
        <label htmlFor="exercise">{t.exercise}</label>
        <select id="exercise" name="exercise" value={picked} onChange={(e) => setPicked(e.target.value)}>
          <option value="">{t.pick}</option>
          {own.map((n) => <option key={n} value={`own:${n}`}>{n}</option>)}
          {names.map((n) => <option key={n} value={n}>{exerciseName(n, lang)}</option>)}
          <option value="other">{t.other}</option>
        </select>
      </div>
      {picked === "other" && (
        <div className="field wide"><label htmlFor="other">{t.otherName}</label><input id="other" name="other" maxLength={60} autoFocus /></div>
      )}
      <div className="field"><label htmlFor="sets">{t.sets}</label><input id="sets" name="sets" type="number" inputMode="numeric" min={1} max={20} defaultValue={row?.sets} /></div>
      <div className="field"><label htmlFor="reps">{t.reps}</label><input id="reps" name="reps" type="number" inputMode="numeric" min={1} max={100} defaultValue={row?.reps} /></div>
      <div className="field">
        <label htmlFor="weight_kg">{t.weight}</label>
        <input id="weight_kg" name="weight_kg" type="number" inputMode="decimal" min={0} max={500} step="0.01" defaultValue={row?.weight_kg} aria-describedby="weight-help" />
        <small id="weight-help">{t.weightHelp}</small>
      </div>
      <div className="field"><label htmlFor="trained_on">{t.day}</label><input key={today} id="trained_on" name="trained_on" type="date" max={today} defaultValue={row?.trained_on ?? today} /></div>
      <fieldset className="choices wide">
        <legend>{t.feeling}</legend>
        {(["", "great", "good", "tired"] as const).map((x) => (
          <label key={x}><input type="radio" name="feeling" value={x} defaultChecked={(row?.feeling ?? "") === x} /><span>{t[x || "none"]}</span></label>
        ))}
      </fieldset>
      <label className="check wide"><input type="checkbox" name="all_reps_done" defaultChecked={row?.all_reps_done ?? true} />{t.allDone}</label>
    </div>
  );
}
