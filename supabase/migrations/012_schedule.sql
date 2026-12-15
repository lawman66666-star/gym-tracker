-- الخطة الأسبوعية: موعد واحد لكل يوم. 0 = الأحد ... 6 = السبت
create table public.weekly_plan (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  user_id     uuid default auth.uid() references auth.users (id) on delete cascade,
  weekday     smallint not null check (weekday between 0 and 6),
  leave_at    time not null,   -- وقت الذهاب
  return_at   time not null,   -- وقت العودة. إن كان أبكر من الذهاب فهو في اليوم التالي
  check (leave_at <> return_at),
  unique nulls not distinct (user_id, weekday)
);

-- الزيارات الفعلية
create table public.visits (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  user_id      uuid default auth.uid() references auth.users (id) on delete cascade,
  left_at      timestamptz not null default now(),  -- متى ذهبت
  returned_at  timestamptz,                         -- متى عدت. فارغ = لم تعد بعد
  check (returned_at > left_at and returned_at <= left_at + interval '24 hours')
);
create index visits_user_left_idx on public.visits (user_id, left_at desc);
-- زيارة مفتوحة واحدة فقط لكل عضو
create unique index visits_one_open on public.visits (user_id) nulls not distinct where returned_at is null;

alter table public.weekly_plan enable row level security;
alter table public.visits enable row level security;
revoke all on public.weekly_plan, public.visits from anon, authenticated;
grant select, insert, update, delete on public.weekly_plan, public.visits to anon, authenticated;

create policy "Members use their plan" on public.weekly_plan for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Members use their visits" on public.visits for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Demo uses the unowned plan" on public.weekly_plan for all to anon
  using (user_id is null and (select private.is_demo())) with check (user_id is null and (select private.is_demo()));
create policy "Demo uses unowned visits" on public.visits for all to anon
  using (user_id is null and (select private.is_demo())) with check (user_id is null and (select private.is_demo()));
