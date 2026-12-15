-- سؤال يحتاج إلى الجدولين: كم يبعد وزن كل تمرين عن وزن رقمي القياسي؟
select w.trained_on, w.exercise, w.weight_kg,
       r.best_weight_kg,
       r.best_weight_kg - w.weight_kg as kg_below_best
from public.workouts as w
join public.personal_records as r on r.id = w.record_id  -- اجمع الصفين المرتبطين بالرقم
order by w.trained_on, w.id;
