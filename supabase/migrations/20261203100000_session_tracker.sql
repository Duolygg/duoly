-- Live session tracker: "your teammate is on the way" (owner decision 2026-12-03).
--
-- After a teammate accepts an order, the customer's order room shows where the session stands,
-- like a delivery tracker: Accepted -> Launching the game -> Invite sent -> In the lobby.
-- Every step after Accepted is a real tap by the teammate on their desk, never a timer, so the
-- room only says what the teammate actually reported.
--
--   * The steps live on the assignment, not the order. A re-roll or a handover starts a new
--     assignment, so the new teammate starts from Accepted again.
--   * Steps only move forward. Reporting a later step fills any earlier step that was skipped
--     with the same time, so the room never shows a gap. Reporting a step twice keeps the first
--     time.
--   * Single orders only. A team seat has several teammates and its own roster in the room.
--   * Both DTOs gain one key, 'session' (null when there is no current assignment). The
--     contracts read it as optional, so the code ships first and this migration after.
begin;

alter table public.order_assignments
  add column launching_at timestamptz,
  add column invite_sent_at timestamptz,
  add column in_lobby_at timestamptz,
  add constraint order_assignments_session_order_check check (
    (launching_at is null or launching_at >= accepted_at)
    and (invite_sent_at is null or (launching_at is not null and invite_sent_at >= launching_at))
    and (in_lobby_at is null or (invite_sent_at is not null and in_lobby_at >= invite_sent_at))
  );

-- Where the current assignment stands. Times only: no teammate id ever leaves through it.
create or replace function public.order_session_dto(p_assignment uuid)
 returns jsonb
 language sql
 stable
 set search_path to ''
as $function$
  select pg_catalog.jsonb_build_object(
    'launching_at', a.launching_at, 'invite_sent_at', a.invite_sent_at, 'in_lobby_at', a.in_lobby_at)
  from public.order_assignments a where a.id = p_assignment;
$function$;

revoke all on function public.order_session_dto(uuid) from public, anon, authenticated, service_role;

create or replace function public.order_customer_dto(p_order orders)
 returns jsonb
 language sql
 stable
 set search_path to ''
as $function$
  select pg_catalog.jsonb_build_object(
    'id',p_order.id,'public_reference',p_order.public_reference,'status',p_order.status,
    'game',p_order.game,'service',p_order.service,'title',p_order.title,'units',p_order.units,'unit',p_order.unit,'gg',p_order.gg,
    'rank',p_order.rank,'region',p_order.region,'ign',p_order.ign,'note',p_order.note,'voice',p_order.voice,
    'amount_eur_cents',p_order.amount_eur_cents,'created_at',p_order.created_at,'queued_at',p_order.queued_at,
    'accepted_at',p_order.accepted_at,'completed_at',p_order.completed_at,'cancelled_at',p_order.cancelled_at,
    'cancel_reason',p_order.cancel_reason,'rerolls',p_order.rerolls,'current_assignment_id',p_order.current_assignment_id,
    'teammate',(select pg_catalog.jsonb_build_object('name',p.name,'image',p.image,'country',p.country,'bio',p.bio,
      'languages',pg_catalog.to_jsonb(p.languages),'trust_badge',public.teammate_trust_badge(p.id)) from public.profiles p where p.id=p_order.assigned_teammate_id),
    'review',(select public.order_review_dto(r) from public.order_reviews r where r.order_id=p_order.id),
    'tip',(select public.tip_dto(t) from public.order_tips t where t.order_id=p_order.id),
    'reports',coalesce((select pg_catalog.jsonb_agg(public.order_report_customer_dto(r) order by r.created_at) from public.order_reports r where r.order_id=p_order.id and r.customer_id=p_order.customer_id),'[]'::jsonb),
    'free_perk',public.order_is_free_perk(p_order.id),
    'payment',(select pg_catalog.jsonb_build_object('amount_minor',op.amount_minor,'currency',pg_catalog.upper(op.currency),
        'method',op.payment_method_type,'wallet_eur_cents',coalesce(tm.wallet_eur_cents,p_order.wallet_eur_cents))
      from (select 1) one
      left join public.order_teams tm on tm.id=p_order.team_id
      left join public.order_payments op on op.order_id=coalesce(tm.lead_order_id,p_order.id)),
    'seat',p_order.seat,
    'team',case when p_order.team_id is not null then public.order_team_customer_dto(p_order.team_id) end,
    'role',p_order.role,'character',p_order.character_name,
    'session',public.order_session_dto(p_order.current_assignment_id));
$function$;

create or replace function public.order_teammate_dto(p_order orders)
 returns jsonb
 language sql
 stable
 set search_path to ''
as $function$
  select pg_catalog.jsonb_build_object(
    'id', p_order.id, 'public_reference', p_order.public_reference, 'status', p_order.status,
    'game', p_order.game, 'service', p_order.service, 'title', p_order.title,
    'units', p_order.units, 'unit', p_order.unit, 'gg', p_order.gg, 'rank', p_order.rank,
    'region', p_order.region, 'ign', p_order.ign, 'note', p_order.note, 'voice', p_order.voice,
    'mood', p_order.mood,
    'customer_name', p_order.customer_name, 'customer_image', p_order.customer_image,
    'customer_country', p_order.customer_country, 'payout_usd_cents', p_order.payout_usd_cents,
    'current_assignment_id', p_order.current_assignment_id,
    'team', case when p_order.team_id is not null then public.order_team_teammate_dto(p_order.team_id) end,
    'role', p_order.role, 'character', p_order.character_name,
    'session', public.order_session_dto(p_order.current_assignment_id));
$function$;

-- The teammate playing an order reports the next step. Same access checks as accept_order.
create or replace function public.teammate_session_step(p_order_id uuid, p_step text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare v_actor uuid := auth.uid(); v public.orders; v_now timestamptz := pg_catalog.clock_timestamp();
begin
  if v_actor is null then return public.order_error(401, 'Authentication required.'); end if;
  if p_step is null or p_step not in ('launching', 'invite_sent', 'in_lobby') then
    return public.order_error(400, 'Invalid order request.');
  end if;
  if not exists (select 1 from public.account_roles as r join public.teammate_order_access as a on a.user_id = r.user_id
      where r.user_id = v_actor and r.role = 'teammate' and a.discord_id is not null and a.discord_verified_at is not null and not a.suspended) then
    return public.order_error(403, 'Verified teammate access required.');
  end if;
  select o.* into v from public.orders as o
    where o.id = p_order_id and o.assigned_teammate_id = v_actor and o.status = 'in_progress' for update;
  if v.id is null or v.current_assignment_id is null then return public.order_error(404, 'Order not found.'); end if;
  if v.team_id is not null then return public.order_error(409, 'Order action unavailable.'); end if;
  update public.order_assignments as a set
      launching_at = coalesce(a.launching_at, v_now),
      invite_sent_at = case when p_step in ('invite_sent', 'in_lobby') then coalesce(a.invite_sent_at, v_now) else a.invite_sent_at end,
      in_lobby_at = case when p_step = 'in_lobby' then coalesce(a.in_lobby_at, v_now) else a.in_lobby_at end
    where a.id = v.current_assignment_id and a.order_id = v.id and a.teammate_id = v_actor and a.ended_at is null;
  if not found then return public.order_error(409, 'Order action unavailable.'); end if;
  return pg_catalog.jsonb_build_object('order', public.order_teammate_dto(v));
end;
$function$;

revoke all on function public.teammate_session_step(uuid, text) from public, anon, authenticated, service_role;
grant execute on function public.teammate_session_step(uuid, text) to authenticated;

commit;
