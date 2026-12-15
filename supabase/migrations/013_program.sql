-- برنامج التمارين: ما التمارين المطلوبة في كل يوم. 0 = الأحد ... 6 = السبت
create table public.program (
  id          bigint generated always as identity primary key, -- الترتيب داخل اليوم حسب هذا الرقم
  created_at  timestamptz not null default now(),
  user_id     uuid default auth.uid() references auth.users (id) on delete cascade,
  weekday     smallint not null check (weekday between 0 and 6),
  exercise    text not null check (char_length(exercise) between 1 and 60),
  sets        smallint not null check (sets between 1 and 20),
  reps_min    smallint not null check (reps_min between 1 and 100),
  reps_max    smallint not null check (reps_max between 1 and 100),
  check (reps_min <= reps_max),
  unique nulls not distinct (user_id, weekday, exercise) -- لا يتكرر التمرين في اليوم نفسه
);

alter table public.program enable row level security;
revoke all on public.program from anon, authenticated;
grant select, delete on public.program to anon, authenticated;
grant insert (weekday, exercise, sets, reps_min, reps_max), update (weekday, exercise, sets, reps_min, reps_max)
  on public.program to anon, authenticated;

create policy "Members use their program" on public.program for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Demo uses the unowned program" on public.program for all to anon
  using (user_id is null and (select private.is_demo())) with check (user_id is null and (select private.is_demo()));
