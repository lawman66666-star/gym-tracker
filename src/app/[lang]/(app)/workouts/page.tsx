import type { Metadata } from "next";
import Link from "next/link";
import { DeleteButton } from "@/components/DeleteButton";
import { WorkoutForm } from "@/components/WorkoutForm";
import { WorkoutLine } from "@/components/WorkoutLine";
import { showDay } from "@/lib/dates";
import { db, requireUser, rows } from "@/lib/db";
import { exerciseName, isReady } from "@/lib/exercises";
import { deleteWorkout } from "@/lib/gym-actions";
import { pageText, type PageProps } from "@/lib/page";
import { programColumns, workoutColumns, type ProgramItem, type Workout } from "@/lib/types";

export const generateMetadata = async (p: PageProps): Promise<Metadata> => ({ title: (await pageText(p)).t.workouts });

type Search = { exercise?: string | string[]; edit?: string; log?: string; show?: string };

export default async function Page({ params, searchParams }: PageProps & { searchParams: Promise<Search> }) {
  const { lang, t } = await pageText({ params });
  await requireUser(lang);
  const q = await searchParams;
  const only = typeof q.exercise === "string" ? q.exercise : "";
  const show = Math.min(Math.max(Number(q.show) || 50, 50), 900), edit = Number(q.edit) || 0;
  // log: تمرين من البرنامج نجهّز خاناته بآخر وزن
  const log = !edit && typeof q.log === "string" ? q.log : "";

  const supabase = await db();
  let list = supabase.from("workouts").select(workoutColumns).order("trained_on", { ascending: false }).order("id", { ascending: false }).limit(show + 1);
  if (only) list = list.eq("exercise", only);
  const [found, names, editing, goal, last] = await Promise.all([
    list, supabase.from("workouts").select("exercise").order("id", { ascending: false }),
    edit ? supabase.from("workouts").select(workoutColumns).eq("id", edit) : null,
    log ? supabase.from("program").select(programColumns).eq("exercise", log).limit(1) : null,
    log ? supabase.from("workouts").select("weight_kg").eq("exercise", log).order("trained_on", { ascending: false }).order("id", { ascending: false }).limit(1) : null,
  ]);
  const all = rows<Workout>(found), workouts = all.slice(0, show);
  const used = [...new Set(rows<{ exercise: string }>(names).map((x) => x.exercise))];
  const target = goal ? rows<ProgramItem>(goal)[0] : undefined;
  const row = editing ? rows<Workout>(editing)[0]
    : target && { exercise: log, sets: target.sets, reps: target.reps_max, weight_kg: rows<{ weight_kg: number }>(last!)[0]?.weight_kg };
  const own = [...new Set([...used, ...(target ? [log] : [])])].filter((n) => !isReady(n));
  const days = Map.groupBy(workouts, (w) => w.trained_on);
  const link = (x: Record<string, string>) => `/${lang}/workouts?${new URLSearchParams({ ...(only && { exercise: only }), ...x })}`;

  return (
    <div className="two form-first">
      <WorkoutForm key={edit || log || "new"} lang={lang} own={own} row={row} />
      <section>
        <h1>{t.diary}</h1>
        {used.length > 1 && (
          <nav className="chips" aria-label={t.filter}>
            <Link href={`/${lang}/workouts`} aria-current={only ? undefined : "true"}>{t.all}</Link>
            {used.map((n) => <Link key={n} href={`/${lang}/workouts?exercise=${encodeURIComponent(n)}`} aria-current={only === n ? "true" : undefined}>{exerciseName(n, lang)}</Link>)}
          </nav>
        )}
        {!workouts.length && <p className="empty">{only ? t.noMatch : t.noWorkouts}</p>}
        {[...days].map(([day, list]) => (
          <div key={day} className="day panel">
            <div className="head"><h2>{showDay(day, lang)}</h2><p className="quiet">{t.total} <bdi>{Math.round(list.reduce((n, w) => n + w.sets * w.reps * w.weight_kg, 0)).toLocaleString("en")}</bdi> {t.kg}</p></div>
            <ul>
              {list.map((w) => (
                <WorkoutLine key={w.id} w={w} lang={lang}>
                  <Link className="text-btn" href={link({ edit: String(w.id) })}>{t.edit}<span className="sr"> {exerciseName(w.exercise, lang)}</span></Link>
                  <DeleteButton action={deleteWorkout} id={w.id} lang={lang} what={exerciseName(w.exercise, lang)} />
                </WorkoutLine>
              ))}
            </ul>
          </div>
        ))}
        {all.length > show && <p><Link className="btn btn-line" scroll={false} href={link({ show: String(show + 50) })}>{t.older}</Link></p>}
      </section>
    </div>
  );
}
