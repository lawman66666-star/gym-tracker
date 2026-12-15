import type { Metadata } from "next";
import Link from "next/link";
import { showDay } from "@/lib/dates";
import { db, requireUser, rows } from "@/lib/db";
import { exerciseName } from "@/lib/exercises";
import { pageText, type PageProps } from "@/lib/page";
import type { PersonalRecord } from "@/lib/types";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.records });

export default async function Page(p: PageProps) {
  const { lang, t } = await pageText(p);
  await requireUser(lang);
  const records = rows<PersonalRecord>(await (await db()).from("personal_records")
    .select("id,exercise,best_weight_kg,best_reps,estimated_strength_kg,achieved_on").order("estimated_strength_kg", { ascending: false }));
  return (
    <>
      <h1>{t.records}</h1>
      <p className="lead">{t.recordsHelp}</p>
      {!records.length && <p className="empty">{t.noRecords} <Link className="link" href={`/${lang}/workouts`}>{t.addWorkout}</Link></p>}
      <ul className="records">
        {records.map((r) => (
          <li key={r.id}>
            <h2>{exerciseName(r.exercise, lang)}</h2>
            <p className="big"><bdi>{r.estimated_strength_kg}</bdi> <small>{t.kg}</small></p>
            <p className="big-label">{t.strength}</p>
            <p>{t.liftedReal}: <strong>{r.best_weight_kg ? <><bdi>{r.best_weight_kg}</bdi> {t.kg}</> : t.bodyWeight}</strong> · {t.reps} {r.best_reps}</p>
            <p className="quiet">{showDay(r.achieved_on, lang)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
