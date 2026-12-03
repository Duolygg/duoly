/* global Response, fetch, AbortSignal, URL, window */
import { MatchReportResponseSchema } from '../../contracts/match-reports';
import {
  TeammateOrderSchema,
  OrderResponseSchemas,
  SessionStepSchema,
} from '../../contracts/orders';
import { TeammateStatsResponseSchema } from '../../contracts/reviews';
import { QueueSettingsResponseSchema } from '../../contracts/queue-settings';
import { z } from 'zod';
import { canTake } from '../../design-reference/lib/access';
const PresenceSchema = z
  .object({
    online: z.boolean(),
    // Postgres jsonb sends "+00:00", not "Z" (going online failed on the offset).
    online_since: z.iso.datetime({ offset: true }).nullable(),
    forced_offline: z.object({ reason: z.string(), by: z.string() }).nullable(),
    // seconds until 4 hours without activity switch them offline (20261105160000); null when busy/offline
    afk_in: z.number().int().nonnegative().nullable().optional(),
  })
  .strict();
const json = (data, status = 200) => Response.json(data, { status });
/** @param {{ csrf: string, fetcher?: (url: string, init?: RequestInit) => Promise<Response> }} options */
export function createTeammateFetch({ csrf, fetcher = fetch }) {
  const request = async (url, schema, init = {}) => {
    const response = await fetcher(url, {
      credentials: 'same-origin',
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
      ...init,
    });
    if (!response.ok) throw { status: response.status };
    return schema.parse(await response.json());
  };
  return async (path, init = {}) => {
    try {
      if (path === '/api/presence') {
        let command;
        try {
          command = JSON.parse(init.body || '{}');
        } catch {
          return json({ error: 'Invalid presence command' }, 400);
        }
        if (!csrf || init.method !== 'POST')
          return json({ error: 'Invalid presence command' }, 400);
        const result = await request('/api/teammate/presence', PresenceSchema, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...command, csrf }),
        });
        return json(toOriginalPresence(result));
      }
      if (path === '/api/queue-settings') {
        let body;
        if (init.method === 'POST') {
          try {
            body = JSON.parse(init.body || '{}');
          } catch {
            return json({ error: 'Invalid queue settings' }, 400);
          }
          if (
            !csrf ||
            !Array.isArray(body.enabledGames) ||
            typeof body.voiceOptIn !== 'boolean' ||
            Object.keys(body).length !== 2
          )
            return json({ error: 'Invalid queue settings' }, 400);
        }
        const settings = await request(
          '/api/teammate/queue-settings',
          QueueSettingsResponseSchema,
          init.method === 'POST'
            ? {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ csrf, ...body }),
              }
            : {},
        );
        return json({
          allowedGames: settings.allowed_games,
          enabledGames: settings.enabled_games,
          ggAccess: settings.gg_access,
          // comp games: before the migration, a Gamer Girl teammate had none
          compGames:
            settings.approved_games ??
            (settings.gg_access ? [] : settings.allowed_games),
          voiceOptIn: settings.voice_opt_in,
        });
      }
      if (path === '/api/desk') {
        const [queue, assignment] = await Promise.all([
          request('/api/teammate/queue', OrderResponseSchemas.teammateQueue),
          request(
            '/api/teammate/order',
            OrderResponseSchemas.teammateAssignment,
          ),
        ]);
        if (
          queue.orders.some((o) => o.status !== 'queued') ||
          (assignment.order &&
            (assignment.order.status !== 'in_progress' ||
              !assignment.order.current_assignment_id))
        )
          throw new Error('Invalid assignment');
        return json({
          // the full name only shows once the order is accepted (the server masks it too)
          queue: queue.orders.map((o) => ({
            ...toOriginalTeammateOrder(o),
            customer: maskName(o.customer_name),
          })),
          mine: assignment.order
            ? toOriginalTeammateOrder(assignment.order)
            : null,
        });
      }
      if (path === '/api/teammate/stats')
        return json(
          await request('/api/teammate/stats', TeammateStatsResponseSchema),
        );
      // Win/loss orders (20261102160000): the match report, with the server's message on refusal.
      if (path.startsWith('/api/orders/') && path.endsWith('/match-report')) {
        const id = path.slice('/api/orders/'.length, -'/match-report'.length);
        if (!TeammateOrderSchema.shape.id.safeParse(id).success)
          return json({ error: 'Invalid command' }, 400);
        const post = init.method === 'POST';
        const res = await fetcher(
          '/api/teammate/orders/' + id + '/match-report',
          {
            credentials: 'same-origin',
            cache: 'no-store',
            redirect: 'error',
            signal: AbortSignal.timeout(10000),
            ...(post
              ? {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ csrf, ...JSON.parse(init.body) }),
                }
              : {}),
          },
        );
        const data = await res.json().catch(() => ({}));
        if (!res.ok)
          return json(
            { error: data.error || 'Couldn’t save the match report.' },
            res.status,
          );
        return json(MatchReportResponseSchema.parse(data));
      }
      if (path.startsWith('/api/orders/')) {
        const id = path.slice('/api/orders/'.length);
        const parsedId = TeammateOrderSchema.shape.id.safeParse(id);
        let body;
        try {
          body = JSON.parse(init.body);
        } catch {
          return json({ error: 'Invalid command' }, 400);
        }
        if (
          parsedId.success &&
          csrf &&
          init.method === 'POST' &&
          body.action === 'pass' &&
          Object.keys(body).length === 1
        ) {
          // Play again picked this teammate: pass, the order goes to everyone.
          await request(
            '/api/teammate/orders/' + id + '/pass',
            OrderResponseSchemas.pickedPass,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ csrf }),
            },
          );
          return json({ passed: true });
        }
        // Live session tracker (20261203100000): the next step, which the customer's room shows.
        if (
          parsedId.success &&
          csrf &&
          init.method === 'POST' &&
          body.action === 'step' &&
          SessionStepSchema.safeParse(body.step).success &&
          Object.keys(body).length === 2
        ) {
          const result = await request(
            '/api/teammate/orders/' + id + '/step',
            OrderResponseSchemas.teammateOrder,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ csrf, step: body.step }),
            },
          );
          if (result.order.id !== id || result.order.status !== 'in_progress')
            throw new Error('Unconfirmed step');
          return json({ order: toOriginalTeammateOrder(result.order) });
        }
        // Hand over the order they're playing: a one-time link (15 minutes) for another teammate.
        if (
          parsedId.success &&
          csrf &&
          init.method === 'POST' &&
          (body.action === 'handover' || body.action === 'handover-cancel') &&
          Object.keys(body).length === 1
        ) {
          const post = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ csrf }),
          };
          if (body.action === 'handover-cancel') {
            await request(
              '/api/teammate/orders/' + id + '/handover-cancel',
              OrderResponseSchemas.teammateHandoverRevoked,
              post,
            );
            return json({ revoked: true });
          }
          const link = await request(
            '/api/teammate/orders/' + id + '/handover',
            OrderResponseSchemas.teammateHandover,
            post,
          );
          return json({
            url: new URL(
              '/claim/' + encodeURIComponent(link.token),
              window.location.origin,
            ).toString(),
            expiresAt: Date.parse(link.expiresAt),
          });
        }
        if (
          !parsedId.success ||
          !csrf ||
          init.method !== 'POST' ||
          body.action !== 'accept' ||
          Object.keys(body).length !== 1
        )
          return json({ error: 'Invalid command' }, 400);
        const result = await request(
          '/api/teammate/orders/' + id + '/accept',
          OrderResponseSchemas.teammateOrder,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ csrf }),
          },
        );
        if (
          result.order.id !== id ||
          result.order.status !== 'in_progress' ||
          !result.order.current_assignment_id
        )
          throw new Error('Unconfirmed acceptance');
        return json({ order: toOriginalTeammateOrder(result.order) });
      }
      return json({ error: 'Unsupported action' }, 404);
    } catch (error) {
      return json(
        { error: 'Could not load the teammate desk.' },
        [401, 403, 404, 409].includes(error.status) ? error.status : 503,
      );
    }
  };
}

