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
commit;
