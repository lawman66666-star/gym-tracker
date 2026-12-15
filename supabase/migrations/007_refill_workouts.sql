-- تنبيه: السطر التالي يحذف كل صفوف جدول workouts نهائيًا، ولا يمكن التراجع عنه بعد commit
begin; -- ابدأ عملية واحدة: إذا فشل أي سطر، يُلغى كل شيء

-- 1) أفرغ جدول التمارين، وابدأ ترقيم الصفوف من 1
truncate table public.workouts restart identity;

-- 2) أضف 10 تمارين
insert into public.workouts (trained_on, exercise, sets, reps, weight_kg, all_reps_done, feeling) values
  ('2026-11-29', 'bench_press',    4, 10, 55,   true,  'good'),
  ('2026-12-01', 'squat',          3, 8,  75,   true,  'tired'),
  ('2026-12-03', 'deadlift',       3, 5,  90,   true,  'great'),
  ('2026-12-05', 'shoulder_press', 3, 10, 35,   true,  'good'),
  ('2026-12-06', 'barbell_row',    3, 10, 50,   true,  'good'),
  ('2026-12-08', 'bench_press',    4, 10, 62.5, false, 'tired'),
  ('2026-12-10', 'bench_press',    4, 10, 60,   true,  'great'),
  ('2026-12-12', 'squat',          3, 8,  80,   true,  'good'),
  ('2026-12-14', 'deadlift',       3, 5,  100,  true,  'great'),
  ('2026-12-14', 'lat_pulldown',   3, 12, 45,   true,  'good');

-- 3) حدّث الأرقام القياسية من التمارين الجديدة: أضف الناقص وعدّل الموجود
insert into public.personal_records (exercise, best_weight_kg, best_reps, achieved_on)
select distinct on (exercise) exercise, weight_kg, reps, trained_on
from public.workouts
where all_reps_done
order by exercise, (case when reps = 1 then weight_kg else weight_kg * (1 + reps / 30.0) end) desc, trained_on, id
on conflict (exercise) do update
set best_weight_kg = excluded.best_weight_kg,
    best_reps      = excluded.best_reps,
    achieved_on    = excluded.achieved_on;

-- 4) اربط كل تمرين برقمه القياسي
update public.workouts as w
set record_id = r.id
from public.personal_records as r
where r.exercise = w.exercise;

commit; -- ثبّت كل ما سبق
