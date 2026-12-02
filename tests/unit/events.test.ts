import { describe, expect, it } from 'vitest';
import {
  EVENTS,
  blackFriday,
  easterSunday,
  eventCodeTerms,
  isEventCode,
  liveEvent,
  liveEventForCode,
  windowOf,
} from '../../src/contracts/events';
import { applyOrderDiscounts } from '../../src/server/pro/discounts';
import { eventCodeStatus } from '../../src/server/events/code';

const vienna = (ms: number) =>
  new Date(ms).toLocaleString('en-GB', { timeZone: 'Europe/Vienna' });
const at = (iso: string) => Date.parse(iso);

describe('seasonal events', () => {
  it('knows the moving dates', () => {
    expect(easterSunday(2026)).toEqual([4, 5]);
    expect(easterSunday(2027)).toEqual([3, 28]);
    expect(blackFriday(2026)).toEqual([11, 27]);
    expect(blackFriday(2027)).toEqual([11, 26]);
  });

  it('starts and ends at midnight in Vienna', () => {
    const xmas = windowOf(
      EVENTS.find((e) => e.id === 'christmas')!,
      2026,
    );
    expect(vienna(xmas.startsAt)).toBe('01/12/2026, 00:00:00');
    expect(vienna(xmas.endsAt)).toBe('27/12/2026, 00:00:00');
    const newYear = windowOf(
      EVENTS.find((e) => e.id === 'newyear')!,
      2026,
    );
    expect(vienna(newYear.endsAt)).toBe('07/01/2027, 00:00:00');
    // Easter 2026 crosses no clock change, Easter 2027 does not either; summer time is honoured
    const easter = windowOf(
      EVENTS.find((e) => e.id === 'easter')!,
      2026,
    );
    expect(vienna(easter.startsAt)).toBe('03/04/2026, 00:00:00');
  });

  it('has one live event at a time, and none between events', () => {
    expect(liveEvent(at('2026-12-02T03:00:00Z'))?.event.code).toBe('XMAS10');
    expect(liveEvent(at('2027-01-03T12:00:00Z'))?.event.code).toBe('NEWYEAR10');
    expect(liveEvent(at('2027-01-10T12:00:00Z'))).toBeNull();
    // 2030: Cyber Monday falls on 2 December, so Black Friday keeps those days
    expect(liveEvent(at('2030-12-01T12:00:00Z'))?.event.code).toBe(
      'BLACKFRIDAY10',
    );
    for (let day = 0; day < 366 * 2; day++) {
      const now = at('2026-01-01T11:00:00Z') + day * 86400000;
      const live = EVENTS.flatMap((e) =>
        [2025, 2026, 2027].map((y) => windowOf(e, y)),
      ).filter((w) => w.startsAt <= now && now < w.endsAt);
      expect(live.length).toBeLessThanOrEqual(1);
    }
  });

  it('matches codes in any case, only while their event is on', () => {
    expect(isEventCode(' xmas10 ')).toBe(true);
    expect(isEventCode('NOTACODE')).toBe(false);
    expect(
      liveEventForCode('xmas10', at('2026-12-02T03:00:00Z')),
    ).not.toBeNull();
    expect(liveEventForCode('LOVE10', at('2026-12-02T03:00:00Z'))).toBeNull();
  });

  it('never stacks with PRO or a creator discount; the larger one wins', () => {
    const built = { row: { amount_eur_cents: 2000 } };
    const event = { code: 'XMAS10', percent: 10 };
    const alone = applyOrderDiscounts(
      built,
      { pro: false, creator: false, event },
      10,
    );
    expect(alone.discountKind).toBe('event');
    expect(alone.row.amount_eur_cents).toBe(1800);
    expect(alone.row.event_code).toBe('XMAS10');
    expect(alone.row.event_discount_cents).toBe(200);
    expect(
      applyOrderDiscounts(built, { pro: true, creator: false, event }, 10)
        .discountKind,
    ).toBe('pro');
    expect(
      applyOrderDiscounts(built, { pro: false, creator: true, event }, 10)
        .discountKind,
    ).toBe('creator');
  });

  it('SANTA15: 15% once, only while Christmas is on', async () => {
    const dec = at('2026-12-10T12:00:00Z');
    expect(isEventCode('santa15')).toBe(true);
    expect(eventCodeTerms('SANTA15')).toEqual({ percent: 15, maxUses: 1 });
    expect(eventCodeTerms('XMAS10')).toEqual({ percent: 10, maxUses: 5 });
    expect(liveEventForCode('SANTA15', dec)?.event.id).toBe('christmas');
    expect(liveEventForCode('SANTA15', at('2027-01-03T12:00:00Z'))).toBeNull();
    const rpc = (count: number) => () =>
      Promise.resolve({ data: count, error: null });
    const fresh = await eventCodeStatus(rpc(0), 'u1', 'santa15', false, dec);
    expect(fresh).toMatchObject({ ok: true, code: 'SANTA15', percent: 15 });
    const used = await eventCodeStatus(rpc(1), 'u1', 'SANTA15', false, dec);
    expect(used).toMatchObject({ ok: false });
    const late = await eventCodeStatus(
      rpc(0),
      'u1',
      'SANTA15',
      false,
      at('2027-01-03T12:00:00Z'),
    );
    expect(late).toMatchObject({ ok: false });
    // 15% beats PRO's 10%, and still never stacks with it
    const santa = applyOrderDiscounts(
      { row: { amount_eur_cents: 2000 } },
      { pro: true, creator: false, event: { code: 'SANTA15', percent: 15 } },
      10,
    );
    expect(santa.discountKind).toBe('event');
    expect(santa.row.amount_eur_cents).toBe(1700);
    expect(santa.row.pro_discount_cents).toBeUndefined();
  });
});
