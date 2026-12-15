-- الدخول التجريبي: يصل إلى الصفوف التي بلا صاحب، بشرط إرسال رمز سري محفوظ على حاسوب صاحب التطبيق
create schema if not exists private; -- غرفة داخلية لا تظهر على الإنترنت
revoke all on schema private from public;
grant usage on schema private to anon;

-- نحفظ بصمة الرمز (hash) لا الرمز نفسه. لإيقاف الدخول التجريبي: احذف الصف من هذا الجدول
create table private.demo_access (key_hash text primary key);
alter table private.demo_access enable row level security;

create function private.is_demo() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from private.demo_access
    where key_hash = encode(sha256(convert_to(
      coalesce(nullif(current_setting('request.headers', true), '')::json ->> 'x-demo-key', ''), 'UTF8')), 'hex')
  );
$$;
revoke all on function private.is_demo() from public;
grant execute on function private.is_demo() to anon;

-- أعمدة محددة فقط: رابط الرقم القياسي وصاحب الصف لا يكتبهما المتصفح
revoke insert, update on public.workouts from authenticated;
grant insert (exercise, sets, reps, weight_kg, trained_on, all_reps_done, feeling),
      update (exercise, sets, reps, weight_kg, trained_on, all_reps_done, feeling) on public.workouts to anon, authenticated;
grant select, delete on public.workouts to anon;
grant select on public.personal_records to anon;

create policy "Demo uses unowned workouts" on public.workouts for all to anon
  using (user_id is null and (select private.is_demo())) with check (user_id is null and (select private.is_demo()));
create policy "Demo reads unowned records" on public.personal_records for select to anon
  using (user_id is null and (select private.is_demo()));

insert into private.demo_access (key_hash) values ('3a52c30174aea9758ab6140ec5800856501e5e967acfc40fc76c24453d00532e');
