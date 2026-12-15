-- الأرقام القياسية تتحدث وحدها بعد إضافة تمرين أو تعديله أو حذفه
-- nulls not distinct: الصفوف التي بلا صاحب تُعامل كصاحب واحد
alter table public.personal_records drop constraint personal_records_user_exercise_key;
alter table public.personal_records add constraint personal_records_user_exercise_key unique nulls not distinct (user_id, exercise);

create function private.refresh_record(p_user uuid, p_exercise text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_record bigint;
begin
  -- طابور صغير: تعديلان في اللحظة نفسها ينتظر أحدهما الآخر
  perform pg_advisory_xact_lock(hashtextextended(coalesce(p_user::text, '') || ':' || p_exercise, 0));

  insert into public.personal_records (user_id, exercise, best_weight_kg, best_reps, achieved_on)
  select p_user, p_exercise, weight_kg, reps, trained_on
  from public.workouts
  where user_id is not distinct from p_user and exercise = p_exercise and all_reps_done
  order by (case when reps = 1 then weight_kg else weight_kg * (1 + reps / 30.0) end) desc, weight_kg desc, trained_on, id
  limit 1
  on conflict (user_id, exercise) do update
  set best_weight_kg = excluded.best_weight_kg, best_reps = excluded.best_reps, achieved_on = excluded.achieved_on
  returning id into v_record;

  if v_record is null then -- لم يبق تمرين مكتمل، فلا يوجد رقم قياسي
    delete from public.personal_records where user_id is not distinct from p_user and exercise = p_exercise;
  end if;

  update public.workouts set record_id = v_record
  where user_id is not distinct from p_user and exercise = p_exercise and record_id is distinct from v_record;
end $$;
revoke all on function private.refresh_record(uuid, text) from public;

create function private.workouts_changed() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op <> 'INSERT' then perform private.refresh_record(old.user_id, old.exercise); end if;
  if tg_op <> 'DELETE' and (tg_op = 'INSERT' or (new.user_id, new.exercise) is distinct from (old.user_id, old.exercise)) then
    perform private.refresh_record(new.user_id, new.exercise);
  end if;
  return null;
end $$;
revoke all on function private.workouts_changed() from public;

create trigger refresh_records after insert or update or delete on public.workouts
for each row when (pg_trigger_depth() = 0) execute function private.workouts_changed();
