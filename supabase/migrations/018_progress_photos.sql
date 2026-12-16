-- صور التقدّم: مخزن للملفات، وعمود يحمل رابط الصورة
-- ١) المخزن. عام مؤقتًا: من لديه رابط صورة يستطيع فتحها. 5 ميجابايت، وصور WebP فقط لأن التطبيق يحوّل كل صورة إليها
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('progress-photos', 'progress-photos', true, 5242880, array['image/webp']);

-- ٢) كل من فتح التطبيق يضيف صورًا في مجلد دفتره. لا توجد قاعدة للحذف أو التعديل، فهما ممنوعان من الموقع
create policy "Members add progress photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'progress-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- ٣) العمود الفارغ photo_path يصبح photo_url، ويبقى اختياريًا. لا يقبل إلا رابطًا من مخزننا
alter table public.workouts rename column photo_path to photo_url;
alter table public.workouts add constraint workouts_photo_url_check
  check (photo_url ~ '^https://xzavfmgtgbbigoizrllz\.supabase\.co/storage/v1/object/public/progress-photos/[0-9a-f-]{36}/[0-9a-f-]{36}\.webp$');
grant insert (photo_url), update (photo_url) on public.workouts to authenticated;
