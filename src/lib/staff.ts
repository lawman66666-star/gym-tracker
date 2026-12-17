// أدوار الموظفين. الحماية الحقيقية في القاعدة نفسها (ملف 020)، وهذا يقرر ما نعرضه فقط
import "server-only";
import { cache } from "react";
import { claims, db } from "./db";
import type { PersonalRecord, ProgramItem, Workout } from "./types";

export type Role = "super_admin" | "coach";
export type Member = { id: string; email: string | null; role: Role | null; workouts: number; last_day: string | null };
export type MemberDiary = {
  workouts: Pick<Workout, "id" | "exercise" | "sets" | "reps" | "weight_kg" | "trained_on" | "all_reps_done">[];
  records: PersonalRecord[]; program: ProgramItem[];
};

/** دور الزائر الحالي، أو null للعضو العادي. من لا بريد له لا دور له */
export const myRole = cache(async (): Promise<Role | null> => {
  const me = await claims();
  if (!me || me.is_anonymous) return null;
  const { data, error } = await (await db()).from("staff").select("role").maybeSingle();
  if (error) throw new Error(`Supabase: ${error.message}`);
  return (data?.role as Role | undefined) ?? null;
});
