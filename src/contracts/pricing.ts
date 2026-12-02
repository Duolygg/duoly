/**
 * How many games or hours a customer can book, and what that saves (owner decision 2026-11-08).
 *
 * - The quantity picker offers 1 to 5, and only 5 gets a discount (20%), so 5 is the obvious pick.
 * - The Bundles tab is separate and unchanged: the game's main service in packs of 3, 5 or 10 at
 *   10%, 20% and 25% off (5 matches the picker's 20%). A bundle is always one teammate.
 * - Coaching never gets a quantity discount.
 */
export const QUANTITIES = [1, 2, 3, 4, 5] as const;
export const QUANTITY_DISCOUNT_PERCENT: Readonly<Record<number, number>> = {
  5: 20,
};
export const BUNDLE_UNITS = [3, 5, 10] as const;
export const BUNDLE_DISCOUNT_PERCENT: Readonly<Record<number, number>> = {
  3: 10,
  5: 20,
  10: 25,
};

/** The discount in percent for a booking of `units`, 0 when there is none. */
export function quantityDiscountPercent(
  units: number,
  options: { bundle?: boolean; training?: boolean } = {},
): number {
  if (options.training) return 0;
  return (
    (options.bundle ? BUNDLE_DISCOUNT_PERCENT : QUANTITY_DISCOUNT_PERCENT)[
      units
    ] ?? 0
  );
}

/**
 * Services booked as one whole event instead of a number of games the customer picks (owner
 * 2026-12-02). League Clash: a team is locked in for its whole bracket, win or lose, so it plays
 * every round of it on that Clash day: 3 games in the usual 8-team bracket (quarterfinal, then the
 * winners' or the consolation side), 4 in a 16-team bracket like Worlds Clash. The customer picks
 * the bracket; a second Clash day is a second booking. The catalog price stays per game (pricing
 * pages show it that way) and checkout charges the bracket's games of it.
 */
export interface EventOption {
  readonly units: number;
  readonly label: string;
  /** Short line under the label, e.g. "8 teams · 3 games". */
  readonly detail: string;
  /** What booking this option means, shown under the picker. */
  readonly note: string;
}
export interface FixedEvent {
  /** Heading where the quantity picker would be. */
  readonly label: string;
  /** The first option is preselected. */
  readonly options: readonly EventOption[];
}
export const FIXED_EVENTS: Readonly<
  Record<string, Readonly<Record<string, FixedEvent>>>
> = {
  lol: {
    clash: {
      label: 'Clash bracket',
      options: [
        {
          units: 3,
          label: 'Regular',
          detail: '8 teams · 3 games',
          note: 'Your team is locked in for the whole bracket: 3 games on one Clash day, win or lose.',
        },
        {
          units: 4,
          label: 'Worlds Clash',
          detail: '16 teams · 4 games',
          note: 'Bigger brackets like Worlds Clash run four rounds: 4 games on one Clash day, win or lose.',
        },
      ],
    },
  },
};

/** The event a service is booked as, or undefined when the customer picks the quantity. */
export function fixedEvent(
  gameId: string,
  serviceId: string,
): FixedEvent | undefined {
  return FIXED_EVENTS[gameId]?.[serviceId];
}

/** The game counts a fixed event can be booked at. */
export function eventUnits(event: FixedEvent): number[] {
  return event.options.map((option) => option.units);
}

/** Selection only: no client-supplied prices, currencies, FX or eligibility. */
export interface QuoteInput {
  readonly gameId: string;
  readonly serviceId: string;
  readonly units: number;
  readonly server: string;
  readonly rank?: string;
  readonly edition?: 'Java' | 'Bedrock';
  readonly ign?: string;
  /** Teammates on the order (team orders, src/contracts/seats.ts). Left out means one. */
  readonly seats?: number;
  /** A Bundles tab pack: the game's main service, 3, 5 or 10 units, one teammate. */
  readonly bundle?: boolean;
}

/** Supplied by server code, NEVER copied from a request body. */
export interface QuoteContext {
  readonly eurToUsd: number;
  readonly customerCurrency?: 'EUR' | 'USD';
  readonly firstCoachingSessionEligible?: boolean;
}

/** Read-only estimate, not a payment authorization or an order. All money is minor units. */
export interface QuotePreview {
  readonly kind: 'preview';
  readonly selection: Readonly<QuoteInput>;
  readonly unit: 'game' | 'hour';
  /** Teammates on the order; 1 for every single-teammate service. */
  readonly seats: number;
  /** One unit for the whole booking: per-seat price × seats, or the group price. */
  readonly unitPriceEurMinor: number;
  readonly subtotalEurMinor: number;
  readonly quantityDiscountPercent: number;
  readonly discountEurMinor: number;
  readonly firstSessionDiscountEurMinor: number;
  readonly amountEurMinor: number;
  readonly customer: Readonly<{ currency: 'EUR' | 'USD'; amountMinor: number }>;
  /** What each teammate earns (60% of one seat's share). */
  readonly teammate: Readonly<{ currency: 'USD'; amountMinor: number }>;
  readonly fx: Readonly<{ eurToUsd: number; customerUsdRate: number }>;
}
