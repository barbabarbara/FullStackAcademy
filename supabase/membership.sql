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
