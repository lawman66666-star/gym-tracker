import { weekdayName } from "@/lib/dates";
import { dayKind, exerciseName } from "@/lib/exercises";
import { text, type Lang } from "@/lib/text";
import type { ProgramItem } from "@/lib/types";
import { DeleteButton } from "./DeleteButton";
import { Disc } from "./Plates";

/** أيام البرنامج وتمارينها، مع زر حذف لكل تمرين */
export function ProgramDays({ program, lang, remove }: { program: ProgramItem[]; lang: Lang; remove: (f: FormData) => Promise<void> }) {
  const t = text[lang];
  const days = [0, 1, 2, 3, 4, 5, 6].map((d) => ({ d, list: program.filter((p) => p.weekday === d) })).filter((x) => x.list.length);
  return (
    <div className="program">
      {days.map(({ d, list }) => (
        <section key={d} className={`panel ${dayKind(list)}`}>
          <h3>{weekdayName(d, lang)}</h3>
          <p className="quiet">{t[dayKind(list)]}</p>
          <ul>
            {list.map((p) => (
              <li key={p.id}>
                <Disc exercise={p.exercise} />
                <span>{exerciseName(p.exercise, lang)}</span>
                <strong dir="ltr">{p.sets} × {p.reps_min === p.reps_max ? p.reps_min : `${p.reps_min}–${p.reps_max}`}</strong>
                <DeleteButton action={remove} id={p.id} lang={lang} what={exerciseName(p.exercise, lang)} icon />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
