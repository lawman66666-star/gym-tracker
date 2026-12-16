export type Feeling = "great" | "good" | "tired";
export type Workout = {
  id: number; exercise: string; sets: number; reps: number; weight_kg: number; trained_on: string;
  all_reps_done: boolean; feeling: Feeling | null; photo_url: string | null; note: string | null; personal_records: { best_weight_kg: number; best_reps: number; achieved_on: string } | null;
};
export type PersonalRecord = { id: number; exercise: string; best_weight_kg: number; best_reps: number; estimated_strength_kg: number; achieved_on: string };
export type PlanDay = { weekday: number; leave_at: string; return_at: string };
export type ProgramItem = { id: number; weekday: number; exercise: string; sets: number; reps_min: number; reps_max: number };
export type Done = { exercise: string; sets: number; weight_kg: number; trained_on: string };
export type Visit = { id: number; left_at: string; returned_at: string | null };

// السؤال الذي يجمع الجدولين: كل تمرين مع رقمه القياسي
export const workoutColumns = "id,exercise,sets,reps,weight_kg,trained_on,all_reps_done,feeling,photo_url,note,personal_records(best_weight_kg,best_reps,achieved_on)";
export const programColumns = "id,weekday,exercise,sets,reps_min,reps_max";
