-- الملخص الأسبوعي من الذكاء الاصطناعي. attempt: ثلاث محاولات في اليوم على الأكثر، حتى لا ترتفع التكلفة
create table public.summaries (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  made_on     date not null default current_date,
  attempt     smallint not null check (attempt between 1 and 3),
  lang        text not null check (lang in ('ar', 'en')),
  body        text check (char_length(body) <= 4000), -- فارغ حتى يصل الرد
  unique (user_id, made_on, attempt)
);
alter table public.summaries enable row level security;
revoke all on public.summaries from anon, authenticated;
-- لا حذف، ولا كتابة للتاريخ: وإلا أمكن تجاوز الحد اليومي
grant select, insert (attempt, lang), update (body) on public.summaries to authenticated;
create policy "Members read their summaries" on public.summaries for select to authenticated using ((select auth.uid()) = user_id);
create policy "Members ask for a summary" on public.summaries for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Members fill their summary" on public.summaries for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
