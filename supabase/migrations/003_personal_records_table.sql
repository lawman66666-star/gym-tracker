-- أنشئ جدولًا ثانيًا: أفضل رقم في كل تمرين
create table public.personal_records (
  id                     bigint generated always as identity primary key,
  created_at             timestamptz not null default now(),
  exercise               text not null unique check (exercise <> '' and length(exercise) <= 60), -- unique: صف واحد لكل تمرين
  best_weight_kg         numeric(5,2) not null check (best_weight_kg between 0 and 500),
  best_reps              smallint not null check (best_reps between 1 and 100),
  -- القاعدة تحسب القوة التقديرية بنفسها: الوزن × (1 + التكرارات ÷ 30)
  estimated_strength_kg  numeric(6,1) generated always as (
    case when best_reps = 1 then best_weight_kg else best_weight_kg * (1 + best_reps / 30.0) end
  ) stored,
  achieved_on            date not null
);

-- أقفل الجدول مثل الجدول الأول
alter table public.personal_records enable row level security;

-- املأه من جدول التمارين: خذ من كل تمرين أفضل صف مكتمل
insert into public.personal_records (exercise, best_weight_kg, best_reps, achieved_on)
select distinct on (exercise) exercise, weight_kg, reps, trained_on
from public.workouts
where all_reps_done
order by exercise, (case when reps = 1 then weight_kg else weight_kg * (1 + reps / 30.0) end) desc, trained_on, id;
