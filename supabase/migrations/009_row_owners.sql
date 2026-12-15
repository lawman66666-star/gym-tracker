-- أضف صاحب الصف: رقم حساب العضو. إذا حُذف حسابه، تُحذف صفوفه
alter table public.workouts add column user_id uuid default auth.uid() references auth.users (id) on delete cascade;
alter table public.personal_records add column user_id uuid default auth.uid() references auth.users (id) on delete cascade;

-- الرقم القياسي لا يتكرر للعضو نفسه، لكن لكل عضو رقمه
alter table public.personal_records drop constraint personal_records_exercise_key;
alter table public.personal_records add constraint personal_records_user_exercise_key unique (user_id, exercise);
create index workouts_user_day_idx on public.workouts (user_id, trained_on desc);

-- الزائر (anon) ممنوع تمامًا، والعضو المسجّل (authenticated) له صلاحيات محددة
revoke all on public.workouts, public.personal_records from anon, authenticated;
grant select, insert, update, delete on public.workouts to authenticated;
grant select on public.personal_records to authenticated; -- قراءة فقط: القاعدة نفسها هي التي تكتب الأرقام

-- القواعد: كل عضو يصل إلى صفوفه وحده
create policy "Members read their workouts" on public.workouts for select to authenticated using ((select auth.uid()) = user_id);
create policy "Members add their workouts" on public.workouts for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Members change their workouts" on public.workouts for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Members delete their workouts" on public.workouts for delete to authenticated using ((select auth.uid()) = user_id);
create policy "Members read their records" on public.personal_records for select to authenticated using ((select auth.uid()) = user_id);
