import Link from "next/link";
import { GymNow } from "@/components/GymNow";
import { WorkoutLine } from "@/components/WorkoutLine";
import { db, requireUser, rows } from "@/lib/db";
import { pageText, type PageProps } from "@/lib/page";
import { workoutColumns, type PlanDay, type Visit, type Workout } from "@/lib/types";

export default async function Home(p: PageProps) {
  const { lang, t } = await pageText(p);
  await requireUser(lang);
  const supabase = await db();
  const [plan, visits, latest] = await Promise.all([
    supabase.from("weekly_plan").select("weekday,leave_at,return_at").order("weekday"),
    supabase.from("visits").select("id,left_at,returned_at").order("left_at", { ascending: false }).limit(60),
    supabase.from("workouts").select(workoutColumns).order("trained_on", { ascending: false }).order("id", { ascending: false }).limit(4),
  ]);
  const workouts = rows<Workout>(latest);
  return (
    <div className="home">
      <h1 className="sr">{t.home}</h1>
      <GymNow lang={lang} plan={rows<PlanDay>(plan)} visits={rows<Visit>(visits)} />
      <section>
        <div className="head"><h2>{t.latest}</h2><Link className="btn btn-dark" href={`/${lang}/workouts`}>{t.addWorkout}</Link></div>
        {workouts.length ? <ul>{workouts.map((w) => <WorkoutLine key={w.id} w={w} lang={lang} />)}</ul> : <p className="empty">{t.noWorkouts}</p>}
      </section>
    </div>
  );
}
