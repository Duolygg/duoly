import type { APIRoute } from 'astro';
import { z } from 'zod';
import { accountContext } from '../auth/context';
import { mutation } from '../auth/handlers';
import { decodeOrderRpcResult } from './results';
import { OrderCommandSchema, SessionStepSchema } from '../../contracts/orders';

/**
 * POST /api/teammate/orders/:id/step { csrf, step } -> { order }
 *
 * The live session tracker (20261203100000_session_tracker.sql): the teammate playing an order
 * reports that they are launching the game, sent the invite or are in the lobby, and the
 * customer's order room shows it on its next poll. teammate_session_step() checks the same
 * teammate access as accepting and that this teammate holds the order's current assignment.
 */
const InputSchema = z.strictObject({ step: SessionStepSchema });

type Rpc = (
  fn: string,
  args?: Record<string, unknown>,
) => PromiseLike<{ data: unknown; error: unknown }>;

export const sessionStep: APIRoute = async (context) => {
  let account = accountContext(context.request, context.cookies);
  try {
    if (context.request.method !== 'POST') {
      const response = account.json({ error: 'Method not allowed.' }, 405);
      response.headers.set('Allow', 'POST');
      return response;
    }
    const prepared = await mutation(context);
    account = prepared.account;
    if (prepared.failure) return prepared.failure;
    const body = { ...prepared.body };
    delete body.csrf;
    const input = InputSchema.safeParse(body);
    const command = OrderCommandSchema.safeParse({
      order_id: context.params.id,
    });
    if (!input.success || !command.success || context.url.search)
      return account.json({ error: 'Invalid order request.' }, 400);
    const identity = await account.identity();
    if (!identity || !account.client)
      return account.json({ error: 'Authentication required.' }, 401);
    if (identity.viewer.role !== 'teammate')
      return account.json({ error: 'Order not found.' }, 404);
    const rpc = account.client.rpc.bind(account.client) as unknown as Rpc;
    const { data, error } = await rpc('teammate_session_step', {
      p_order_id: command.data.order_id,
      p_step: input.data.step,
    });
    const result = decodeOrderRpcResult('teammateOrder', data, error);
    return account.json(result.payload, result.status);
  } catch {
    return account.json({ error: 'Order service unavailable.' }, 503);
  }
};
