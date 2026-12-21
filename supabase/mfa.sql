-- Run as postgres in Supabase SQL Editor. Existing records are preserved.
begin;
create or replace function public.learning_mfa_ok()
returns boolean language sql stable security definer set search_path = ''
as $$
 select auth.uid() is not null and (
   coalesce(auth.jwt()->>'aal','') = 'aal2' or
   (coalesce(auth.jwt()->>'aal','') = 'aal1' and not exists (
      select 1 from auth.mfa_factors f where f.user_id = auth.uid() and f.status = 'verified'
   ))
 );
$$;
revoke all on function public.learning_mfa_ok() from public, anon;
grant execute on function public.learning_mfa_ok() to authenticated;
drop policy if exists "require enrolled mfa" on public.lesson_progress;
create policy "require enrolled mfa" on public.lesson_progress as restrictive for all to authenticated using ((select public.learning_mfa_ok())) with check ((select public.learning_mfa_ok()));
drop policy if exists "require enrolled mfa" on public.exam_attempts;
create policy "require enrolled mfa" on public.exam_attempts as restrictive for all to authenticated using ((select public.learning_mfa_ok())) with check ((select public.learning_mfa_ok()));
commit;
