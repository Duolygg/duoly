/**
 * The first edition of the 2026 price survey, read on 10 November 2026.
 *
 * Kept so the report's "Changes in this edition" section can state the first
 * edition's headline figures by computing them, with the same helpers and the
 * exchange rate that edition used, instead of typing them in. These rows are
 * the published first-edition amounts exactly as they shipped. That edition
 * recorded no seller or product identifier per row, so a row here cannot be
 * matched to a seller in the current snapshot, and the report makes no claim
 * about any individual seller's price moving.
 *
 * Do not edit these amounts: they are a historical record. The current data
 * lives in price-report-2026.ts.
 */

export const PREVIOUS_CHECKED = '2026-11-10';
export const PREVIOUS_CHECKED_LABEL = '10 November 2026';

/** The ECB reference rate the first edition converted every euro figure at. */
export const PREVIOUS_FX = {
  usdPerEur: 1.1193,
  published: '2026-11-09',
  publishedLabel: '9 November 2026',
} as const;

/** Cards on the E-Pal page the first edition left out under the discount-badge rule. */
export const PREVIOUS_EPAL_EXCLUDED = 7;

export interface PreviousObservation {
  readonly platform: string;
  readonly game: string;
  readonly type: 'coaching' | 'teammate';
  readonly unit:
    'hour' | '2 hours' | '45 minutes' | '30 minutes' | 'session' | 'game';
  readonly currency: 'USD' | 'Buff';
  readonly amount: number;
}

const rows = (
  base: Omit<PreviousObservation, 'amount'>,
  amounts: readonly number[],
): PreviousObservation[] => amounts.map((amount) => ({ ...base, amount }));

export const PREVIOUS_OBSERVATIONS: readonly PreviousObservation[] = [
  ...rows(
    {
      platform: 'WeCoach',
      game: 'Valorant',
      type: 'coaching',
      unit: 'hour',
      currency: 'USD',
    },
    [36, 30, 20.99, 24.99, 44.44, 25, 40, 50, 20, 18, 25, 30, 25, 20, 15, 15],
  ),
  ...rows(
    {
      platform: 'WeCoach',
      game: 'League of Legends',
      type: 'coaching',
      unit: 'hour',
      currency: 'USD',
    },
    [
      75, 50, 35, 59.97, 35, 15, 55, 20, 14, 15, 19.99, 49.99, 50, 25, 24.99,
      35, 25, 20, 20, 55, 15, 20, 10, 20, 25, 50, 35, 50, 20, 19, 25, 30, 25,
      30, 60, 39.99, 19.99, 24.99, 45, 24.99, 35, 175, 14.99, 20, 30, 25, 20,
      25, 25, 35,
    ],
  ),
  ...rows(
    {
      platform: 'Metafy',
      game: 'Overwatch 2',
      type: 'coaching',
      unit: 'hour',
      currency: 'USD',
    },
    [25, 30, 30],
  ),
  {
    platform: 'Metafy',
    game: 'Overwatch 2',
    type: 'coaching',
    unit: '2 hours',
    currency: 'USD',
    amount: 60,
  },
  ...rows(
    {
      platform: 'Metafy',
      game: 'Overwatch 2',
      type: 'coaching',
      unit: 'session',
      currency: 'USD',
    },
    [9.99, 16.99, 25, 25, 30, 30, 35, 50, 50, 100],
  ),
  {
    platform: 'QueueUp',
    game: 'Any game',
    type: 'coaching',
    unit: '45 minutes',
    currency: 'USD',
    amount: 24,
  },
  {
    platform: 'Gamer Sensei',
    game: 'Any game',
    type: 'coaching',
    unit: '30 minutes',
    currency: 'USD',
    amount: 24.99,
  },
  ...rows(
    {
      platform: 'Gamer Sensei',
      game: 'Any game',
      type: 'coaching',
      unit: 'session',
      currency: 'USD',
    },
    [44.99, 59.99],
  ),
  ...rows(
    {
      platform: 'E-Pal',
      game: 'Valorant',
      type: 'teammate',
      unit: 'game',
      currency: 'Buff',
    },
    [6.66, 5, 4.44, 9, 2, 3, 3.67, 2, 3, 2.5, 8.99, 4],
  ),
  {
    platform: 'E-Pal',
    game: 'Valorant',
    type: 'teammate',
    unit: '30 minutes',
    currency: 'Buff',
    amount: 15,
  },
];
