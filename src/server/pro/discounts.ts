import { PRO_DISCOUNT_PERCENT } from './config';

/** Smallest order price we ever charge (Stripe minimum plus our 0.99 EUR order floor). */
const MIN_ORDER_CENTS = 99;

/** Pure: percent of a cent amount, rounded, never taking the price below 0.99 EUR. */
export function percentOff(amountCents: number, percent: number): number {
  return Math.min(
    Math.round((amountCents * percent) / 100),
    Math.max(0, amountCents - MIN_ORDER_CENTS),
  );
}

export type OrderDiscountKind = 'none' | 'creator' | 'pro' | 'event';

/** A live seasonal event code the customer typed and may still use (src/server/events/code.ts). */
export interface EventDiscount {
  readonly code: string;
  readonly percent: number;
}

/**
 * Pure: the one discount an order gets (docs/product/pro.md, "Discount stacking").
 *
 * - Every discount is taken from the server price after bundle discounts, before the wallet
 *   split (the wallet then pays from the discounted amount).
 * - MONEY-RULES is silent on combining the PRO discount, the creator first-order discount and a
 *   seasonal event code (src/contracts/events.ts), so they never stack: only the largest
 *   applies, and a tie goes to PRO, then the creator, then the event.
 * - Duoly covers any of them: payout_usd_cents is left untouched (R3).
 */
export function applyOrderDiscounts<
  T extends { row: { amount_eur_cents: number } },
>(
  built: T,
  eligible: { pro: boolean; creator: boolean; event?: EventDiscount | null },
  creatorPercent: number,
) {
  const amount = built.row.amount_eur_cents;
  const pro = eligible.pro ? percentOff(amount, PRO_DISCOUNT_PERCENT) : 0;
  const creator = eligible.creator ? percentOff(amount, creatorPercent) : 0;
  const event = eligible.event ? percentOff(amount, eligible.event.percent) : 0;
  const best = Math.max(pro, creator, event);
  const kind: OrderDiscountKind =
    best === 0
      ? 'none'
      : pro === best
        ? 'pro'
        : creator === best
          ? 'creator'
          : 'event';
  const discount = best;
  return {
    ...built,
    row: {
      ...built.row,
      amount_eur_cents: amount - discount,
      first_order_discount_cents: kind === 'creator' ? creator : 0,
      // Only sent when used, so the insert never names a column an older schema lacks.
      ...(kind === 'pro' ? { pro_discount_cents: pro } : {}),
      ...(kind === 'event'
        ? { event_discount_cents: event, event_code: eligible.event!.code }
        : {}),
    } as T['row'] & {
      first_order_discount_cents: number;
      pro_discount_cents?: number;
      event_discount_cents?: number;
      event_code?: string;
    },
    discountCents: discount,
    discountKind: kind,
  };
}
