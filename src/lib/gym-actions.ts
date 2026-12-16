"use server";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { db, requireUser } from "./db";
import { cleanExercise, exerciseName } from "./exercises";
import { uploadPhoto } from "./photos";
import { settings } from "./settings";
import { starter } from "./starter";
import { aiReady, writeSummary } from "./summary";
import { formLang, type Text } from "./text";
import { programColumns, type PlanDay, type ProgramItem } from "./types";

/** تمرين حُفظ الآن، وما يحتاجه المتصفح ليطلب ملاحظته من دالة سوبابيس */
export type Fresh = {
  id: number; url: string; key: string; token: string;
  workout: { lang: string; exercise: string; sets: number; reps: number; weight_kg: number; all_reps_done: boolean };
};
export type GymState = { error?: keyof Text; ok?: keyof Text; at?: number; fresh?: Fresh };
const str = (f: FormData, name: string) => String(f.get(name) ?? "").trim();
const idOf = (f: FormData) => Number(str(f, "id"));
const fail = (error: keyof Text): GymState => ({ error, at: Date.now() });
const done = (ok: keyof Text): GymState => { refresh(); return { ok, at: Date.now() }; };
const whole = (x: string, max: number) => /^\d+$/.test(x) && +x >= 1 && +x <= max;

/** يضيف تمرينًا، أو يعدّله إذا كان معه رقم صف */
export async function saveWorkout(_: GymState, f: FormData): Promise<GymState> {
  const lang = formLang(f);
  await requireUser(lang);
  const exercise = cleanExercise(str(f, "exercise"), str(f, "other"));
  const sets = str(f, "sets"), reps = str(f, "reps"), weight = str(f, "weight_kg"), day = str(f, "trained_on"), feeling = str(f, "feeling");
  if (!exercise) return fail("eExercise");
  if (!whole(sets, 20)) return fail("eSets");
  if (!whole(reps, 100)) return fail("eReps");
  if (!/^\d+(\.\d{1,2})?$/.test(weight) || +weight > 500) return fail("eWeight");
  // نسمح بيوم زائد لأن توقيت الجهاز قد يسبق توقيت الخادم
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !(Date.parse(`${day}T00:00:00Z`) <= Date.now() + 14 * 3600e3) || day < "2000") return fail("eDay");

  const file = f.get("photo");
  const photo = file instanceof File && file.size ? await uploadPhoto(file) : null;
  if (photo && "error" in photo) return fail(photo.error);

  const row = {
    exercise, sets: +sets, reps: +reps, weight_kg: +weight, trained_on: day, all_reps_done: f.has("all_reps_done"),
    feeling: ["great", "good", "tired"].includes(feeling) ? feeling : null,
    ...(photo ? { photo_url: photo.url } : f.has("remove_photo") && { photo_url: null }),
    ...(f.has("note") && { note: str(f, "note").slice(0, 500) || null }),
  };
  const supabase = await db(), table = supabase.from("workouts"), id = idOf(f);
  if (!id) {
    const { data, error } = await table.insert(row).select("id").single();
    if (error) return fail("eServer");
    const token = (await supabase.auth.getSession()).data.session?.access_token ?? "";
    const { url, key } = settings();
    return {
      ...done("saved"),
      fresh: {
        id: data.id, url: `${url}/functions/v1/workout-note`, key, token,
        workout: { lang, exercise: exerciseName(exercise, lang), sets: row.sets, reps: row.reps, weight_kg: row.weight_kg, all_reps_done: row.all_reps_done },
      },
    };
  }
  const { data, error } = await table.update(row).eq("id", id).select("id");
  if (error) return fail("eServer");
  if (!data.length) return fail("eGone");
  redirect(`/${lang}/workouts`);
}

/** يحفظ الملاحظة بعد أن يراها العضو أو يعدّلها */
export async function saveNote(_: GymState, f: FormData): Promise<GymState> {
  await requireUser(formLang(f));
  const note = str(f, "note").slice(0, 500);
  if (!note) return fail("eNoteEmpty");
  const { data, error } = await (await db()).from("workouts").update({ note }).eq("id", idOf(f)).select("id");
  if (error) return fail("eServer");
  return data.length ? done("noteSaved") : fail("eGone");
}

async function remove(table: "workouts" | "visits" | "program", f: FormData) {
  await requireUser(formLang(f));
  const { error } = await (await db()).from(table).delete().eq("id", idOf(f));
  if (error) throw new Error(`Supabase: ${error.message}`);
  refresh();
}
export const deleteWorkout = async (f: FormData) => remove("workouts", f);
export const deleteVisit = async (f: FormData) => remove("visits", f);
export const deleteProgramItem = async (f: FormData) => remove("program", f);

