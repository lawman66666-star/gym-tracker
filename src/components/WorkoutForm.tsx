"use client";
import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import { saveWorkout } from "@/lib/gym-actions";
import { text, type Lang } from "@/lib/text";
import type { Workout } from "@/lib/types";
import { useToday } from "./clock";
import { ExercisePicker } from "./ExercisePicker";
import { Message } from "./Message";
import { NoteDraft } from "./NoteDraft";
import { PhotoField } from "./PhotoField";

/** row: صف نعدّله، أو قيم جاهزة لتمرين جديد من البرنامج */
type Props = { lang: Lang; own: string[]; row?: Partial<Workout> & { exercise: string } };

export function WorkoutForm({ lang, own, row }: Props) {
  const t = text[lang];
  const [state, action, pending] = useActionState(saveWorkout, {});
  const [busy, setBusy] = useState(false); // نجهّز الصورة
  const draft = state.fresh && <NoteDraft key={state.fresh.id} lang={lang} fresh={state.fresh} />;
  // جاء من قائمة اليوم: نعرض الملاحظة، ثم يعود إلى القائمة ليكمل التمرين التالي
  if (draft && row && !row.id) return (
    <div className="form-side">
      <div className="card"><Message state={state} lang={lang} /><Link className="btn btn-red" href={`/${lang}`}>{t.backToday}</Link></div>
      {draft}
    </div>
  );
  return (
    <div className="form-side">
    {/* نرسل النموذج بأنفسنا حتى لا تُمسح الخانات عند وجود خطأ */}
    <form className="card workout-form" noValidate onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); startTransition(() => action(f)); }}>
      <h2>{row?.id ? t.editWorkout : t.addWorkout}</h2>
      <input type="hidden" name="lang" value={lang} />
      {row && (row.id ? <input type="hidden" name="id" value={row.id} /> : <input type="hidden" name="from_program" value="1" />)}
      <Fields key={state.ok ? state.at : "first"} lang={lang} own={own} row={row} onBusy={setBusy} />
      <Message state={state} lang={lang} />
      <div className="actions">
        <button className="btn btn-red" disabled={pending || busy}>{pending ? t.saving : t.save}</button>
        {row && <Link className="btn btn-line" href={row.id ? `/${lang}/workouts` : `/${lang}`}>{t.cancel}</Link>}
      </div>
    </form>
    {draft}
    </div>
  );
}

function Fields({ lang, own, row, onBusy }: Props & { onBusy: (busy: boolean) => void }) {
  const t = text[lang], today = useToday();
  return (
    <div className="fields">
      <ExercisePicker lang={lang} own={own} start={row?.exercise} />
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
      <PhotoField lang={lang} saved={row?.photo_url} onBusy={onBusy} />
      {row?.id && <div className="field wide"><label htmlFor="note">{t.noteOf}</label><textarea id="note" name="note" rows={3} maxLength={500} defaultValue={row.note ?? ""} /></div>}
    </div>
  );
}
