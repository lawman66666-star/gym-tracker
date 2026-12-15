import type { Lang } from "./text";

/** التمارين الجاهزة. الرمز الإنجليزي يُحفظ في القاعدة ولا يتغير */
export const exercises: Record<string, Record<Lang, string>> = {
  bench_press: { ar: "ضغط الصدر", en: "Bench press" },
  incline_press: { ar: "ضغط الصدر المائل", en: "Incline press" },
  chest_fly: { ar: "تفتيح الصدر", en: "Chest fly" },
  push_up: { ar: "تمرين الضغط الأرضي", en: "Push-up" },
  shoulder_press: { ar: "ضغط الكتف", en: "Shoulder press" },
  lateral_raise: { ar: "رفرفة جانبية", en: "Lateral raise" },
  barbell_row: { ar: "التجديف بالبار", en: "Barbell row" },
  lat_pulldown: { ar: "السحب العلوي", en: "Lat pulldown" },
  pull_up: { ar: "العقلة", en: "Pull-up" },
  biceps_curl: { ar: "ثني البايسبس", en: "Biceps curl" },
  triceps_pushdown: { ar: "دفع الترايسبس", en: "Triceps pushdown" },
  squat: { ar: "القرفصاء", en: "Squat" },
  deadlift: { ar: "الرفعة الميتة", en: "Deadlift" },
  leg_press: { ar: "ضغط الأرجل", en: "Leg press" },
  lunge: { ar: "الطعن", en: "Lunge" },
  calf_raise: { ar: "رفع السمانة", en: "Calf raise" },
};

export const isReady = (x: string) => Object.hasOwn(exercises, x);
export const exerciseName = (x: string, lang: Lang) => (isReady(x) ? exercises[x][lang] : x);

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
