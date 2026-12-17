-- الأدوار (Role-Based Access Control): مدير عام واحد، ومدرّبان على الأكثر. من ليس في الجدول عضو عادي
create table public.staff (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  role        text not null check (role in ('super_admin', 'coach'))
);
create unique index staff_one_super_admin on public.staff (role) where role = 'super_admin';

-- كل شخص يقرأ دوره هو فقط، ولا أحد يكتب في الجدول مباشرة
alter table public.staff enable row level security;
revoke all on public.staff from anon, authenticated;
grant select on public.staff to authenticated;
create policy "Staff read their own role" on public.staff for select to authenticated using ((select auth.uid()) = user_id);

-- جداول الأعضاء تبقى مقفلة كما هي. الموظف يصل عبر الدوال التالية فقط، وكل دالة تتحقق من دوره في لحظتها

-- الحارس: يوقف من ليس له دور، ولا يسمح للمدرّب بفتح دفتر المدير العام
create function private.check_staff(p_member uuid default null) returns text
language plpgsql stable security definer set search_path = '' as $$
declare v_role text;
begin
  select s.role into v_role from public.staff s where s.user_id = auth.uid();
  if v_role is null then raise exception 'not_staff' using errcode = '42501'; end if;
  if p_member is not null and v_role <> 'super_admin'
     and exists (select 1 from public.staff s where s.user_id = p_member and s.role = 'super_admin')
  then raise exception 'not_staff' using errcode = '42501'; end if;
  return v_role;
end $$;

create function private.staff_members() returns table (id uuid, email text, role text, workouts bigint, last_day date)
language plpgsql stable security definer set search_path = '' as $$
declare v_role text := private.check_staff();
begin
  return query
  select u.id, case when v_role = 'super_admin' then u.email::text end, s.role, w.n, w.last_day
  from auth.users u
  left join public.staff s on s.user_id = u.id
  cross join lateral (select count(*) n, max(x.trained_on) last_day from public.workouts x where x.user_id = u.id) w
  where (v_role = 'super_admin' or s.role is distinct from 'super_admin')
    and (w.n > 0 or s.role is not null or exists (select 1 from public.program p where p.user_id = u.id))
  order by w.last_day desc nulls last, u.created_at
  limit 200;
end $$;

