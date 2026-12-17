import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Disc } from "@/components/Plates";
import { ProgramDays } from "@/components/ProgramDays";
import { ProgramForm } from "@/components/ProgramForm";
import { showDay } from "@/lib/dates";
import { db, requireUser } from "@/lib/db";
import { exerciseName, isReady } from "@/lib/exercises";
import { pageText } from "@/lib/page";
import { deleteMemberProgram, saveMemberProgram } from "@/lib/staff-actions";
import { myRole, type MemberDiary } from "@/lib/staff";

type Props = { params: Promise<{ lang: string; id: string }> };
export const generateMetadata = async (p: Props): Promise<Metadata> => ({ title: (await pageText(p)).t.manage });

export default async function Page({ params }: Props) {
  const { lang, t } = await pageText({ params });
  await requireUser(lang);
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id) || !(await myRole())) notFound();
  const { data, error } = await (await db()).rpc("staff_member", { p_member: id });
  if (error?.code === "42501" || (!error && !data)) notFound();
  if (error) throw new Error(`Supabase: ${error.message}`);
  const { workouts, records, program } = data as MemberDiary;
  const own = [...new Set(program.map((x) => x.exercise))].filter((x) => !isReady(x));
  const weight = (kg: number) => (kg ? <><bdi>{kg}</bdi> <small>{t.kg}</small></> : <small>{t.bodyWeight}</small>);
  return (
    <>
      <p><Link className="link" href={`/${lang}/manage`}>{t.backMembers}</Link></p>
      <h1>{t.memberDiary} <bdi dir="ltr">{id.slice(0, 8)}</bdi></h1>
      <section className="block">
        <h2>{t.program}</h2>
        {!program.length && <p className="empty">{t.noProgram}</p>}
        <ProgramDays program={program} lang={lang} remove={deleteMemberProgram.bind(null, id)} />
        <details className="panel add"><summary>{t.addToProgram}</summary><ProgramForm lang={lang} own={own} save={saveMemberProgram.bind(null, id)} /></details>
      </section>
      <div className="two">
        <section className="panel">
          <h2>{t.records}</h2>
          {!records.length && <p className="empty">{t.noRecords}</p>}
          <ul>{records.map((r) => (
            <li key={r.id} className="line with-disc">
              <Disc exercise={r.exercise} />
              <div><h3>{exerciseName(r.exercise, lang)}</h3><p>{showDay(r.achieved_on, lang)} · {t.reps} <bdi>{r.best_reps}</bdi></p></div>
              <strong className="line-weight">{weight(r.best_weight_kg)}</strong>
            </li>
          ))}</ul>
        </section>
        <section className="panel">
          <h2>{t.diary}</h2>
          <p className="quiet">{t.last50}</p>
          {!workouts.length && <p className="empty">{t.noWorkoutsYet}</p>}
          <ul>{workouts.map((w) => (
            <li key={w.id} className="line with-disc">
              <Disc exercise={w.exercise} />
              <div>
                <h3>{exerciseName(w.exercise, lang)}</h3>
                <p>{showDay(w.trained_on, lang)} · <bdi dir="ltr">{w.sets} × {w.reps}</bdi>{!w.all_reps_done && <> · <strong>{t.notDone}</strong></>}</p>
              </div>
              <strong className="line-weight">{weight(w.weight_kg)}</strong>
            </li>
          ))}</ul>
        </section>
      </div>
    </>
  );
}
