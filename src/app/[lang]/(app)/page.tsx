import { Summary, type SavedSummary } from "@/components/Summary";
import { Today } from "@/components/Today";
import { db, requireUser, rows } from "@/lib/db";
import { pageText, type PageProps } from "@/lib/page";
import { aiReady } from "@/lib/summary";
import { programColumns, type Done, type PlanDay, type ProgramItem, type Visit } from "@/lib/types";

export default async function Home(p: PageProps) {
  const { lang, t } = await pageText(p);
  await requireUser(lang);
  const supabase = await db();
  const ai = aiReady();
  const [plan, visits, program, done, summary] = await Promise.all([
    supabase.from("weekly_plan").select("weekday,leave_at,return_at").order("weekday"),
    supabase.from("visits").select("id,left_at,returned_at").order("left_at", { ascending: false }).limit(60),
    supabase.from("program").select(programColumns).order("id"),
    // يكفي آخر 500 صف لمعرفة آخر وزن وإنجاز الأسبوع
    supabase.from("workouts").select("exercise,sets,weight_kg,trained_on").order("trained_on", { ascending: false }).order("id", { ascending: false }).limit(500),
    ai ? supabase.from("summaries").select("body,created_at").eq("lang", lang).not("body", "is", null).order("id", { ascending: false }).limit(1) : null,
  ]);
  return (
    <>
      <h1 className="sr">{t.home}</h1>
      <Today lang={lang} plan={rows<PlanDay>(plan)} visits={rows<Visit>(visits)} program={rows<ProgramItem>(program)} done={rows<Done>(done)}>
        {summary && <Summary lang={lang} last={rows<SavedSummary>(summary)[0]} />}
      </Today>
    </>
  );
}