-- دفتر عضو واحد. لا نعيد صوره ولا ملاحظاته ولا شعوره ولا أوقات خروجه من البيت
create function private.staff_member(p_member uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  perform private.check_staff(p_member);
  if not exists (select 1 from auth.users u where u.id = p_member) then return null; end if;
  return jsonb_build_object(
    'workouts', (select coalesce(jsonb_agg(to_jsonb(x) order by x.trained_on desc, x.id desc), '[]') from (
      select w.id, w.exercise, w.sets, w.reps, w.weight_kg, w.trained_on, w.all_reps_done
      from public.workouts w where w.user_id = p_member order by w.trained_on desc, w.id desc limit 50) x),
    'records', (select coalesce(jsonb_agg(to_jsonb(x) order by x.estimated_strength_kg desc), '[]') from (
      select r.id, r.exercise, r.best_weight_kg, r.best_reps, r.estimated_strength_kg, r.achieved_on
      from public.personal_records r where r.user_id = p_member) x),
    'program', (select coalesce(jsonb_agg(to_jsonb(x) order by x.id), '[]') from (
      select p.id, p.weekday, p.exercise, p.sets, p.reps_min, p.reps_max
      from public.program p where p.user_id = p_member) x));
end $$;

create function private.staff_save_program(p_member uuid, p_weekday int, p_exercise text, p_sets int, p_min int, p_max int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_staff(p_member);
  insert into public.program (user_id, weekday, exercise, sets, reps_min, reps_max)
  values (p_member, p_weekday, p_exercise, p_sets, p_min, p_max)
  on conflict (user_id, weekday, exercise)
  do update set sets = excluded.sets, reps_min = excluded.reps_min, reps_max = excluded.reps_max;
end $$;

create function private.staff_delete_program(p_member uuid, p_id bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_staff(p_member);
  delete from public.program where id = p_id and user_id = p_member;
end $$;

-- تعيين مدرّب برقم دفتره، للمدير العام وحده. لا نعتمد على البريد لأنه قد يكون غير مؤكد
create function private.add_coach(p_code text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_ids uuid[];
begin
  if private.check_staff() <> 'super_admin' then raise exception 'not_staff' using errcode = '42501'; end if;
  if p_code !~ '^[0-9a-f]{8}$' then raise exception 'no_code'; end if;
  select array_agg(u.id) into v_ids from auth.users u
  where left(u.id::text, 8) = p_code and not u.is_anonymous and u.encrypted_password <> '';
  if cardinality(v_ids) is distinct from 1 then raise exception 'no_code'; end if;
  -- القفل يمنع تعيين ثلاثة مدرّبين بضغطتين في اللحظة نفسها
  lock table public.staff in share row exclusive mode;
  if exists (select 1 from public.staff s where s.user_id = v_ids[1]) then raise exception 'already_staff'; end if;
  if (select count(*) from public.staff s where s.role = 'coach') >= 2 then raise exception 'coaches_full'; end if;
  insert into public.staff (user_id, role) values (v_ids[1], 'coach');
end $$;

create function private.remove_coach(p_member uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if private.check_staff() <> 'super_admin' then raise exception 'not_staff' using errcode = '42501'; end if;
  delete from public.staff where user_id = p_member and role = 'coach';
end $$;

-- الأبواب التي يستدعيها التطبيق
create function public.staff_members() returns table (id uuid, email text, role text, workouts bigint, last_day date)
language sql stable security invoker set search_path = '' as $$ select * from private.staff_members(); $$;
create function public.staff_member(p_member uuid) returns jsonb
language sql stable security invoker set search_path = '' as $$ select private.staff_member(p_member); $$;
create function public.staff_save_program(p_member uuid, p_weekday int, p_exercise text, p_sets int, p_min int, p_max int) returns void
language sql security invoker set search_path = '' as $$ select private.staff_save_program(p_member, p_weekday, p_exercise, p_sets, p_min, p_max); $$;
create function public.staff_delete_program(p_member uuid, p_id bigint) returns void
language sql security invoker set search_path = '' as $$ select private.staff_delete_program(p_member, p_id); $$;
create function public.add_coach(p_code text) returns void
language sql security invoker set search_path = '' as $$ select private.add_coach(p_code); $$;
create function public.remove_coach(p_member uuid) returns void
language sql security invoker set search_path = '' as $$ select private.remove_coach(p_member); $$;

-- الزائر (anon) ممنوع من كل الدوال
revoke all on function private.check_staff(uuid), private.staff_members(), private.staff_member(uuid),
  private.staff_save_program(uuid, int, text, int, int, int), private.staff_delete_program(uuid, bigint),
  private.add_coach(text), private.remove_coach(uuid),
  public.staff_members(), public.staff_member(uuid),
  public.staff_save_program(uuid, int, text, int, int, int), public.staff_delete_program(uuid, bigint),
  public.add_coach(text), public.remove_coach(uuid) from public, anon;
grant execute on function private.staff_members(), private.staff_member(uuid),
  private.staff_save_program(uuid, int, text, int, int, int), private.staff_delete_program(uuid, bigint),
  private.add_coach(text), private.remove_coach(uuid),
  public.staff_members(), public.staff_member(uuid),
  public.staff_save_program(uuid, int, text, int, int, int), public.staff_delete_program(uuid, bigint),
  public.add_coach(text), public.remove_coach(uuid) to authenticated;

-- المدير العام يُضاف مرة واحدة من لوحة سوبابيس برقم حسابه الكامل، فلا يوجد في التطبيق باب لهذا:
-- insert into public.staff (user_id, role) values ('رقم الحساب', 'super_admin');
