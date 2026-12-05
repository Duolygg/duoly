import { calculateQuote } from '../server/pricing';
import { formatPrice, offerSelection } from '../server/seo/offers';
import {
  AUTO_CANCEL_MINUTES,
  BUNDLE_PERCENTS,
  BUNDLE_SIZES,
} from '../server/seo/fees';
import { FREE_REROLLS, REROLL_MINUTES } from '../server/seo/booking';
import { COACHABLE_GAMES } from '../server/seo/teammate-facts';
import { SITE_GAMES } from '../site/games';
import type { CompareRow, CompareSource } from './compare-marks';

/**
 * Every Tapin fact on /compare/tapin, with the Tapin page it was read from.
 *
 * Read on 2026-12-02 from tapin.gg only: the homepage, the League of Legends
 * answers page, the How it works FAQ, the membership and credits page, the
 * teammate application and the terms of use. Nothing comes from a third-party
 * review, a directory or a competitor's own comparison. Where those pages are
 * silent, the row says Not stated.
 *
 * Duoly's own prices are quoted through the checkout engine, never typed, and
 * the policy facts come from the terms, the booking facts and the catalog.
 */
export const TAPIN_CHECKED = '2026-12-02';
export const TAPIN_CHECKED_LABEL = '2 December 2026';
/** The day the comparison first went live, for the Article's datePublished. */
export const TAPIN_PUBLISHED = '2026-12-02';

const EUR = { eurToUsd: 1, customerCurrency: 'EUR' } as const;
const priceOf = (serviceId: string, rank?: string) =>
  formatPrice(
    calculateQuote(
      {
        gameId: 'lol',
        serviceId,
        units: 1,
        ...offerSelection('lol', serviceId),
        ...(rank ? { rank } : {}),
      } as never,
      EUR,
    ).customer.amountMinor,
    'EUR',
  );

/** The Duoly game the hero card prices and the main button books. */
export const tapinSelection = {
  gameId: 'lol',
  serviceId: 'duo2',
  rank: 'Gold',
  units: 1,
  ...offerSelection('lol', 'duo2'),
};
const heroQuote = calculateQuote(tapinSelection as never, EUR);
export const tapinExample = {
  amountMinor: heroQuote.customer.amountMinor,
  price: formatPrice(heroQuote.customer.amountMinor, 'EUR'),
  title: 'League of Legends Duo Pro',
  unit: 'game',
  href: '/?game=lol&service=duo2&rank=Gold&region=EUW&qty=1#modes-h',
};

/**
 * Like-for-like League of Legends pairs: the same kind of session, the same
 * teammate floor where both sides name one. Tapin's figures are its listed USD
 * prices before any checkout fee; Duoly's come out of the engine in euro.
 */
export const tapinPairs: {
  session: string;
  duoly: string;
  duolyPrice: string;
  tapin: string;
  tapinPrice: string;
}[] = [
  {
    session: 'Ranked duo, Master+ teammate',
    duoly: 'Duo Pro, Gold rank',
    duolyPrice: `${priceOf('duo2', 'Gold')} per game`,
    tapin: 'Duo',
    tapinPrice: 'USD 4.99 per game',
  },
  {
    session: 'Ranked duo, Diamond 4+ teammate',
    duoly: 'Duo Plus, Gold rank',
    duolyPrice: `${priceOf('duo1', 'Gold')} per game`,
    tapin: 'DuoX',
    tapinPrice: 'USD 4.99 per game',
  },
  {
    session: 'Gamer Girl duo for casual games',
    duoly: 'Gamer Girl Duo',
    duolyPrice: `${priceOf('gg1')} per game`,
    tapin: 'Gamer Girl',
    tapinPrice: 'USD 6.49 per game',
  },
  {
    session: 'ARAM',
    duoly: 'ARAM Night',
    duolyPrice: `${priceOf('aram')} per game`,
    tapin: 'ARAM',
    tapinPrice: 'USD 4.99 per game',
  },
  {
    session: 'Coaching',
    duoly: 'VOD Review, Grandmaster+ coach',
    duolyPrice: `${priceOf('vod')} per game`,
    tapin: 'Coach',
    tapinPrice: 'USD 12.99 per 45 minutes',
  },
];

/** Games Duoly sells, not counting the voice-only Social category. */
const DUOLY_GAMES = SITE_GAMES.filter((game) => game.id !== 'social').length;
const bundleLadder = BUNDLE_SIZES.map(
  (size, index) => `${size} games at ${BUNDLE_PERCENTS[index]}% off`,
).join(', ');

