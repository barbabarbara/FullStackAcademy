create table if not exists public.lesson_progress (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 lesson_id text not null check (lesson_id ~ '^([1-9]|1[0-6]):[0-5]$'),
 completed boolean not null default false,
 note text not null default '' check (char_length(note)<=20000),
 quiz_correct boolean,
 primary key(user_id,lesson_id)
);
create table if not exists public.exam_attempts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 course_id integer not null check(course_id between 1 and 16),
 score integer not null check(score between 0 and 6),
 created_at timestamptz not null default now()
);
alter table public.lesson_progress enable row level security;
alter table public.exam_attempts enable row level security;
revoke all on public.lesson_progress, public.exam_attempts from anon;
grant select,insert,update,delete on public.lesson_progress to authenticated;
grant select,insert on public.exam_attempts to authenticated;
drop policy if exists "own progress" on public.lesson_progress;
create policy "own progress" on public.lesson_progress for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
drop policy if exists "own attempts read" on public.exam_attempts;
create policy "own attempts read" on public.exam_attempts for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists "own attempts insert" on public.exam_attempts;
create policy "own attempts insert" on public.exam_attempts for insert to authenticated with check ((select auth.uid())=user_id);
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
begin;
create table if not exists public.memberships (
 user_id uuid primary key references auth.users(id) on delete cascade,
 status text not null default 'pending' check(status in ('pending','approved','rejected','suspended')),
 role text not null default 'member' check(role in ('member','owner')),
 created_at timestamptz not null default now()
);
create unique index if not exists one_academy_owner on public.memberships(role) where role='owner';
create table if not exists public.membership_audit (id bigint generated always as identity primary key, actor uuid not null, target uuid not null, old_status text not null, new_status text not null, created_at timestamptz not null default now());
alter table public.memberships enable row level security;
alter table public.membership_audit enable row level security;
revoke all on public.memberships,public.membership_audit from public,anon,authenticated;
grant select on public.memberships to authenticated;
drop policy if exists own_membership on public.memberships;
create policy own_membership on public.memberships for select to authenticated using(user_id=auth.uid());
create or replace function public.academy_new_member() returns trigger language plpgsql security definer set search_path='' as $$ begin insert into public.memberships(user_id) values(new.id) on conflict do nothing; return new; end $$;
revoke all on function public.academy_new_member() from public,anon,authenticated;
drop trigger if exists academy_new_member on auth.users;
create trigger academy_new_member after insert on auth.users for each row execute function public.academy_new_member();
insert into public.memberships(user_id) select id from auth.users on conflict do nothing;
create or replace function public.academy_member_ok() returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.memberships m join auth.users u on u.id=m.user_id where m.user_id=auth.uid() and m.status='approved' and u.email_confirmed_at is not null and (m.role='member' or auth.jwt()->>'aal'='aal2')) $$;
create or replace function public.academy_owner_ok() returns boolean language sql stable security definer set search_path='' as $$ select public.academy_member_ok() and exists(select 1 from public.memberships where user_id=auth.uid() and role='owner') and auth.jwt()->>'aal'='aal2' $$;
create or replace function public.academy_list_members() returns table(user_id uuid,email text,status text,role text,verified boolean,created_at timestamptz) language plpgsql security definer set search_path='' as $$ begin if not public.academy_owner_ok() then raise exception 'Owner MFA required'; end if; return query select m.user_id,u.email::text,m.status,m.role,u.email_confirmed_at is not null,m.created_at from public.memberships m join auth.users u on u.id=m.user_id order by m.created_at desc; end $$;
create or replace function public.academy_set_status(target_id uuid,new_status text) returns void language plpgsql security definer set search_path='' as $$ declare previous text; begin if not public.academy_owner_ok() then raise exception 'Owner MFA required'; end if; if new_status not in ('approved','rejected','suspended','pending') or new_status is null then raise exception 'Invalid status'; end if; select status into previous from public.memberships where user_id=target_id and role='member' for update; if not found then raise exception 'Member not found'; end if; if new_status='approved' and not exists(select 1 from auth.users where id=target_id and email_confirmed_at is not null) then raise exception 'Email not verified'; end if; update public.memberships set status=new_status where user_id=target_id; insert into public.membership_audit(actor,target,old_status,new_status) values(auth.uid(),target_id,previous,new_status); end $$;
revoke all on function public.academy_member_ok(),public.academy_owner_ok(),public.academy_list_members(),public.academy_set_status(uuid,text) from public,anon;
grant execute on function public.academy_member_ok(),public.academy_owner_ok(),public.academy_list_members(),public.academy_set_status(uuid,text) to authenticated;
drop policy if exists approved_members_only on public.lesson_progress;
create policy approved_members_only on public.lesson_progress as restrictive for all to authenticated using ((select public.academy_member_ok())) with check ((select public.academy_member_ok()));
drop policy if exists approved_members_only on public.exam_attempts;
create policy approved_members_only on public.exam_attempts as restrictive for all to authenticated using ((select public.academy_member_ok())) with check ((select public.academy_member_ok()));
commit;
