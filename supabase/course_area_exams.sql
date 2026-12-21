begin;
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
commit;
