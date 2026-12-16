import type { ReactNode } from "react";
import { exerciseName } from "@/lib/exercises";
import { text, type Lang } from "@/lib/text";
import type { Workout } from "@/lib/types";
import { Disc } from "./Plates";

/** هل هذا الصف هو نفسه الرقم القياسي المرتبط به؟ */
const isRecord = (w: Workout) => {
  const r = w.personal_records;
  return !!r && w.all_reps_done && r.best_weight_kg === w.weight_kg && r.best_reps === w.reps && r.achieved_on === w.trained_on;
};

export function WorkoutLine({ w, lang, children }: { w: Workout; lang: Lang; children?: ReactNode }) {
  const t = text[lang];
  return (
    <li className="line with-disc">
      {w.photo_url
        ? <a className="photo" href={w.photo_url} target="_blank" rel="noreferrer"><img src={w.photo_url} alt={`${t.photoOf} ${exerciseName(w.exercise, lang)}`} width={64} height={64} loading="lazy" /><Disc exercise={w.exercise} /></a>
        : <span className="photo"><Disc exercise={w.exercise} /></span>}
      <div>
        <h3>{exerciseName(w.exercise, lang)} {isRecord(w) && <span className="tag tag-red">{t.isRecord}</span>}</h3>
        <p>
          {t.sets} {w.sets} · {t.reps} {w.reps}
          {w.feeling && <> · {t[w.feeling]}</>}
          {!w.all_reps_done && <> · <strong>{t.notDone}</strong></>}
        </p>
        {w.note && <p className="note">{w.note}</p>}
      </div>
      <strong className="line-weight">{w.weight_kg ? <><bdi>{w.weight_kg}</bdi> <small>{t.kg}</small></> : <small>{t.bodyWeight}</small>}</strong>
      {children && <div className="line-tools">{children}</div>}
    </li>
  );
}
