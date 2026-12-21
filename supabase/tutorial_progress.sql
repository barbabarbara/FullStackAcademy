begin;
create table if not exists public.tutorial_progress(user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,tutorial_id text not null check(length(tutorial_id) between 1 and 200),lesson_id text not null check(length(lesson_id) between 1 and 400),completed boolean not null default false,note text not null default '' check(length(note)<=20000),primary key(user_id,tutorial_id,lesson_id));
alter table public.tutorial_progress enable row level security;
revoke all on public.tutorial_progress from public,anon,authenticated;
grant select,insert,update,delete on public.tutorial_progress to authenticated;
drop policy if exists own_progress on public.tutorial_progress;
create policy own_progress on public.tutorial_progress for all to authenticated using(user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok())) with check(user_id=auth.uid() and (select public.academy_member_ok()) and (select public.learning_mfa_ok()));
commit;
