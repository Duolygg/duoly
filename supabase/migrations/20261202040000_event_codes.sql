-- Seasonal event codes (src/contracts/events.ts): XMAS10, NEWYEAR10, LOVE10, EASTER10, SPOOKY10,
-- BLACKFRIDAY10. 10% off, typed in the checkout code box, for a customer's next 5 orders during
-- the event. One discount per order (src/server/pro/discounts.ts), and Duoly pays for it: the
-- teammate payout is untouched. The checkout handler checks the code and the count; the
-- database keeps the record and refuses a second discount on the same intent.

begin;

alter table public.checkout_intents
  add column event_code text
    check (event_code is null or event_code ~ '^[A-Z0-9]{3,20}$'),
  add column event_discount_cents integer not null default 0
    check (event_discount_cents >= 0 and event_discount_cents <= 10000),
  add constraint checkout_intents_event_code_pair
    check ((event_discount_cents > 0) = (event_code is not null)),
  add constraint checkout_intents_one_discount_event
    check (event_discount_cents = 0 or (pro_discount_cents = 0 and first_order_discount_cents = 0));

create index checkout_intents_event_uses
  on public.checkout_intents(customer_id, event_code, created_at)
  where event_code is not null;

-- How many times a customer used an event code since the event started: paid checkouts plus
-- ones still open, so two tabs can't take a sixth use. Called by the checkout handler.
create function public.event_code_uses(p_customer uuid, p_code text, p_since timestamptz)
returns integer
language sql stable security definer set search_path = '' as $$
  select pg_catalog.count(*)::integer
  from public.checkout_intents i
  where i.customer_id = p_customer
    and i.event_code = p_code
    and i.created_at >= p_since
    and (i.status = 'paid'
      or (i.status in ('open','processing') and i.expires_at > pg_catalog.clock_timestamp()));
$$;
revoke all on function public.event_code_uses(uuid, text, timestamptz)
  from public, anon, authenticated;
grant execute on function public.event_code_uses(uuid, text, timestamptz) to service_role;

-- Order value before discounts now adds the event discount back too (teammate priority delay).
create or replace function public.order_list_eur_cents(p_order public.orders) returns integer
language sql stable security invoker set search_path = '' as $$
  select p_order.amount_eur_cents + coalesce((select i.first_order_discount_cents + i.pro_discount_cents
      + i.event_discount_cents
    from public.checkout_intents i where i.order_id = p_order.id), 0);
$$;

-- Analytics: list price and discount include the event discount.
create or replace function public.analytics_funded_properties(i public.checkout_intents)
returns jsonb
language sql security definer set search_path = '' as $$
  select pg_catalog.jsonb_strip_nulls(pg_catalog.jsonb_build_object(
    'funding', case when i.free_coaching then 'free'
      when i.wallet_eur_cents = i.amount_eur_cents then 'wallet'
      when i.wallet_eur_cents > 0 then 'mixed' else 'card' end,
    'list_eur_cents', i.amount_eur_cents + i.first_order_discount_cents + i.pro_discount_cents
      + i.event_discount_cents,
    'funded_eur_cents', case when i.free_coaching then 0 else i.amount_eur_cents end,
    'card_eur_cents', case when i.free_coaching then 0 else i.amount_eur_cents - i.wallet_eur_cents end,
    'wallet_eur_cents', case when i.free_coaching then 0 else i.wallet_eur_cents end,
    'discount_eur_cents', i.first_order_discount_cents + i.pro_discount_cents + i.event_discount_cents,
    'free_perk', i.free_coaching,
    'game', i.game, 'service', public.analytics_service_slug(i.service), 'units', i.units,
    'stream', i.streamer_id is not null,
    'payment_state', case when i.free_coaching or i.wallet_eur_cents = i.amount_eur_cents then 'n_a'
      else (select case when p.state in ('authorized','captured') then p.state end
        from public.order_payments p where p.order_id = i.order_id) end));
$$;

commit;
