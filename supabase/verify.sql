-- FullStack Academy — read-only database inspection
-- Run in Supabase SQL Editor. Does not read personal records or modify the database.
-- Review the reported objects, policies and grants against schema.sql.
-- Presence checks are not a substitute for live two-account authorization tests.

-- Expected tables and row-level security.
with expected(table_name) as (values
  ('lesson_progress'), ('exam_attempts'), ('memberships'), ('membership_audit'),
  ('library_saves'), ('library_history'), ('library_days'), ('tutorial_progress'),
  ('course_area_exam_attempts')
)
select e.table_name,
       case when c.oid is null then 'MISSING'
            when not c.relrowsecurity then 'RLS DISABLED'
            else 'OK' end as status
from expected e
left join pg_namespace n on n.nspname = 'public'
left join pg_class c on c.relnamespace = n.oid and c.relname = e.table_name
  and c.relkind in ('r', 'p')
order by e.table_name;

-- Expected policy names. Inspect their actual expressions in the next query.
with expected(table_name, policy_name) as (values
  ('lesson_progress', 'own progress'),
  ('lesson_progress', 'require enrolled mfa'),
  ('lesson_progress', 'approved_members_only'),
  ('exam_attempts', 'own attempts read'),
  ('exam_attempts', 'own attempts insert'),
  ('exam_attempts', 'require enrolled mfa'),
  ('exam_attempts', 'approved_members_only'),
  ('memberships', 'own_membership'),
  ('library_saves', 'own_library'),
  ('library_history', 'own_library'),
  ('library_days', 'own_library'),
  ('tutorial_progress', 'own_progress'),
  ('course_area_exam_attempts', 'own_area_exam_read'),
  ('course_area_exam_attempts', 'own_area_exam_insert')
)
select e.table_name, e.policy_name,
       case when p.policyname is null then 'MISSING' else 'PRESENT' end as status
from expected e
left join pg_policies p on p.schemaname = 'public'
  and p.tablename = e.table_name and p.policyname = e.policy_name
order by e.table_name, e.policy_name;

-- Inspect all policies (including unexpected policies) on application tables.
select tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public' and tablename in (
  'lesson_progress','exam_attempts','memberships','membership_audit',
  'library_saves','library_history','library_days','tutorial_progress',
  'course_area_exam_attempts'
)
order by tablename, policyname;

-- Required RPC and trigger functions; confirm security definer and search_path.
with expected(signature) as (values
  ('public.learning_mfa_ok()'), ('public.academy_new_member()'),
  ('public.academy_member_ok()'), ('public.academy_owner_ok()'),
  ('public.academy_list_members()'), ('public.academy_set_status(uuid,text)')
)
select e.signature,
       case when p.oid is null then 'MISSING' else 'PRESENT' end as status,
       p.prosecdef as security_definer, p.proconfig as configuration,
       case when p.oid is not null then has_function_privilege('anon',p.oid,'EXECUTE') end as anon_execute,
       case when p.oid is not null then has_function_privilege('authenticated',p.oid,'EXECUTE') end as authenticated_execute
from expected e left join pg_proc p on p.oid = to_regprocedure(e.signature)
order by e.signature;

-- Registration trigger and unique owner index.
select 'registration trigger' as check_name,
       exists(select 1 from pg_trigger where tgrelid = 'auth.users'::regclass
              and tgname = 'academy_new_member' and not tgisinternal
              and tgenabled <> 'D') as present
union all
select 'single-owner index', exists(
  select 1 from pg_indexes where schemaname = 'public'
  and tablename = 'memberships' and indexname = 'one_academy_owner'
);

-- Inspect actual grants (expected: no PUBLIC/anon application table grants;
-- authenticated has only the required per-table privileges).
select table_name, grantee, privilege_type
from information_schema.table_privileges
where table_schema = 'public' and grantee in ('PUBLIC','anon','authenticated')
  and table_name in ('lesson_progress','exam_attempts','memberships','membership_audit',
                     'library_saves','library_history','library_days','tutorial_progress',
                     'course_area_exam_attempts')
order by table_name, grantee, privilege_type;
