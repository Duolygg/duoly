import {
  EVENT_MAX_USES,
  EVENT_PERCENT,
  isEventCode,
  liveEventForCode,
  normalizeEventCode,
  type LiveEvent,
} from '../../contracts/events';

type Rpc = (
  fn: string,
  args: Record<string, unknown>,
) => PromiseLike<{ data: unknown; error: unknown }>;

export type EventCodeStatus =
  | { ok: true; live: LiveEvent; code: string; percent: number }
  | { ok: false; reason: string };

/**
 * Whether `raw`, typed in the checkout code box, gets this customer the live event's discount
 * (src/contracts/events.ts). Null when it isn't an event code at all, so the caller treats it as
 * a creator code. Uses are counted in the database (event_code_uses): paid orders plus checkouts
 * still open, since the event started, so two tabs can't take a sixth use.
 */
export async function eventCodeStatus(
  rpc: Rpc,
  customer: string,
  raw: unknown,
  excluded = false,
  now: number = Date.now(),
): Promise<EventCodeStatus | null> {
  if (!isEventCode(raw)) return null;
  const code = normalizeEventCode(raw);
  if (excluded)
    return {
      ok: false,
      reason: 'Event codes are not available for this booking.',
    };
  const live = liveEventForCode(code, now);
  if (!live) return { ok: false, reason: `${code} isn’t running right now.` };
  const uses = await rpc('event_code_uses', {
    p_customer: customer,
    p_code: code,
    p_since: new Date(live.startsAt).toISOString(),
  });
  if (uses.error || typeof uses.data !== 'number')
    return { ok: false, reason: 'Could not check the code. Try again.' };
  if (uses.data >= EVENT_MAX_USES)
    return {
      ok: false,
      reason: `You’ve used ${code} on ${EVENT_MAX_USES} orders already. Thanks for playing!`,
    };
  return { ok: true, live, code, percent: EVENT_PERCENT };
}
