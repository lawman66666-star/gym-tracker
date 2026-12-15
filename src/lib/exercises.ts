import type { Lang } from "./text";

export const muscles = ["chest", "back", "shoulders", "arms", "legs", "core"] as const;
export type Muscle = (typeof muscles)[number];
// bar: يُؤدى بالبار، فنرسم أقراصه
type Ready = Record<Lang, string> & { muscle: Muscle; bar?: true };

/** التمارين الجاهزة. الرمز الإنجليزي يُحفظ في القاعدة ولا يتغير */
export const exercises: Record<string, Ready> = {
  bench_press: { ar: "ضغط الصدر", en: "Bench press", muscle: "chest", bar: true },
  incline_press: { ar: "ضغط الصدر المائل", en: "Incline press", muscle: "chest" },
  chest_fly: { ar: "تفتيح الصدر", en: "Chest fly", muscle: "chest" },
  push_up: { ar: "تمرين الضغط الأرضي", en: "Push-up", muscle: "chest" },
  shoulder_press: { ar: "ضغط الكتف", en: "Shoulder press", muscle: "shoulders", bar: true },
  lateral_raise: { ar: "رفرفة جانبية", en: "Lateral raise", muscle: "shoulders" },
  barbell_row: { ar: "التجديف بالبار", en: "Barbell row", muscle: "back", bar: true },
  seated_row: { ar: "التجديف جالسًا", en: "Seated row", muscle: "back" },
  lat_pulldown: { ar: "السحب العلوي", en: "Lat pulldown", muscle: "back" },
  pull_up: { ar: "العقلة", en: "Pull-up", muscle: "back" },
  biceps_curl: { ar: "ثني البايسبس", en: "Biceps curl", muscle: "arms" },
  triceps_pushdown: { ar: "دفع الترايسبس", en: "Triceps pushdown", muscle: "arms" },
  squat: { ar: "القرفصاء", en: "Squat", muscle: "legs", bar: true },
  deadlift: { ar: "الرفعة الميتة", en: "Deadlift", muscle: "legs", bar: true },
  romanian_deadlift: { ar: "الرفعة الرومانية", en: "Romanian deadlift", muscle: "legs", bar: true },
  leg_press: { ar: "ضغط الأرجل", en: "Leg press", muscle: "legs" },
  leg_curl: { ar: "ثني الأرجل الخلفي", en: "Leg curl", muscle: "legs" },
  leg_extension: { ar: "مدّ الأرجل الأمامي", en: "Leg extension", muscle: "legs" },
  lunge: { ar: "الطعن", en: "Lunge", muscle: "legs" },
  calf_raise: { ar: "رفع السمانة", en: "Calf raise", muscle: "legs" },
  crunch: { ar: "تمرين البطن", en: "Crunch", muscle: "core" },
};

export const isReady = (x: string) => Object.hasOwn(exercises, x);
export const exerciseName = (x: string, lang: Lang) => (isReady(x) ? exercises[x][lang] : x);
export const muscleOf = (x: string) => (isReady(x) ? exercises[x].muscle : undefined);

/** نوع اليوم من تمارينه: علوي أو سفلي أو كامل الجسم */
export function dayKind(list: { exercise: string }[]): "rest" | "upper" | "lower" | "full" {
  if (!list.length) return "rest";
  const low = list.filter((x) => ["legs", "core"].includes(muscleOf(x.exercise) ?? "")).length / list.length;
  return low > 0.7 ? "lower" : low < 0.3 ? "upper" : "full";
}

const plates = [25, 20, 15, 10, 5, 2.5, 1.25];
/** الأقراص على كل جهة من بار وزنه 20 كجم، أو null إن لم يمكن تركيبها */
export function platesFor(kg: number) {
  let left = (kg - 20) / 2;
  const side: number[] = [];
  for (const p of plates) while (left >= p) { side.push(p); left -= p; }
  return side.length && left === 0 ? side : null;
}

/** ينظّف الاسم المكتوب، ويعيده إلى الرمز الجاهز إن كان من القائمة */
export function cleanExercise(picked: string, typed: string) {
  if (isReady(picked)) return picked;
  // own: اسم كتبه العضو من قبل واختاره من القائمة
  const own = picked.startsWith("own:");
  if (!own && picked !== "other") return "";
  const name = (own ? picked.slice(4) : typed).trim().replace(/\s+/g, " ");
  const same = Object.keys(exercises).find((k) => [k, exercises[k].ar, exercises[k].en].some((n) => n.toLowerCase() === name.toLowerCase()));
  return same ?? (name.length <= 60 ? name : "");
}