const home = 'https://tapin.gg/';
const lolAnswers = 'https://tapin.gg/answers/hire-a-lol-duo';
const faqPage = 'https://tapin.gg/faq';
const pricing = 'https://tapin.gg/pricing';
const apply = 'https://tapin.gg/applications/teammate';
const terms = 'https://tapin.gg/legal/terms';

export const tapinRows: CompareRow[] = [
  {
    label: 'Who sets the price',
    duoly: 'neutral',
    rival: 'neutral',
    duolyNote:
      'Duoly fixes one price per game, service and rank, and every price is on the public price list.',
    rivalNote:
      'Tapin lists one USD price per game mode, and says the price of a mode varies with which teammates are free.',
    rivalSource: lolAnswers,
  },
  {
    label: 'Ranked price depends on your rank',
    duoly: 'yes',
    rival: 'no',
    duolyNote:
      'Ranked duo prices rise with the rank you play at, so a lower rank pays less for the same teammate tier.',
    rivalNote:
      'A League of Legends Duo game carries one listed price, with no rank in the price table.',
    rivalSource: lolAnswers,
  },
  {
    label: 'Fees added at checkout',
    duoly: 'no',
    rival: 'yes',
    duolyNote: 'The listed price is the amount charged, in one payment.',
    rivalNote:
      'Prices are listed before any checkout fee, and the order page shows the total before you pay. Members get no booking fees.',
    rivalSource: lolAnswers,
  },
  {
    label: 'Choose a named teammate',
    duoly: 'no',
    rival: 'no',
    duolyNote:
      'The first verified teammate to accept takes the order from the queue.',
    rivalNote:
      'You pick a game and a mode, and the mode decides which type of teammate Tapin matches you with.',
    rivalSource: faqPage,
  },
  {
    label: 'Free re-rolls',
    duoly: 'yes',
    rival: 'yes',
    duolyNote: `${FREE_REROLLS} free re-rolls in the first ${REROLL_MINUTES} minutes after a teammate accepts.`,
    rivalNote:
      'At least two complimentary re-rolls on every order, each one sending the order back into the queue.',
    rivalSource: faqPage,
  },
  {
    label: 'Ratings shown for each teammate',
    duoly: 'no',
    rival: 'yes',
    duolyNote: 'No teammate ratings are shown before or during booking.',
    rivalNote:
      'Every teammate shows a rating and a review count on the order page.',
    rivalSource: lolAnswers,
  },
  {
    label: 'Public review volume behind the brand',
    duoly: 'no',
    rival: 'yes',
    duolyNote:
      'Duoly is new and has no public review volume yet, so there is nothing to quote here.',
    rivalNote:
      'The homepage carries a Trustpilot widget reading 4.6 out of 5 from 2,110 reviews.',
    rivalSource: home,
  },
  {
    label: 'Prepaid credits with a bonus',
    duoly: 'no',
    rival: 'yes',
    duolyNote:
      'One payment per order, with no credit packs and no wallet top-up.',
    rivalNote:
      'Credit packs from USD 50 add a 2% to 6% bonus, and monthly memberships add 5% off every order.',
    rivalSource: pricing,
  },
  {
    label: 'Multi-game bundles',
    duoly: 'yes',
    rival: 'yes',
    duolyNote: `Bundles of ${bundleLadder}.`,
    rivalNote:
      'League of Legends bundles of 3, 5 and 10 games with a Master+ teammate.',
    rivalSource: lolAnswers,
  },
  {
    label: 'Cancellation and refunds',
    duoly: 'yes',
    rival: 'yes',
    duolyNote: `Free to cancel until a teammate accepts. An order nobody accepts within ${AUTO_CANCEL_MINUTES} minutes cancels and refunds itself.`,
    rivalNote:
      'Free cancellation if matching takes longer than 4 minutes, and a free redo or a partial refund through 24/7 support.',
    rivalSource: lolAnswers,
  },
  {
    label: 'How teammates are checked',
    duoly: 'yes',
    rival: 'yes',
    duolyNote:
      'Applicants send a short video intro, pass a check of the account and its rank history, then play one tryout game before going online.',
    rivalNote:
      'Applicants are ID-verified, send three short videos, and join only if three anonymous teammates all approve.',
    rivalSource: apply,
  },
  {
    label: 'Coaching',
    duoly: 'yes',
    rival: 'yes',
    duolyNote: `Coaching in ${COACHABLE_GAMES} games, with one lesson price in every one of them.`,
    rivalNote:
      'A 45-minute Coach session, and a Coach Duo that adds a practice game.',
    rivalSource: lolAnswers,
  },
  {
    label: 'Games',
    duoly: 'neutral',
    rival: 'neutral',
    duolyNote: `${DUOLY_GAMES} games, plus voice-only Social sessions without a game.`,
    rivalNote:
      'The homepage lists 11 games, among them Fortnite, Deadlock, GTA VI and Clash Royale, plus a Hangout mode.',
    rivalSource: home,
  },
  {
    label: 'Minimum age',
    duoly: 'neutral',
    rival: 'neutral',
    duolyNote: 'The Duoly terms require every account holder to be 18 or over.',
    rivalNote:
      'The terms accept users of 18 and over, or 13 to 17 when a parent or guardian agrees to be bound by them.',
    rivalSource: terms,
  },
  {
    label: 'Bookable by an AI assistant',
    duoly: 'yes',
    rival: 'unknown',
    duolyNote:
      'A public MCP server lets an assistant read prices and build a booking link. Payment still happens on duoly.gg.',
    rivalNote: 'No assistant connector is stated on the pages we read.',
    rivalSource: home,
  },
];

