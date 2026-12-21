-- FullStack Academy — database schema
-- Install on a new, dedicated Supabase project using SQL Editor as postgres.
-- Existing working deployments do not need to run this file again.
-- All objects are created in a single transaction. No data reset is included.
-- Review schema differences and back up data before using this on an existing database.

begin;

-- 1. Original curriculum progress and exams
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
revoke all on public.lesson_progress, public.exam_attempts from public,anon,authenticated;
grant select,insert,update,delete on public.lesson_progress to authenticated;
grant select,insert on public.exam_attempts to authenticated;
drop policy if exists "own progress" on public.lesson_progress;
create policy "own progress" on public.lesson_progress for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
drop policy if exists "own attempts read" on public.exam_attempts;
create policy "own attempts read" on public.exam_attempts for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists "own attempts insert" on public.exam_attempts;
create policy "own attempts insert" on public.exam_attempts for insert to authenticated with check ((select auth.uid())=user_id);

-- 2. MFA enforcement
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


-- 3. Membership approval, owner authorization and audit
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

-- 4. Personal library, study activity and saved resources
create table if not exists public.library_saves (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 kind text not null check(kind in ('favorite','bookmark')),
 target text not null check(target ~ '^(course/[0-9]+|courses/[a-z][a-z0-9-]*|lesson/[0-9]+:[0-9]+|tutorial/[a-zA-Z0-9_-]+)$' and length(target)<=200),
 created_at timestamptz not null default now(), primary key(user_id,kind,target)
);
create table if not exists public.library_history (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 target text not null check(target ~ '^(lesson/[0-9]+:[0-9]+|tutorial/[a-zA-Z0-9_-]+)$' and length(target)<=200),
 viewed_at timestamptz not null default now(), primary key(user_id,target)
);
create table if not exists public.library_days (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 study_day date not null default ((now() at time zone 'Europe/Stockholm')::date), primary key(user_id,study_day)
);
do $$ declare t text; begin foreach t in array array['library_saves','library_history','library_days'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('revoke all on public.%I from public,anon,authenticated',t);
 execute format('grant select,insert,update,delete on public.%I to authenticated',t);
 execute format('drop policy if exists own_library on public.%I',t);
 execute format('create policy own_library on public.%I for all to authenticated using (user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok())) with check (user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok()))',t);
end loop; end $$;
-- 5. Coursebook and reference tutorial progress
create table if not exists public.tutorial_progress(user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,tutorial_id text not null check(length(tutorial_id) between 1 and 200),lesson_id text not null check(length(lesson_id) between 1 and 400),completed boolean not null default false,note text not null default '' check(length(note)<=20000),primary key(user_id,tutorial_id,lesson_id));
alter table public.tutorial_progress enable row level security;
revoke all on public.tutorial_progress from public,anon,authenticated;
grant select,insert,update,delete on public.tutorial_progress to authenticated;
drop policy if exists own_progress on public.tutorial_progress;
create policy own_progress on public.tutorial_progress for all to authenticated using(user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok())) with check(user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok()));
-- 6. Subject-area assessments
create table if not exists public.course_area_exam_attempts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 area_id text not null check(area_id in ('frontend','backend','databases','devops','ai','engineering','design','testing','security','architecture','data','professional')),
 score integer not null check(score between 0 and 6),
 created_at timestamptz not null default now()
);
alter table public.course_area_exam_attempts enable row level security;
revoke all on public.course_area_exam_attempts from public,anon,authenticated;
grant select,insert on public.course_area_exam_attempts to authenticated;
drop policy if exists own_area_exam_read on public.course_area_exam_attempts;
create policy own_area_exam_read on public.course_area_exam_attempts for select to authenticated using(user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok()));
drop policy if exists own_area_exam_insert on public.course_area_exam_attempts;
create policy own_area_exam_insert on public.course_area_exam_attempts for insert to authenticated with check(user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok()));
notify pgrst, 'reload schema';

commit;
