-- The Winter Boss (owner decision 2026-12-03): during the Christmas event (src/contracts/events.ts,
-- December 1 to 26, Vienna time) every paid order is one hit on a shared boss with 150 health on
-- the homepage. When the hits reach 150 the boss is defeated, and the homepage says when. Bragging
-- rights only: nothing is paid out and nobody is named.
--
--   * A hit is a paid order: queued, in progress or completed. An order that expires or is
--     cancelled is refunded, so it stops counting. A free perk order is not paid and never counts.
--   * A team order (several seats, one payment) is one hit, at the time it was placed.
--   * defeated_at is the time of the 150th hit, so it never moves once the boss has fallen.
--   * Public and identical for everyone (src/server/home/live.ts caches it with the other homepage
--     figures): only a count and a time leave the database.
begin;

create or replace function public.winter_boss()
returns jsonb language sql stable security definer set search_path = '' as $$
  with win as (
    select pg_catalog.make_timestamptz(y, 12, 1, 0, 0, 0, 'Europe/Vienna') as starts,
      pg_catalog.make_timestamptz(y, 12, 27, 0, 0, 0, 'Europe/Vienna') as ends
    from (select (pg_catalog.date_part('year', pg_catalog.timezone('Europe/Vienna', pg_catalog.now()))
        - case when pg_catalog.date_part('month', pg_catalog.timezone('Europe/Vienna', pg_catalog.now())) < 12
          then 1 else 0 end)::integer as y) as yr
  ),
  hits as (
    select pg_catalog.min(o.created_at) as at
    from public.orders o, win
    where o.created_at >= win.starts and o.created_at < win.ends
      and o.status in ('queued', 'in_progress', 'completed')
      and not public.order_is_free_perk(o.id)
    group by coalesce(o.team_id, o.id)
  ),
  ranked as (select at, pg_catalog.row_number() over (order by at) as n from hits)
  select pg_catalog.jsonb_build_object(
    'hp', 150,
    'hits', (select pg_catalog.count(*)::integer from hits),
    'defeated_at', (select ranked.at from ranked where ranked.n = 150));
$$;

revoke all on function public.winter_boss() from public, anon, authenticated, service_role;
grant execute on function public.winter_boss() to anon, authenticated;

commit;
