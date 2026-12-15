"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { localDay, shortDay, weekdayName } from "@/lib/dates";
import { dayKind, exerciseName, muscleOf, muscles } from "@/lib/exercises";
import { text, type Lang } from "@/lib/text";
import type { Done, PlanDay, ProgramItem, Visit } from "@/lib/types";
import { useNow } from "./clock";
import { GymNow } from "./GymNow";
import { BarArt, Disc } from "./Plates";
import { StarterButton } from "./StarterButton";

type Props = { lang: Lang; plan: PlanDay[]; visits: Visit[]; program: ProgramItem[]; done: Done[]; children?: ReactNode };
const sum = (list: { sets: number }[]) => list.reduce((n, x) => n + x.sets, 0);

/** الصفحة الرئيسية: الحالة الآن، وأيام الأسبوع، وتمارين اليوم المختار */
export function Today({ lang, plan, visits, program, done, children }: Props) {
  const t = text[lang], now = useNow();
  const [chosen, choose] = useState<number | null>(null);
  if (now === null) return <section className="now" aria-busy="true" />;

  const today = new Date(now).getDay();
  // في يوم الراحة نعرض أول يوم تمرين بعده
  const coming = [0, 1, 2, 3, 4, 5, 6].map((i) => (today + i) % 7).find((d) => program.some((p) => p.weekday === d));
  const day = chosen ?? coming ?? today;
  const dates = [0, 1, 2, 3, 4, 5, 6].map((d) => { const x = new Date(now); x.setDate(x.getDate() - today + d); return x; });
  const keys = dates.map(localDay);
  const week = done.filter((w) => keys.includes(w.trained_on));
  const visited = new Set(visits.map((v) => localDay(new Date(v.left_at))));
  const of = (d: number) => program.filter((p) => p.weekday === d);
  const list = of(day);

  return (
    <div className="home">
      <div className="hero">
        <GymNow lang={lang} plan={plan} visits={visits} kind={dayKind(of(today))} />
        <BarArt />
        <div className="week" role="group" aria-label={t.week}>
          {dates.map((date, d) => {
            const kind = dayKind(of(d)), went = visited.has(keys[d]) || week.some((w) => w.trained_on === keys[d]);
            return (
              <button key={d} type="button" className={`${kind}${d === today ? " is-today" : ""}`} aria-pressed={d === day} onClick={() => choose(d)}>
                <span>{shortDay(d, lang)}</span>
                <strong>{date.getDate()}</strong>
                <i>{went && <b aria-hidden="true">✓ </b>}{t[`${kind}Short`]}</i>
                <span className="sr">{d === today && ` · ${t.today}`}{went && ` · ${t.logged}`}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="home-cols">
        <section className="panel" aria-live="polite">
          <div className="head">
            <h2>{weekdayName(day, lang)}: {t[dayKind(list)]}</h2>
            {list.length > 0 && <p className="quiet">{t.countEx} {list.length} · {t.sets} {sum(list)}</p>}
          </div>
          {!program.length ? <StarterButton lang={lang} /> : !list.length && <p className="empty">{t.restHelp}</p>}
          <ul>
            {list.map((p) => {
              // يُحسب أيضًا إن قدّم العضو تمرين يوم آخر وأدّاه اليوم
              const ready = week.some((w) => w.exercise === p.exercise && [keys[day], keys[today]].includes(w.trained_on));
              const last = done.find((w) => w.exercise === p.exercise), m = muscleOf(p.exercise);
              return (
                <li key={p.id} className="task">
                  <Disc exercise={p.exercise} />
                  <div>
                    <h3>{exerciseName(p.exercise, lang)}</h3>
                    <p>{t[m ?? "otherMuscle"]}{last && last.weight_kg > 0 && <> · {t.lastWeight} <bdi>{last.weight_kg}</bdi> {t.kg}</>}</p>
                  </div>
                  <strong className="target" dir="ltr">{p.sets} × {p.reps_min === p.reps_max ? p.reps_min : `${p.reps_min}–${p.reps_max}`}</strong>
                  {ready ? <span className="ok">✓ {t.logged}</span>
                    : <Link className="btn btn-small" href={`/${lang}/workouts?log=${encodeURIComponent(p.exercise)}`}>{t.logIt}<span className="sr"> {exerciseName(p.exercise, lang)}</span></Link>}
                </li>
              );
            })}
          </ul>
        </section>

        <div className="home">
        {program.length > 0 && (
          <section className="panel">
            <h2>{t.muscleWeek}</h2>
            <p className="quiet">{t.muscleHelp}</p>
            <ul className="meters">
              {muscles.map((m) => {
                const goal = sum(program.filter((p) => muscleOf(p.exercise) === m)), got = sum(week.filter((w) => muscleOf(w.exercise) === m));
                return goal > 0 && (
                  <li key={m}>
                    <p><span>{t[m]}</span><span><strong>{got}</strong> {t.of} {goal}</span></p>
                    <div className={`meter ${m}`}><i style={{ inlineSize: `${Math.min(100, (got / goal) * 100)}%` }} /></div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        {children}
        </div>
      </div>
    </div>
  );
}
