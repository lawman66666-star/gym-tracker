"use server";
import { refresh } from "next/cache";
import { db, requireUser } from "./db";
import type { GymState } from "./gym-actions";
import { readProgram } from "./program";
import { formLang, type Text } from "./text";

const errors: Record<string, keyof Text> = { not_staff: "eNotStaff", no_code: "eCode", already_staff: "eAlready", coaches_full: "eFull" };
const fail = (error: keyof Text): GymState => ({ error, at: Date.now() });

/** يستدعي دالة في القاعدة. القاعدة هي التي تتحقق من الدور في كل مرة */
async function call(name: string, args: object, ok: keyof Text): Promise<GymState> {
  const { error } = await (await db()).rpc(name, args);
  if (error) return fail(errors[error.message] ?? "eServer");
  refresh();
  return { ok, at: Date.now() };
}

export async function addCoach(_: GymState, f: FormData): Promise<GymState> {
  await requireUser(formLang(f));
  return call("add_coach", { p_code: String(f.get("code") ?? "").trim().toLowerCase() }, "coachAdded");
}

export async function removeCoach(_: GymState, f: FormData): Promise<GymState> {
  await requireUser(formLang(f));
  return call("remove_coach", { p_member: String(f.get("member") ?? "") }, "coachRemoved");
}

export async function saveMemberProgram(member: string, _: GymState, f: FormData): Promise<GymState> {
  await requireUser(formLang(f));
  const item = readProgram(f);
  if ("error" in item) return fail(item.error);
  return call("staff_save_program", { p_member: member, p_weekday: item.weekday, p_exercise: item.exercise, p_sets: item.sets, p_min: item.reps_min, p_max: item.reps_max }, "programSaved");
}

export async function deleteMemberProgram(member: string, f: FormData) {
  await requireUser(formLang(f));
  const { error } = await call("staff_delete_program", { p_member: member, p_id: Number(f.get("id")) }, "programSaved");
  if (error) throw new Error(error);
}
