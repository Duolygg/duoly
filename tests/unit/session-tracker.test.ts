import { readFileSync } from 'node:fs';
import type { APIContext } from 'astro';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { accountContext } from '../../src/server/auth/context';
import { sessionStep } from '../../src/server/orders/session-step';
import {
  CustomerOrderSchema,
  SESSION_STEPS,
  TeammateOrderSchema,
} from '../../src/contracts/orders';
import { toOriginalTeammateOrder } from '../../src/components/teammate/teammate-data.js';
import {
  sessionStage,
  toRoomOrder,
} from '../../src/components/account/queue-room-data.js';

vi.mock('../../src/server/auth/context', () => ({ accountContext: vi.fn() }));

const id = '11111111-1111-4111-8111-111111111111';
const session = {
  launching_at: '2026-12-03T10:03:00.000Z',
  invite_sent_at: '2026-12-03T10:04:00.000Z',
  in_lobby_at: null,
};
const teammateOrder = {
  id,
  public_reference: 'DL-48301',
  status: 'in_progress',
  game: 'val',
  service: 'duo',
  title: 'Duo',
  units: 1,
  unit: 'game',
  gg: false,
  rank: '',
  region: 'EU West',
  ign: 'Pay#EUW',
  note: '',
  voice: false,
  customer_name: 'Player',
  customer_image: '',
  customer_country: '',
  payout_usd_cents: 399,
  current_assignment_id: '22222222-2222-4222-8222-222222222222',
};
const customerOrder = {
  id,
  public_reference: 'DL-1002',
  status: 'in_progress',
  game: 'val',
  service: 'duo',
  title: 'Duo Pro',
  units: 1,
  unit: 'game',
  gg: false,
  rank: '',
  region: 'EU West',
  ign: 'Pay#EUW',
  note: '',
  voice: true,
  amount_eur_cents: 849,
  created_at: '2026-12-03T10:00:00.000Z',
  queued_at: '2026-12-03T10:01:00.000Z',
  accepted_at: '2026-12-03T10:02:00.000Z',
  completed_at: null,
  cancelled_at: null,
  cancel_reason: null,
  rerolls: 0,
  current_assignment_id: '22222222-2222-4222-8222-222222222222',
  teammate: { name: 'Mika Star', image: '', country: 'de' },
  review: null,
};

describe('session tracker: contracts', () => {
  it('reads both DTOs before and after the migration', () => {
    for (const [schema, order] of [
      [CustomerOrderSchema, customerOrder],
      [TeammateOrderSchema, teammateOrder],
    ] as const) {
      expect(schema.safeParse(order).success).toBe(true);
      expect(schema.safeParse({ ...order, session: null }).success).toBe(true);
      expect(schema.safeParse({ ...order, session }).success).toBe(true);
      expect(
        schema.safeParse({ ...order, session: { ...session, extra: 1 } })
          .success,
      ).toBe(false);
    }
  });
});

describe('session tracker: desk and room adapters', () => {
  it('gives the desk each step as a time, and nothing before the migration', () => {
    expect(
      toOriginalTeammateOrder({ ...teammateOrder, session }),
    ).toMatchObject({
      session: {
        launching: Date.parse(session.launching_at),
        invite: Date.parse(session.invite_sent_at),
        lobby: null,
      },
    });
    expect(toOriginalTeammateOrder(teammateOrder)).not.toHaveProperty(
      'session',
    );
  });

  it('shows the room the last step the teammate reported', () => {
    expect(toRoomOrder(customerOrder).session).toBeNull();
    expect(sessionStage(toRoomOrder(customerOrder))).toBe('accepted');
    const steps = [
      [{ ...session, invite_sent_at: null }, 'launching'],
      [session, 'invite'],
      [{ ...session, in_lobby_at: '2026-12-03T10:05:00.000Z' }, 'lobby'],
    ] as const;
    for (const [s, stage] of steps)
      expect(sessionStage(toRoomOrder({ ...customerOrder, session: s }))).toBe(
        stage,
      );
  });

  it('tracks only a single order that is being played', () => {
    expect(sessionStage(null)).toBeNull();
    expect(
      sessionStage(toRoomOrder({ ...customerOrder, status: 'completed' })),
    ).toBeNull();
    expect(
      sessionStage({ ...toRoomOrder(customerOrder), team: { seats: 2 } }),
    ).toBeNull();
  });
});

