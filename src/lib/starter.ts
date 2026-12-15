/** البرنامج الجاهز للعضو الجديد: علوي/سفلي في 4 أيام. [اليوم، التمرين، المجموعات، أقل تكرار، أعلى تكرار] */
const plan: [number, string, number, number, number][] = [
  [0, "bench_press", 3, 6, 8], [0, "barbell_row", 3, 6, 8], [0, "shoulder_press", 3, 8, 10], [0, "lat_pulldown", 3, 8, 12],
  [0, "lateral_raise", 3, 12, 15], [0, "biceps_curl", 2, 10, 12], [0, "triceps_pushdown", 2, 10, 12],
  [1, "squat", 3, 6, 8], [1, "romanian_deadlift", 3, 8, 10], [1, "leg_press", 3, 10, 12], [1, "leg_curl", 3, 10, 12],
  [1, "calf_raise", 3, 10, 12], [1, "crunch", 3, 12, 15],
  [3, "incline_press", 3, 8, 12], [3, "seated_row", 3, 10, 12], [3, "lat_pulldown", 3, 8, 12], [3, "chest_fly", 3, 12, 15],
  [3, "lateral_raise", 3, 12, 15], [3, "biceps_curl", 3, 10, 12], [3, "triceps_pushdown", 3, 10, 12],
  [4, "deadlift", 3, 5, 5], [4, "lunge", 3, 8, 12], [4, "leg_extension", 3, 12, 15], [4, "leg_curl", 3, 10, 12],
  [4, "calf_raise", 3, 12, 15], [4, "crunch", 3, 12, 15],
];
export const starter = plan.map(([weekday, exercise, sets, reps_min, reps_max]) => ({ weekday, exercise, sets, reps_min, reps_max }));
