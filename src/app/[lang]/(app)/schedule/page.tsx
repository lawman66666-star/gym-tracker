import type { Metadata } from "next";
import { Moment } from "@/components/clock";
import { DeleteButton } from "@/components/DeleteButton";
import { PlanForm } from "@/components/PlanForm";
import { Disc } from "@/components/Plates";
import { ProgramForm } from "@/components/ProgramForm";
import { StarterButton } from "@/components/StarterButton";
import { weekdayName } from "@/lib/dates";
import { db, requireUser, rows } from "@/lib/db";
import { dayKind, exerciseName, isReady } from "@/lib/exercises";
import { deleteProgramItem, deleteVisit } from "@/lib/gym-actions";
import { pageText, type PageProps } from "@/lib/page";
import { programColumns, type PlanDay, type ProgramItem, type Visit } from "@/lib/types";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.schedule });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  await requireUser(lang);
  const supabase = await db();
  const [a, b, c] = await Promise.all([
    supabase.from("weekly_plan").select("weekday,leave_at,return_at").order("weekday"),
    supabase.from("visits").select("id,left_at,returned_at").order("left_at", { ascending: false }).limit(30),
    supabase.from("program").select(programColumns).order("id"),
  ]);
  const plan = rows<PlanDay>(a), visits = rows<Visit>(b), program = rows<ProgramItem>(c);
  const days = [0, 1, 2, 3, 4, 5, 6].map((d) => ({ d, list: program.filter((p) => p.weekday === d) })).filter((x) => x.list.length);
  const own = [...new Set(program.map((p) => p.exercise))].filter((x) => !isReady(x));
  const took = (v: Visit) => {
    const m = Math.round((Date.parse(v.returned_at!) - Date.parse(v.left_at)) / 60e3), h = Math.floor(m / 60);
    return h ? `${h} ${t.hour} ${m % 60} ${t.minute}` : `${m} ${t.minute}`;
  };
  return (
    <>
      <h1>{t.schedule}</h1>
      <section className="block">
        <h2>{t.program}</h2>
        {!days.length && <div className="panel"><StarterButton lang={lang} /></div>}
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
                    <DeleteButton action={deleteProgramItem} id={p.id} lang={lang} what={exerciseName(p.exercise, lang)} icon />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <details className="panel add"><summary>{t.addToProgram}</summary><ProgramForm lang={lang} own={own} /></details>
      </section>
      <div className="two" id="times">
        <div className="stack">
          <PlanForm lang={lang} plan={plan} />
          {plan.length > 0 && <><a className="btn btn-dark" href={`/${lang}/calendar`} download="gym.ics">{t.calendar}</a><p className="quiet">{t.calendarHelp}</p></>}
        </div>
        <section className="panel">
          <h2>{t.visits}</h2>
          {!visits.length && <p className="empty">{t.noVisits}</p>}
          <ul>
            {visits.map((v) => (
              <li key={v.id} className="line">
                <div>
                  <h3><Moment iso={v.left_at} lang={lang} /></h3>
                  <p>{v.returned_at ? <>{t.returnedAt} <Moment iso={v.returned_at} lang={lang} what="time" /></> : <strong>{t.still}</strong>}</p>
                </div>
                <strong>{v.returned_at && <bdi>{took(v)}</bdi>}</strong>
                <div className="line-tools"><DeleteButton action={deleteVisit} id={v.id} lang={lang} what={t.visits} /></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
