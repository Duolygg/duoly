/**
 * Seasonal events: the homepage banner and the promo code that goes with it (owner decisions
 * 2026-12-02): a slim bar across the top of the homepage with the event's name, code and a
 * countdown to its end.
 *
 * - Every event is 10% off, typed as a code in the checkout code box (the same box as creator
 *   codes), for the customer's next 5 orders during that event.
 * - One discount per order, the larger wins (src/server/pro/discounts.ts): a PRO member or a
 *   creator first-order discount is already 10%, so the event code changes nothing for them.
 * - Duoly pays for the discount: the teammate payout is untouched.
 * - Dates are Vienna calendar days (Duoly is run from Vienna): an event starts at 00:00 on its
 *   first day and ends at 00:00 after its last day, Europe/Vienna time, every year.
 *
 * At most one event is live at a time: when Cyber Monday reaches into December (as in 2030),
 * Black Friday keeps those days and Christmas starts after it (the first match in EVENTS wins).
 */

export const EVENT_PERCENT = 10;
export const EVENT_MAX_USES = 5;

/** A day of the year: [month 1–12, day]. */
type Day = readonly [number, number];

export type EventTheme =
  | 'newyear'
  | 'valentine'
  | 'easter'
  | 'halloween'
  | 'blackfriday'
  | 'christmas';

export interface SeasonalEvent {
  readonly id: EventTheme;
  readonly name: string;
  /** Typed at checkout; upper case letters and digits. */
  readonly code: string;
  /** The banner's line under the name. */
  readonly tagline: string;
  /** First and last Vienna day of the event in `year` (the last day is included). */
  readonly days: (year: number) => readonly [Day, Day];
}

/** Easter Sunday in the Gregorian calendar (anonymous Gregorian algorithm). */
export function easterSunday(year: number): Day {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return [month, day];
}

/** `day` moved by `by` days, as a calendar day. */
function shift([month, day]: Day, year: number, by: number): Day {
  const date = new Date(Date.UTC(year, month - 1, day + by));
  return [date.getUTCMonth() + 1, date.getUTCDate()];
}

/** Black Friday: the day after the fourth Thursday of November (US Thanksgiving). */
export function blackFriday(year: number): Day {
  const first = new Date(Date.UTC(year, 10, 1)).getUTCDay(); // 0 Sunday … 4 Thursday
  const firstThursday = 1 + ((4 - first + 7) % 7);
  return [11, firstThursday + 21 + 1];
}

export const EVENTS: readonly SeasonalEvent[] = [
  {
    id: 'newyear',
    name: 'New Year',
    code: 'NEWYEAR10',
    tagline: 'New season, new climb. Start the year with a duo.',
    days: () => [
      [12, 27],
      [1, 6],
    ],
  },
  {
    id: 'valentine',
    name: 'Valentine’s',
    code: 'LOVE10',
    tagline: 'Find your perfect duo, in game and on voice.',
    days: () => [
      [2, 7],
      [2, 14],
    ],
  },
  {
    id: 'easter',
    name: 'Easter',
    code: 'EASTER10',
    tagline: 'Hunt wins, not eggs. A long weekend of games.',
    // Good Friday to Easter Monday
    days: (year) => {
      const sunday = easterSunday(year);
      return [shift(sunday, year, -2), shift(sunday, year, 1)];
    },
  },
  {
    id: 'halloween',
    name: 'Halloween',
    code: 'SPOOKY10',
    tagline: 'Scary good teammates. No tricks, just treats.',
    days: () => [
      [10, 25],
      [10, 31],
    ],
  },
  {
    id: 'blackfriday',
    name: 'Black Friday',
    code: 'BLACKFRIDAY10',
    tagline: 'The biggest weekend of the year, through Cyber Monday.',
    // Black Friday to Cyber Monday
    days: (year) => {
      const friday = blackFriday(year);
      return [friday, shift(friday, year, 3)];
    },
  },
  {
    id: 'christmas',
    name: 'Christmas',
    code: 'XMAS10',
    tagline: 'Gift yourself a climb. Duos all through the holidays.',
    days: () => [
      [12, 1],
      [12, 26],
    ],
  },
];

const VIENNA = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Europe/Vienna',
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

/** How far Vienna's clock is ahead of UTC at `utcMs`, in ms. */
function viennaOffset(utcMs: number): number {
  const parts = Object.fromEntries(
    VIENNA.formatToParts(new Date(utcMs)).map((p) => [p.type, p.value]),
  );
  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second),
  );
  return asUtc - utcMs;
}

