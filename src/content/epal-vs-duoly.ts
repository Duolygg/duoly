import { calculateQuote } from '../server/pricing';
import { formatPrice, offerSelection } from '../server/seo/offers';
import {
  AUTO_CANCEL_MINUTES,
  BUNDLE_PERCENTS,
  BUNDLE_SIZES,
} from '../server/seo/fees';
import { FREE_REROLLS, REROLL_MINUTES } from '../server/seo/booking';
import {
  COACHABLE_GAMES,
  COACHING_PRICE,
  SOCIAL_MODES,
  SOCIAL_PRICE,
} from '../server/seo/teammate-facts';
import { SITE_GAMES } from '../site/games';
import { CHECKED, CHECKED_LABEL } from './epal-comparison';
import type { CompareRow, CompareSource } from './compare-marks';

/**
 * Every E-Pal fact on /compare/duoly-vs-e-pal, with the E-Pal page it was read
 * from.
 *
 * This is the one-on-one page; /compare/e-pal is the wider list of E-Pal
 * alternatives. Both quote the same reading of E-Pal's own pages, so the E-Pal
 * facts and their date come from src/content/epal-comparison.ts and cannot
 * drift apart: the homepage, the wallet and dispute help pages, the service
 * application page and the terms. Nothing comes from a third-party review or
 * a directory. Where those pages are silent, the row says Not stated.
 *
 * Duoly's own prices are quoted through the checkout engine, never typed, and
 * the policy facts come from the terms, the booking facts and the catalog.
 */
export const EPAL_VS_CHECKED = CHECKED;
export const EPAL_VS_CHECKED_LABEL = CHECKED_LABEL;
/** The day the comparison first went live, for the Article's datePublished. */
export const EPAL_VS_PUBLISHED = '2026-12-05';
export const EPAL_VS_PATH = '/compare/duoly-vs-e-pal';

const EUR = { eurToUsd: 1, customerCurrency: 'EUR' } as const;

/** The Duoly game the hero card prices and the main button books. */
export const epalVsSelection = {
  gameId: 'lol',
  serviceId: 'duo2',
  rank: 'Gold',
  units: 1,
  ...offerSelection('lol', 'duo2'),
};
const heroQuote = calculateQuote(epalVsSelection as never, EUR);
export const epalVsExample = {
  amountMinor: heroQuote.customer.amountMinor,
  price: formatPrice(heroQuote.customer.amountMinor, 'EUR'),
  title: 'League of Legends Duo Pro',
  unit: 'game',
  href: '/?game=lol&service=duo2&rank=Gold&region=EUW&qty=1#modes-h',
};

/**
 * The three kinds of session both platforms sell. E-Pal prices are set by
 * each ePal, so its column names the model and the range the homepage showed
 * rather than one price; Duoly's figures come out of the engine in euro.
 */
export const epalVsPairs: {
  session: string;
  duoly: string;
  duolyPrice: string;
  epal: string;
  epalPrice: string;
}[] = [
  {
    session: 'A teammate for ranked games',
    duoly: 'League of Legends Duo Pro, Gold rank',
    duolyPrice: `${epalVsExample.price} per game`,
    epal: 'Set by each ePal',
    epalPrice: 'Homepage listings at 2.00 to 3.00 Buff',
  },
  {
    session: 'Voice company without a game',
    duoly: `Social, ${SOCIAL_MODES} modes including Just Chat and Karaoke`,
    duolyPrice: `${SOCIAL_PRICE} per hour`,
    epal: 'Chat, karaoke and watching films together',
    epalPrice: 'Set by each ePal',
  },
  {
    session: 'Coaching',
    duoly: `One lesson price in all ${COACHABLE_GAMES} coached games`,
    duolyPrice: `${COACHING_PRICE} per game`,
    epal: 'Not stated on the pages we read',
    epalPrice: 'Not stated',
  },
];