/** يضيف تمرينًا إلى يوم في البرنامج، أو يحدّثه إن كان موجودًا فيه */
export async function saveProgramItem(_: GymState, f: FormData): Promise<GymState> {
  await requireUser(formLang(f));
  const exercise = cleanExercise(str(f, "exercise"), str(f, "other"));
  const weekday = str(f, "weekday"), sets = str(f, "sets"), min = str(f, "reps_min"), max = str(f, "reps_max");
  if (!/^[0-6]$/.test(weekday)) return fail("eWeekday");
  if (!exercise) return fail("eExercise");
  if (!whole(sets, 20)) return fail("eSets");
  if (!whole(min, 100) || !whole(max, 100) || +min > +max) return fail("eRange");
  const { error } = await (await db()).from("program")
    .upsert({ weekday: +weekday, exercise, sets: +sets, reps_min: +min, reps_max: +max }, { onConflict: "user_id,weekday,exercise" });
  return error ? fail("eServer") : done("programSaved");
}

/** يضيف البرنامج الجاهز دون تغيير ما هو موجود */
export async function addStarter(_: GymState, f: FormData): Promise<GymState> {
  await requireUser(formLang(f));
  const { error } = await (await db()).from("program").upsert(starter, { onConflict: "user_id,weekday,exercise", ignoreDuplicates: true });
  return error ? fail("eServer") : done("starterSaved");
}

/** يطلب ملخص الأسبوع ويحفظه. القاعدة نفسها تمنع أكثر من 3 محاولات في اليوم */
export async function makeSummary(_: GymState, f: FormData): Promise<GymState> {
  const lang = formLang(f);
  await requireUser(lang);
  if (!aiReady()) return fail("eSummary");
  const supabase = await db();
  const since = new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10), today = new Date().toISOString().slice(0, 10);
  const [workouts, program, tries] = await Promise.all([
    supabase.from("workouts").select("exercise,sets,reps,weight_kg,trained_on,all_reps_done,feeling").gte("trained_on", since).order("trained_on").limit(200),
    supabase.from("program").select(programColumns).order("id").limit(100),
    supabase.from("summaries").select("id").eq("made_on", today),
  ]);
  if (workouts.error || program.error || tries.error) return fail("eServer");
  if (!workouts.data.length) return fail("eNoData");
  if (tries.data.length >= 3) return fail("eSummaryMany");
  // نحجز المحاولة قبل الطلب، فلا يتجاوز أحد الحد بالضغط المتكرر
  const claim = await supabase.from("summaries").insert({ attempt: tries.data.length + 1, lang }).select("id").single();
  if (claim.error) return fail(["23505", "23514"].includes(claim.error.code) ? "eSummaryMany" : "eServer");
  try {
    const body = await writeSummary(lang, workouts.data, (program.data as ProgramItem[]).map(({ exercise, weekday, sets }) => ({ exercise, weekday, sets })));
    const { error } = await supabase.from("summaries").update({ body }).eq("id", claim.data.id);
    if (error) return fail("eServer");
  } catch (e) {
    console.error(e instanceof Error ? e.message : "OpenRouter failed");
    return fail("eSummary");
  }
  return done("summarySaved");
}

/** يحفظ أيام الخطة المختارة، ويحذف غير المختارة */
export async function savePlan(_: GymState, f: FormData): Promise<GymState> {
  await requireUser(formLang(f));
  const days: PlanDay[] = [];
  const off: number[] = [];
  for (let d = 0; d < 7; d++) {
    if (!f.has(`on${d}`)) { off.push(d); continue; }
    const leave_at = str(f, `leave${d}`), return_at = str(f, `return${d}`);
    if (![leave_at, return_at].every((x) => /^\d{2}:\d{2}(:\d{2})?$/.test(x)) || leave_at.slice(0, 5) === return_at.slice(0, 5)) return fail("eTimes");
    days.push({ weekday: d, leave_at, return_at });
  }
  const supabase = await db();
  if (days.length) {
    const { error } = await supabase.from("weekly_plan").upsert(days, { onConflict: "user_id,weekday" });
    if (error) return fail("eServer");
  }
  if (off.length) {
    const { error } = await supabase.from("weekly_plan").delete().in("weekday", off);
    if (error) return fail("eServer");
  }
  return done("planSaved");
}

export async function goToGym(_: GymState, f: FormData): Promise<GymState> {
  await requireUser(formLang(f));
  const { error } = await (await db()).from("visits").insert({});
  // 23505: توجد زيارة مفتوحة من قبل
  if (error) return fail(error.code === "23505" ? "eOpen" : "eServer");
  return done("visitSaved");
}

/** العودة الآن، أو في الوقت الذي كتبه العضو */
export async function backFromGym(_: GymState, f: FormData): Promise<GymState> {
  await requireUser(formLang(f));
  const typed = f.has("at");
  const when = typed ? Date.parse(str(f, "at")) : Date.now();
  if (Number.isNaN(when) || when > Date.now() + 60e3) return fail("eBack");
  const { data, error } = await (await db()).from("visits").update({ returned_at: new Date(when).toISOString() })
    .eq("id", idOf(f)).is("returned_at", null).select("id");
  // 23514: الوقت قبل الذهاب أو بعده بأكثر من 24 ساعة
  if (error) return fail(error.code === "23514" ? "eBack" : "eServer");
  return data.length ? done("visitSaved") : fail("eGone");
}
