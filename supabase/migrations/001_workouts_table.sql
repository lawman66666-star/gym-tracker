-- أنشئ جدولًا باسم workouts: كل صف فيه تمرين واحد
create table public.workouts (
  id             bigint generated always as identity primary key,               -- رقم خاص يُعطى تلقائيًا
  created_at     timestamptz not null default now(),                            -- متى أُضيف الصف
  exercise       text not null check (exercise <> '' and length(exercise) <= 60), -- اسم التمرين: نص
  sets           smallint not null check (sets between 1 and 20),               -- المجموعات: رقم صحيح
  reps           smallint not null check (reps between 1 and 100),              -- التكرارات: رقم صحيح
  weight_kg      numeric(5,2) not null check (weight_kg between 0 and 500),     -- الوزن: رقم يقبل الكسور
  trained_on     date not null,                                                 -- يوم التمرين: تاريخ
  all_reps_done  boolean not null default true                                  -- أكملت كل التكرارات؟ صح أو خطأ
);

-- أقفل الجدول: لا يقرأه أحد عبر الإنترنت ما لم نضف قاعدة تسمح له
alter table public.workouts enable row level security;
