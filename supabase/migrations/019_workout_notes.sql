-- ملاحظة قصيرة يكتبها الذكاء الاصطناعي بعد التمرين. اختيارية، ويستطيع العضو تغييرها
alter table public.workouts add column note text check (char_length(note) between 1 and 500);
grant insert (note), update (note) on public.workouts to authenticated;
