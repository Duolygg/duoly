-- Our public Discord moved to https://discord.gg/duoly (owner decision 2026-12-03).
--
-- The order chat's one-time "Join our Discord" message is written by two functions:
-- order_chat_system_events (single orders, 20261105180000) and order_team_sync (team orders,
-- 20261106190000). Both are rebuilt from their live definition with only the invite link swapped,
-- so nothing else in them can drift. Each must contain the old link exactly once per message it
-- sends, or the migration stops. Chats sent before this keep the old link; the site still shows
-- those as the Discord card (isDiscordInvite in src/site/nav.ts).
--
-- A later migration that copies either function should start from the live definition (or from
-- this change), not from the two older files above.
begin;

do $$
declare
  v_fn regprocedure;
  v_def text;
begin
  foreach v_fn in array array[
    'public.order_chat_system_events(public.orders)'::regprocedure,
    'public.order_team_sync()'::regprocedure
  ] loop
    v_def := pg_catalog.pg_get_functiondef(v_fn);
    if pg_catalog.strpos(v_def, 'https://discord.gg/KuVyByUyV4') = 0 then
      raise exception 'The old Discord invite is not in %', v_fn;
    end if;
    execute pg_catalog.replace(v_def, 'https://discord.gg/KuVyByUyV4', 'https://discord.gg/duoly');
  end loop;
end $$;

commit;