export const tapinSources: CompareSource[] = [
  {
    title:
      'Tapin homepage: games, live counts, modes and the Trustpilot widget',
    url: home,
    accessed: TAPIN_CHECKED,
  },
  {
    title:
      'Tapin, Hire a LoL Duo: prices, fees note, re-rolls, refunds and payment',
    url: lolAnswers,
    accessed: TAPIN_CHECKED,
  },
  {
    title: 'Tapin, How it works: matching, re-rolls and cancellation',
    url: faqPage,
    accessed: TAPIN_CHECKED,
  },
  {
    title: 'Tapin memberships and credits: bonuses, member perks',
    url: pricing,
    accessed: TAPIN_CHECKED,
  },
  {
    title: 'Tapin teammate application: ID check and peer review',
    url: apply,
    accessed: TAPIN_CHECKED,
  },
  {
    title: 'Tapin terms of use: operator, eligibility and payments',
    url: terms,
    accessed: TAPIN_CHECKED,
  },
];

/**
 * The visible FAQ, in order. The page's FAQPage JSON-LD maps this same array,
 * so the structured data equals what a reader sees.
 */
export const tapinFaq: [string, string][] = [
  [
    'What is Tapin?',
    'Tapin is an on-demand teammate service at tapin.gg. You pick a game and a mode, Tapin matches you with a teammate who plays from their own account, and the price is listed per mode. Its terms name TapIn Platforms, Inc. as the operator and state that the company is headquartered in the United States.',
  ],
  [
    'Is Tapin legit?',
    'Yes. Tapin is an active service with published terms, 24/7 support and a review profile on Trustpilot, which its homepage widget shows at 4.6 out of 5 from 2,110 reviews. Tapin states that it never asks for your login.',
  ],
  [
    'How much does Tapin cost?',
    'A League of Legends Duo game is listed at USD 4.99 and a 45-minute Coach session at USD 12.99, before any checkout fee. Tapin also sells credit packs with a bonus and monthly memberships that take 5% off every order.',
  ],
  [
    'Is Tapin or Duoly cheaper?',
    'For ranked League of Legends duos, Tapin is cheaper on listed price, and its Duo mode costs the same at every rank. Duoly lists its ARAM and Gamer Girl games below the Tapin figures. Tapin lists prices in US dollars and Duoly in euro or dollars, so compare the final totals before paying.',
  ],
  [
    'Can I choose my teammate on Tapin or Duoly?',
    `Neither lets you pick a named person. Both match you by mode and let you re-roll: Tapin gives at least two free re-rolls per order, and Duoly gives ${FREE_REROLLS} in the first ${REROLL_MINUTES} minutes after a teammate accepts.`,
  ],
  [
    'What is the best Tapin alternative?',
    'If you like the Tapin model and want the listed price to be the final price, Duoly is the closest match, with the same mode-based matching and free re-rolls. If you want to pick a specific person from a profile, a marketplace such as E-Pal fits better.',
  ],
];
