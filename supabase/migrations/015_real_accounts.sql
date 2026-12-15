-- من الدخول التجريبي إلى الحسابات الحقيقية
-- ١) الصفوف التي بلا صاحب تنتقل إلى حساب صاحب التطبيق. نتوقف إن لم يكن الحساب واحدًا بالضبط
do $$
declare v_owner uuid;
begin
  if exists (select 1 from public.workouts where user_id is null) then
    if (select count(*) from auth.users) <> 1 then raise exception 'Expected exactly one account'; end if;
    select id into v_owner from auth.users;
    update public.personal_records set user_id = v_owner where user_id is null;
    update public.workouts         set user_id = v_owner where user_id is null;
    update public.program          set user_id = v_owner where user_id is null;
    update public.weekly_plan      set user_id = v_owner where user_id is null;
    update public.visits           set user_id = v_owner where user_id is null;
  end if;
end $$;

-- ٢) إغلاق الدخول التجريبي نهائيًا
drop policy "Demo uses unowned workouts" on public.workouts;
drop policy "Demo reads unowned records" on public.personal_records;
drop policy "Demo uses the unowned plan" on public.weekly_plan;
drop policy "Demo uses unowned visits" on public.visits;
drop policy "Demo uses the unowned program" on public.program;
revoke all on public.workouts, public.personal_records, public.weekly_plan, public.visits, public.program from anon;
drop function private.is_demo();
drop table private.demo_access;
revoke usage on schema private from anon;

-- ٣) لا صف بلا صاحب بعد اليوم
alter table public.workouts         alter column user_id set not null;
alter table public.personal_records alter column user_id set not null;
alter table public.weekly_plan      alter column user_id set not null;
alter table public.visits           alter column user_id set not null;
alter table public.program          alter column user_id set not null;