export function toOriginalPresence(raw) {
  const presence = PresenceSchema.parse(raw);
  return {
    online: presence.online,
    onlineSince: presence.online_since
      ? Date.parse(presence.online_since)
      : null,
    forcedOffline: presence.forced_offline,
    afkIn: presence.afk_in ?? null,
  };
}

/** Null means the first queue snapshot, which must stay silent. */
export function newEligibleOrders(previousIds, orders, access, settings) {
  if (previousIds === null) return [];
  const seen = new Set(previousIds);
  const enabled = new Set(settings?.enabledGames || []);
  return orders.filter(
    (order) =>
      !seen.has(order.id) &&
      canTake(order, access) &&
      enabled.has(order.game) &&
      (settings?.voiceOptIn || !order.voice),
  );
}

/** "Chester" -> "C*****r": what a teammate sees of the customer before accepting. */
export function maskName(name) {
  const chars = Array.from(String(name || ''));
  if (chars.length === 0) return '*';
  if (chars.length <= 2) return chars[0] + '*';
  return chars[0] + '*'.repeat(chars.length - 2) + chars[chars.length - 1];
}

/** Privacy-safe DTO to Fabian's display shape. UUIDs remain command bindings. */
export function toOriginalTeammateOrder(raw) {
  const o = TeammateOrderSchema.parse(raw);
  return {
    id: o.id,
    publicReference: o.public_reference,
    status: o.status,
    game: o.game,
    service: o.service,
    title: o.title,
    games: o.units,
    unit: o.unit,
    gg: o.gg,
    rank: o.rank,
    region: o.region,
    ign: o.ign,
    note: o.note,
    voice: o.voice,
    customer: o.customer_name,
    customerImage: o.customer_image,
    flag: o.customer_country,
    payout: o.payout_usd_cents / 100,
    realCustomer: true,
    assignmentId: o.current_assignment_id,
    // Added by 20261026160000: only this teammate can take it for a moment.
    ...(o.picked_for_you === true ? { pickedForYou: true } : {}),
    // Added by 20261101120000: how the customer wants the session to feel.
    ...(o.mood ? { mood: o.mood } : {}),
    // Added by 20261106190000: the customer's role and the character they want coaching on.
    ...(o.role ? { role: o.role } : {}),
    ...(o.character ? { character: o.character } : {}),
    // Added by 20261203100000: the steps this teammate reported to the customer's room.
    ...(o.session ? { session: toSession(o.session) } : {}),
    // Added by 20261106190000: a team order (one seat of several), how full it is and who's in.
    ...(o.team
      ? {
          team: {
            seats: o.team.seats,
            filled: o.team.filled,
            status: o.team.status,
            members: o.team.members.map((m) => m.name),
          },
        }
      : {}),
  };
}

/** The session tracker steps as epoch ms, null until reported. */
export function toSession(session) {
  const at = (iso) => (iso ? Date.parse(iso) : null);
  return {
    launching: at(session.launching_at),
    invite: at(session.invite_sent_at),
    lobby: at(session.in_lobby_at),
  };
}

/** One line about a team order seat, for the queue card and the active order. */
export function teamLine(team, taken) {
  if (!team) return '';
  if (!taken)
    return (
      'Team of ' +
      team.seats +
      ' · ' +
      team.filled +
      ' of ' +
      team.seats +
      ' seats taken'
    );
  if (team.status === 'waiting') {
    const left = team.seats - team.filled;
    return (
      'Team of ' +
      team.seats +
      ' · waiting for ' +
      left +
      ' more teammate' +
      (left === 1 ? '' : 's') +
      '. You start together once every seat is taken.'
    );
  }
  return (
    'Team of ' +
    team.seats +
    (team.members.length ? ' · with ' + team.members.join(', ') : '')
  );
}