/** 00:00 Vienna time on a calendar day, as epoch ms. */
export function viennaMidnight(year: number, [month, day]: Day): number {
  const utc = Date.UTC(year, month - 1, day);
  // Vienna changes its clocks at 02:00 or 03:00, so its offset at UTC midnight (01:00 or 02:00
  // local, the same calendar day) is the offset at local midnight too.
  return utc - viennaOffset(utc);
}

export interface LiveEvent {
  readonly event: SeasonalEvent;
  /** Epoch ms, inclusive. */
  readonly startsAt: number;
  /** Epoch ms, exclusive: the countdown runs to this. */
  readonly endsAt: number;
}

/** The event's window that starts in `year` (a window may end in the next year). */
export function windowOf(event: SeasonalEvent, year: number): LiveEvent {
  const [first, last] = event.days(year);
  const endYear =
    last[0] < first[0] || (last[0] === first[0] && last[1] < first[1])
      ? year + 1
      : year;
  return {
    event,
    startsAt: viennaMidnight(year, first),
    endsAt: viennaMidnight(endYear, shift(last, endYear, 1)),
  };
}

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

/**
 * The last Vienna day of event `id` in the window that starts in `year` (that day is still
 * included), so copy like "until Dec 26" follows EVENTS instead of repeating the date.
 */
export function eventLastDay(
  id: EventTheme,
  year: number = new Date().getUTCFullYear(),
): Day {
  const event = EVENTS.find((e) => e.id === id);
  if (!event) throw new Error('Unknown event: ' + id);
  return event.days(year)[1];
}

/**
 * The last day of event `id` as short English copy, e.g. "Dec 26" for Christmas. No Intl, so the
 * server and the browser always print the same text.
 */
export function eventEndLabel(
  id: EventTheme,
  year: number = new Date().getUTCFullYear(),
): string {
  const [month, day] = eventLastDay(id, year);
  return MONTHS[month - 1] + ' ' + day;
}

/** The event live at `now`, or null. */
export function liveEvent(now: number = Date.now()): LiveEvent | null {
  const year = new Date(now).getUTCFullYear();
  for (const event of EVENTS)
    for (const y of [year - 1, year]) {
      const live = windowOf(event, y);
      if (live.startsAt <= now && now < live.endsAt) return live;
    }
  return null;
}

/**
 * Secret codes that ride on an event (owner decisions 2026-12-02): SANTA15 is given to whoever
 * catches Santa's sleigh in the homepage hero (src/components/home/SantaFlyby.jsx), which flies
 * on about one visit in eight. 15% off, once per customer, only while Christmas is live (so it
 * ends with the event on Dec 26). It is one shared code; the once-per-customer limit is what
 * keeps it fair when it gets passed around. Same rules otherwise: one discount per order, the
 * larger wins, and Duoly pays for it.
 */
export interface SecretCode {
  readonly code: string;
  readonly event: EventTheme;
  readonly percent: number;
  readonly maxUses: number;
}

export const SECRET_CODES: readonly SecretCode[] = [
  { code: 'SANTA15', event: 'christmas', percent: 15, maxUses: 1 },
];

/** Upper case, no spaces: how codes are compared. */
export function normalizeEventCode(raw: unknown): string {
  return typeof raw === 'string' ? raw.replace(/\s+/g, '').toUpperCase() : '';
}

/**
 * True when `raw` is any event's code or secret code, live or not (so checkout can say it has
 * ended).
 */
export function isEventCode(raw: unknown): boolean {
  const code = normalizeEventCode(raw);
  return (
    EVENTS.some((event) => event.code === code) ||
    SECRET_CODES.some((secret) => secret.code === code)
  );
}

/** What a code is worth: the event's 10% for 5 orders, or a secret code's own terms. */
export function eventCodeTerms(raw: unknown): {
  percent: number;
  maxUses: number;
} {
  const secret = SECRET_CODES.find((s) => s.code === normalizeEventCode(raw));
  return secret
    ? { percent: secret.percent, maxUses: secret.maxUses }
    : { percent: EVENT_PERCENT, maxUses: EVENT_MAX_USES };
}

/**
 * The live event `raw` is the code (or a secret code) of, or null when it is no code or its event
 * isn't on now.
 */
export function liveEventForCode(
  raw: unknown,
  now: number = Date.now(),
): LiveEvent | null {
  const live = liveEvent(now);
  if (!live) return null;
  const code = normalizeEventCode(raw);
  if (live.event.code === code) return live;
  return SECRET_CODES.some((s) => s.code === code && s.event === live.event.id)
    ? live
    : null;
}
