-- السؤال 1: ما التمرين الأثقل وزنًا؟
select exercise, weight_kg
from public.workouts
order by weight_kg desc, reps desc, id  -- رتّب من الأثقل إلى الأخف
limit 1;                                -- وخذ الأول فقط

-- السؤال 2: كم كيلوغرامًا رفعت إجمالًا في كل تمرين؟
select exercise, sum(sets * reps * weight_kg) as total_kg  -- المجموعات × التكرارات × الوزن
from public.workouts
group by exercise                                          -- اجمع كل تمرين وحده
order by total_kg desc;
