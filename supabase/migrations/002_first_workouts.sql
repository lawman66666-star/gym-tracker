-- أضف ثلاثة تمارين. الترتيب: التمرين، المجموعات، التكرارات، الوزن، اليوم
insert into public.workouts (exercise, sets, reps, weight_kg, trained_on) values
  ('bench_press', 4, 10, 60,  '2026-12-10'),
  ('squat',       3, 8,  80,  '2026-12-12'),
  ('deadlift',    3, 5,  100, '2026-12-14');