/** Games Duoly sells, not counting the voice-only Social category. */
const DUOLY_GAMES = SITE_GAMES.filter((game) => game.id !== 'social').length;
const bundleLadder = BUNDLE_SIZES.map(
  (size, index) => `${size} games at ${BUNDLE_PERCENTS[index]}% off`,
).join(', ');

const home = 'https://www.epal.gg/';
const wallet = 'https://www.epal.gg/help/faq/21';
const disputes = 'https://www.epal.gg/help/faq/31';
const apply = 'https://www.epal.gg/help/faq/30';
const terms = 'https://policies.epal.gg/terms';

export const epalVsRows: CompareRow[] = [
  {
    label: 'Who sets the price',
    duoly: 'neutral',
    rival: 'neutral',
    duolyNote:
      'Duoly fixes one price per game, service and rank, and every price is on the public price list.',
    rivalNote:
      'Each ePal sets their own price in Buff, the E-Pal platform currency, worth 1 USD each.',
    rivalSource: apply,
  },
  {
    label: 'Fees added on top',
    duoly: 'no',
    rival: 'yes',
    duolyNote: 'The listed price is the amount charged, in one payment.',
    rivalNote:
      'Every Buff top-up adds a 10% service fee, plus a 3% to 4.5% web wallet fee or a 15% to 30% app channel fee.',
    rivalSource: wallet,
  },
  {
    label: 'Pay with a platform currency first',
    duoly: 'no',
    rival: 'neutral',
    duolyNote:
      'One payment per order through Stripe, in EUR or USD, with no wallet top-up.',
    rivalNote:
      'You buy Buff first and pay ePals with it. Buff you buy cannot be withdrawn.',
    rivalSource: wallet,
  },
  {
    label: 'Choose a named person',
    duoly: 'no',
    rival: 'yes',
    duolyNote:
      'The first verified teammate to accept takes the order from the queue.',
    rivalNote:
      'You browse ePal profiles and pick the person you want to play or talk with.',
    rivalSource: home,
  },
  {
    label: 'Ratings shown before you pay',
    duoly: 'no',
    rival: 'yes',
    duolyNote: 'No teammate ratings are shown before or during booking.',
    rivalNote: 'Listings show ratings and reviews for each ePal.',
    rivalSource: home,
  },
  {
    label: 'Size of the user base',
    duoly: 'no',
    rival: 'yes',
    duolyNote:
      'Duoly is new and has no public review volume yet, so there is nothing to quote here.',
    rivalNote:
      'The homepage says over 1,000,000 users have tried E-Pal services.',
    rivalSource: home,
  },
  {
    label: 'Free first order',
    duoly: 'no',
    rival: 'yes',
    duolyNote: 'Every Duoly order is paid.',
    rivalNote: 'Many listings offer the first order free.',
    rivalSource: home,
  },
  {
    label: 'Games and services',
    duoly: 'neutral',
    rival: 'neutral',
    duolyNote: `${DUOLY_GAMES} games, plus voice-only Social sessions in ${SOCIAL_MODES} modes.`,
    rivalNote:
      'The homepage counts 100+ games and lifestyle services, from ranked play to chat and karaoke.',
    rivalSource: home,
  },
  {
    label: 'Free re-rolls',
    duoly: 'yes',
    rival: 'unknown',
    duolyNote: `${FREE_REROLLS} free re-rolls in the first ${REROLL_MINUTES} minutes after a teammate accepts.`,
    rivalNote:
      'No re-roll is stated on the pages we read, since you choose the ePal yourself.',
    rivalSource: home,
  },
  {
    label: 'Multi-game bundles',
    duoly: 'yes',
    rival: 'unknown',
    duolyNote: `Bundles of ${bundleLadder}.`,
    rivalNote: 'No platform bundle is stated on the pages we read.',
    rivalSource: home,
  },
  {
    label: 'Cancel before it starts',
    duoly: 'yes',
    rival: 'unknown',
    duolyNote: `Free to cancel until a teammate accepts. An order nobody accepts within ${AUTO_CANCEL_MINUTES} minutes cancels and refunds itself.`,
    rivalNote: 'Not stated on the pages we read.',
    rivalSource: disputes,
  },
  {
    label: 'If a session goes wrong',
    duoly: 'yes',
    rival: 'yes',
    duolyNote:
      'Report the order and a person reviews it. Refunds go to your Duoly balance, or to your card on request.',
    rivalNote:
      'Open a dispute within 72 hours after the ePal accepts. Refunds can be full, partial or refused, and go to your E-Pal account. Free orders cannot be disputed.',
    rivalSource: disputes,
  },
  {
    label: 'How providers are checked',
    duoly: 'yes',
    rival: 'yes',
    duolyNote:
      'Applicants send a short video intro, pass a check of the account and its rank history, then play one tryout game before going online.',
    rivalNote:
      'Staff review every service application, usually within 2 to 3 business days.',
    rivalSource: apply,
  },
  {
    label: 'Minimum age',
    duoly: 'neutral',
    rival: 'neutral',
    duolyNote: 'The Duoly terms require every account holder to be 18 or over.',
    rivalNote:
      'The E-Pal terms require every user to be 18 or over and ban sexually explicit content and harassment.',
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

export const epalVsSources: CompareSource[] = [
  {
    title:
      'E-Pal homepage: games and services, user claims and sample listings',
    url: home,
    accessed: EPAL_VS_CHECKED,
  },
  {
    title:
      'E-Pal Help, Wallet: Buff rate, service and channel fees, withdrawals',
    url: wallet,
    accessed: EPAL_VS_CHECKED,
  },
  {
    title: 'E-Pal Help, Dispute Orders: 72 hours, timing, refund destination',
    url: disputes,
    accessed: EPAL_VS_CHECKED,
  },
  {
    title: 'E-Pal Help, Service Application: provider review',
    url: apply,
    accessed: EPAL_VS_CHECKED,
  },
  {
    title: 'E-Pal Terms of Service: minimum age, content and conduct rules',
    url: terms,
    accessed: EPAL_VS_CHECKED,
  },
];

/**
 * The visible FAQ, in order. The page's FAQPage JSON-LD maps this same array,
 * so the structured data equals what a reader sees.
 */
export const epalVsFaq: [string, string][] = [
  [
    'What is the difference between E-Pal and Duoly?',
    'E-Pal is a marketplace: you browse ePal profiles, pick a person and pay in Buff at the price that ePal sets. Duoly is a fixed-price service: you pick a game, a service and your rank, pay the listed price once, and the first verified teammate to accept joins you.',
  ],
  [
    'Is E-Pal or Duoly cheaper?',
    'It depends on the ePal. Listings on the E-Pal homepage ran from 2.00 to 3.00 Buff, and every Buff top-up adds a 10% service fee plus a payment channel fee. Duoly adds nothing to its listed price, and ranked prices follow your own rank. Compare the final totals in the same currency before paying.',
  ],
  [
    'Can I choose my teammate on E-Pal or Duoly?',
    `On E-Pal, yes: you pick a named ePal from their profile and reviews. On Duoly, no: the first verified teammate to accept takes the order, and you get ${FREE_REROLLS} free re-rolls in the first ${REROLL_MINUTES} minutes.`,
  ],
  [
    'Does E-Pal or Duoly have social sessions without a game?',
    `Both do. E-Pal lists services such as chat, karaoke and watching films together. Duoly Social puts a verified Gamer Girl on voice with you in ${SOCIAL_MODES} modes at one price per hour. Both are friendly company only, for adults.`,
  ],
  [
    'How do refunds work on each?',
    `On E-Pal you open a dispute within 72 hours after the ePal accepts, and refunds go to your E-Pal account. On Duoly you can cancel free until a teammate accepts, an order nobody accepts within ${AUTO_CANCEL_MINUTES} minutes refunds itself, and refunds go to your Duoly balance or back to your card on request.`,
  ],
  [
    'Which one should I use?',
    'Use E-Pal when you want to choose a specific person, read their reviews first and try a free first order. Use Duoly when you want one fixed price per game, service and rank, paid once with nothing added on top.',
  ],
];
