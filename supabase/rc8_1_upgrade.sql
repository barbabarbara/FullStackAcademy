-- RC8.1 upgrade. Run in Supabase SQL Editor AFTER the original schema, MFA and membership migrations.
-- No learning or exam records are deleted or remapped.
begin;
create table if not exists public.library_saves (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 kind text not null check(kind in ('favorite','bookmark')),
 target text not null check(target ~ '^(course/[0-9]+|courses/[a-z][a-z0-9-]*|lesson/[0-9]+:[0-9]+|tutorial/[a-zA-Z0-9_-]+)$' and length(target)<=200),
 created_at timestamptz not null default now(), primary key(user_id,kind,target)
);
-- Extend existing RC8 saves to the new course routes without deleting saved data.
alter table public.library_saves drop constraint if exists library_saves_target_check;
alter table public.library_saves add constraint library_saves_target_check
 check(target ~ '^(course/[0-9]+|courses/[a-z][a-z0-9-]*|lesson/[0-9]+:[0-9]+|tutorial/[a-zA-Z0-9_-]+)$' and length(target)<=200);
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
create table if not exists public.tutorial_progress(user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,tutorial_id text not null check(length(tutorial_id) between 1 and 200),lesson_id text not null check(length(lesson_id) between 1 and 400),completed boolean not null default false,note text not null default '' check(length(note)<=20000),primary key(user_id,tutorial_id,lesson_id));
alter table public.tutorial_progress enable row level security;
revoke all on public.tutorial_progress from public,anon,authenticated;
grant select,insert,update,delete on public.tutorial_progress to authenticated;
drop policy if exists own_progress on public.tutorial_progress;
create policy own_progress on public.tutorial_progress for all to authenticated using(user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok())) with check(user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok()));
-- New area exam results are independent of legacy numeric exam_attempts IDs.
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
