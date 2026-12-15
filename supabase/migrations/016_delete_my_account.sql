-- العضو يحذف حسابه بنفسه. حذف الحساب يحذف كل صفوفه معه (on delete cascade)
create function private.delete_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  delete from auth.users where id = auth.uid(); -- حسابه هو فقط
end $$;
revoke all on function private.delete_account() from public;
grant usage on schema private to authenticated;
grant execute on function private.delete_account() to authenticated;

-- الباب الذي يستدعيه التطبيق
create function public.delete_my_account() returns void
language sql security invoker set search_path = '' as $$ select private.delete_account(); $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