const rpc = vi.fn();
const identity = vi.fn();
const token = 'a'.repeat(64);
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
function context(method = 'POST', body?: unknown, query = '') {
  const request = new Request(
    'http://localhost/api/teammate/orders/' + id + '/step' + query,
    {
      method,
      headers: {
        origin: 'http://localhost',
        'content-type': 'application/json',
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    },
  );
  return {
    request,
    url: new URL(request.url),
    params: { id },
    cookies: { get: () => ({ value: token }) },
  } as unknown as APIContext;
}
const run = async (ctx: APIContext) => (await sessionStep(ctx)) as Response;

describe('session tracker: POST /api/teammate/orders/:id/step', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    identity.mockResolvedValue({ viewer: { role: 'teammate' } });
    rpc.mockResolvedValue({
      data: { order: { ...teammateOrder, session } },
      error: null,
    });
    vi.mocked(accountContext).mockReturnValue({
      client: { rpc },
      identity,
      json,
      config: { origin: 'http://localhost' },
      names: { csrf: 'csrf' },
    } as unknown as ReturnType<typeof accountContext>);
  });

  it('reports each step through the scoped RPC', async () => {
    for (const step of SESSION_STEPS) {
      rpc.mockClear();
      const res = await run(context('POST', { csrf: token, step }));
      expect(res.status).toBe(200);
      expect(rpc).toHaveBeenCalledExactlyOnceWith('teammate_session_step', {
        p_order_id: id,
        p_step: step,
      });
    }
  });

  it.each([
    [{ csrf: token }],
    [{ csrf: token, step: 'playing' }],
    [{ csrf: token, step: 'in_lobby', extra: true }],
  ])('refuses %j without calling the database', async (body) => {
    expect((await run(context('POST', body))).status).toBe(400);
    expect(rpc).not.toHaveBeenCalled();
  });

  it('refuses a query string, GET, a missing CSRF token and other roles', async () => {
    expect(
      (await run(context('POST', { csrf: token, step: 'launching' }, '?x=1')))
        .status,
    ).toBe(400);
    expect((await run(context('GET'))).status).toBe(405);
    expect(
      (await run(context('POST', { step: 'launching' }))).status,
    ).toBeGreaterThanOrEqual(400);
    identity.mockResolvedValue({ viewer: { role: 'customer' } });
    expect(
      (await run(context('POST', { csrf: token, step: 'launching' }))).status,
    ).toBe(404);
    expect(rpc).not.toHaveBeenCalled();
  });

  it('passes the database refusal on with the safe message', async () => {
    rpc.mockResolvedValue({
      data: { error: { code: 409, message: 'Order action unavailable.' } },
      error: null,
    });
    const res = await run(context('POST', { csrf: token, step: 'launching' }));
    expect(res.status).toBe(409);
    expect(await res.json()).toEqual({ error: 'Order action unavailable.' });
  });
});

describe('session tracker migration (static; real SQL suites are separate)', () => {
  const migration = readFileSync(
    'supabase/migrations/20261203100000_session_tracker.sql',
    'utf8',
  );
  const teams = readFileSync(
    'supabase/migrations/20261106190000_team_orders.sql',
    'utf8',
  );
  const fn = (sql: string, name: string) =>
    sql.match(
      new RegExp(
        `create or replace function public\\.${name}\\([\\s\\S]*?\\n\\$function\\$;`,
      ),
    )![0];

  it('changes both DTOs only by adding the session', () => {
    expect(fn(migration, 'order_customer_dto')).toBe(
      fn(teams, 'order_customer_dto').replace(
        "'role',p_order.role,'character',p_order.character_name);",
        "'role',p_order.role,'character',p_order.character_name,\n    'session',public.order_session_dto(p_order.current_assignment_id));",
      ),
    );
    expect(fn(migration, 'order_teammate_dto')).toBe(
      fn(teams, 'order_teammate_dto').replace(
        "'role', p_order.role, 'character', p_order.character_name);",
        "'role', p_order.role, 'character', p_order.character_name,\n    'session', public.order_session_dto(p_order.current_assignment_id));",
      ),
    );
  });

  it('lets only signed-in users call the step, and nobody call the helper', () => {
    expect(migration).toContain(
      'revoke all on function public.order_session_dto(uuid) from public, anon, authenticated, service_role;',
    );
    expect(migration).toContain(
      'grant execute on function public.teammate_session_step(uuid, text) to authenticated;',
    );
    expect(migration.match(/\bgrant\b/gi)).toHaveLength(1);
    expect(fn(migration, 'teammate_session_step')).toContain(
      'security definer',
    );
    expect(fn(migration, 'teammate_session_step')).toContain(
      'o.assigned_teammate_id = v_actor',
    );
  });

  it('accepts exactly the contract steps and runs in one transaction', () => {
    expect(migration).toContain(
      'p_step not in (' + SESSION_STEPS.map((s) => `'${s}'`).join(', ') + ')',
    );
    expect(migration.trim().startsWith('--')).toBe(true);
    expect(migration).toContain('\nbegin;\n');
    expect(migration.trim().endsWith('commit;')).toBe(true);
  });
});
