"use server";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { db, requireUser } from "./db";
import { cleanExercise } from "./exercises";
import { formLang, type Text } from "./text";
import type { PlanDay } from "./types";

export type GymState = { error?: keyof Text; ok?: keyof Text; at?: number };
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

  const row = {
    exercise, sets: +sets, reps: +reps, weight_kg: +weight, trained_on: day, all_reps_done: f.has("all_reps_done"),
    feeling: ["great", "good", "tired"].includes(feeling) ? feeling : null,
  };
  const table = (await db()).from("workouts"), id = idOf(f);
  if (!id) {
    const { error } = await table.insert(row);
    if (error) return fail("eServer");
    // جاء من قائمة اليوم: نعيده إليها ليكمل التمرين التالي
    if (f.has("from_program")) redirect(`/${lang}`);
    return done("saved");
  }
  const { data, error } = await table.update(row).eq("id", id).select("id");
  if (error) return fail("eServer");
  if (!data.length) return fail("eGone");
  redirect(`/${lang}/workouts`);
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
