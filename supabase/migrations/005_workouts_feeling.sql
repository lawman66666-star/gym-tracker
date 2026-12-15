-- أضف عمود الشعور بعد التمرين. يقبل ثلاث قيم فقط: ممتاز، جيد، متعب
alter table public.workouts
  add column feeling text check (feeling in ('great', 'good', 'tired'));

-- املأ الخانة الفارغة في كل الصفوف
update public.workouts
set feeling = case exercise
  when 'bench_press' then 'great'
  when 'squat'       then 'good'
  else 'tired'
end
where feeling is null;
