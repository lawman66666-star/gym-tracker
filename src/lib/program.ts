import { cleanExercise } from "./exercises";
import type { Text } from "./text";

const str = (f: FormData, name: string) => String(f.get(name) ?? "").trim();
export const whole = (x: string, max: number) => /^\d+$/.test(x) && +x >= 1 && +x <= max;

/** يقرأ تمرين البرنامج من النموذج، أو يعيد رسالة الخطأ. يستخدمه العضو والمدرّب */
export function readProgram(f: FormData): { error: keyof Text } | { weekday: number; exercise: string; sets: number; reps_min: number; reps_max: number } {
  const exercise = cleanExercise(str(f, "exercise"), str(f, "other"));
  const weekday = str(f, "weekday"), sets = str(f, "sets"), min = str(f, "reps_min"), max = str(f, "reps_max");
  if (!/^[0-6]$/.test(weekday)) return { error: "eWeekday" };
  if (!exercise) return { error: "eExercise" };
  if (!whole(sets, 20)) return { error: "eSets" };
  if (!whole(min, 100) || !whole(max, 100) || +min > +max) return { error: "eRange" };
  return { weekday: +weekday, exercise, sets: +sets, reps_min: +min, reps_max: +max };
}
