-- 0074: an agency owner always holds the owner seat.
--
-- Before 0073 an owner could seat themself in a narrower role (analyst,
-- chatter, ...). 0073 gave every owner an owner seat but skipped owners who
-- already had a seat, and org_add_member still let an owner pick a narrower
-- role. can_act_for() reads the seat's role, so such an owner could not manage
-- their own agency's creators. The same holds for an owner without any seat.

create or replace function public.org_add_member(p_org uuid, p_email text, p_role org_role)
returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare v_email text; v_inv public.org_invites%rowtype; v_time timestamptz; v_owner public.profiles%rowtype;
begin
  if not public._owns_org(p_org) then return 'not_owner'; end if;
  if p_role is null then return 'invalid_role'; end if;
  v_email := public._org_invite_email(p_email);
  if v_email is null then return 'invalid_email'; end if;
  select p.* into v_owner from public.orgs o join public.profiles p on p.id = o.owner_id where o.id = p_org;
  if lower(coalesce(v_owner.email, '')) = v_email then
    -- 0074: the owner's own seat is always the owner seat; a narrower role
    -- would take away rights over the agency's creators.
    if p_role <> 'owner' then return 'invalid_role'; end if;
    insert into public.org_members (org_id, profile_id, role) values (p_org, v_owner.id, p_role)
      on conflict (org_id, profile_id) do update set role = excluded.role;
    return 'ok';
  end if;
  if p_role = 'owner' then return 'invalid_role'; end if;
  if public._org_invite_throttled(p_org) then return 'rate_limited'; end if;
  -- Lock one recipient before any invite: accept and reinvite share this order.
  perform 1 from public.profiles where lower(email) = v_email and is_active
     and (approval_status = 'approved' or role = 'admin') order by id limit 1 for update;
  select * into v_inv from public.org_invites where org_id = p_org
     and lower(email) = v_email and status = 'pending' for update;
  -- Recheck the sender after every existing recipient/invitation lock wait.
  if not public._owns_org(p_org) then return 'not_owner'; end if;
  v_time := clock_timestamp();
  if v_inv.id is not null then
    if v_inv.expires_at > v_time and v_inv.role = p_role then return 'ok'; end if;
    update public.org_invites set status = case when v_inv.expires_at > v_time then 'revoked' else 'expired' end
     where id = v_inv.id;
  end if;
  insert into public.org_invites (org_id, email, status, created_at, expires_at, role)
    values (p_org, v_email, 'pending', v_time, v_time + interval '7 days', p_role);
  return 'ok';
end;
$$;
revoke execute on function public.org_add_member(uuid, text, public.org_role) from public, anon;
grant execute on function public.org_add_member(uuid, text, public.org_role) to authenticated;

-- 0071 took INSERT and UPDATE from sessions but left DELETE, so an owner could
-- delete their own seat past org_remove_member's check. Seats leave through the
-- RPCs only. One block, so that no delete already allowed lands after the repair.
do $$
begin
  set local lock_timeout = '5s';
  lock table public.org_members in share row exclusive mode;
  insert into public.org_members (org_id, profile_id, role)
    select o.id, o.owner_id, 'owner'::public.org_role from public.orgs o
    on conflict (org_id, profile_id) do update set role = excluded.role
    where org_members.role <> excluded.role;
  revoke delete on public.org_members from anon, authenticated;
end $$;

-- ── the migration level this database was built to ─────────────────────────
create or replace function public.schema_version()
returns integer language sql immutable set search_path = public, pg_temp as $$ select 74 $$;
revoke execute on function public.schema_version() from public, anon, authenticated;
grant execute on function public.schema_version() to service_role;
comment on function public.schema_version() is 'Migration level of this database (0074). Every migration redefines it with its own number; the app flags a database behind its expected level.';
