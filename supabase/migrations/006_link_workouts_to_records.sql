-- أضف عمودًا يحمل رقم صف في جدول الأرقام القياسية
-- references: ممنوع كتابة رقم لا وجود له هناك
-- on delete set null: إذا حُذف الرقم القياسي، يفرغ الرابط ويبقى التمرين
alter table public.workouts
  add column record_id bigint references public.personal_records (id) on delete set null;

-- فهرس يسرّع البحث بالرابط، مثل فهرس الكتاب
create index workouts_record_id_idx on public.workouts (record_id);

-- املأ الرابط: صِل كل تمرين بالرقم القياسي الذي يحمل الاسم نفسه
update public.workouts as w
set record_id = r.id
from public.personal_records as r
where r.exercise = w.exercise;
