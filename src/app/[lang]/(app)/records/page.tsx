import type { Metadata } from "next";
import Link from "next/link";
import { Barbell, Disc } from "@/components/Plates";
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
            <div>
              <h2><Disc exercise={r.exercise} />{exerciseName(r.exercise, lang)}</h2>
              <p className="quiet">{showDay(r.achieved_on, lang)}</p>
            </div>
            <Barbell exercise={r.exercise} kg={r.best_weight_kg} lang={lang} />
            <div className="numbers">
              <p><strong className="big">{r.best_weight_kg ? <><bdi>{r.best_weight_kg}</bdi> <small>{t.kg}</small></> : <small>{t.bodyWeight}</small>}</strong><span className="quiet">{t.liftedReal} · {t.reps}&nbsp;{r.best_reps}</span></p>
              <p><strong className="big soft"><bdi>{r.estimated_strength_kg}</bdi> <small>{t.kg}</small></strong><span className="quiet">{t.strength}</span></p>
            </div>
          </li>
        ))}
      </ul>
      {records.length > 0 && <p className="quiet after">{t.platesHelp}</p>}
    </>
  );
}
