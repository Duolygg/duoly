import { calculateQuote } from '../server/pricing';
import { QUANTITY_DISCOUNT_PERCENT } from '../contracts/pricing';
import { SITE_GAMES } from '../site/games';
import { FREE_REROLLS, REROLL_MINUTES } from '../server/seo/booking';

/**
 * /compare/e-pal: E-Pal alternatives and E-Pal vs Duoly.
 *
 * Every rival fact was read on the rival's own public page on CHECKED and
 * links that page through `src` (an index into `sources`). "Not stated
 * publicly" means the pages listed do not say, and is never a No. Rivals are
 * named only, with no logo or screenshot (EU comparative advertising: objective,
 * verifiable, no denigration, credit where a rival is stronger).
 *
 * Duoly's own figures come from the calculator checkout charges with, never
 * from typed text, and the page prints each of them once, in the table.
 */

/** The day every fact on the page was read from its source. */
export const CHECKED = '2026-12-01';
export const CHECKED_LABEL = '1 December 2026';
/** The day the comparison first went live, for the Article's datePublished. */
export const PUBLISHED = '2026-11-08';

export const comparisonSelection = {
  gameId: 'lol',
  serviceId: 'duo2',
  rank: 'Gold',
  server: 'EUW',
  units: 1,
};
const quote = calculateQuote(comparisonSelection, {
  eurToUsd: 1,
  customerCurrency: 'EUR',
});
const eur = (minor: number) =>
  new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(
    minor / 100,
  );
export const comparisonExample = {
  amountMinor: quote.customer.amountMinor,
  price: eur(quote.customer.amountMinor),
  href: '/?game=lol&service=duo2&rank=Gold&region=EUW&qty=1#modes-h',
};

/** Games Duoly sells, not counting the voice-only Social category. */
export const DUOLY_GAMES = SITE_GAMES.filter(
  (game) => game.id !== 'social',
).length;
/** The one discounted step of the quantity picker (src/contracts/pricing.ts). */
export const FIVE_UNIT_DISCOUNT = QUANTITY_DISCOUNT_PERCENT[5]!;

export type Platform = 'duoly' | 'epal' | 'tapin' | 'buddie' | 'metafy';
export const PLATFORMS: { id: Platform; name: string }[] = [
  { id: 'duoly', name: 'Duoly' },
  { id: 'epal', name: 'E-Pal' },
  { id: 'tapin', name: 'Tapin' },
  { id: 'buddie', name: 'buddie' },
  { id: 'metafy', name: 'Metafy' },
];

export const sources = [
  {
    platform: 'epal',
    title:
      'E-Pal homepage: games and services, user claims and sample listings',
    url: 'https://www.epal.gg/',
  },
  {
    platform: 'epal',
    title:
      'E-Pal Help, Wallet: Buff rate, service and channel fees, withdrawals',
    url: 'https://www.epal.gg/help/faq/21',
  },
  {
    platform: 'epal',
    title: 'E-Pal Help, Dispute Orders: 72 hours, timing, refund destination',
    url: 'https://www.epal.gg/help/faq/31',
  },
  {
    platform: 'epal',
    title: 'E-Pal Help, Service Application: provider review',
    url: 'https://www.epal.gg/help/faq/30',
  },
  {
    platform: 'epal',
    title: 'E-Pal Terms of Service: minimum age, content and conduct rules',
    url: 'https://policies.epal.gg/terms',
  },
  {
    platform: 'tapin',
    title:
      'Tapin, Hire a LoL Duo: prices, re-rolls, cancellation, refunds, payment',
    url: 'https://tapin.gg/answers/hire-a-lol-duo',
  },
  {
    platform: 'tapin',
    title: 'Tapin homepage: Trustpilot widget, games, checkout example',
    url: 'https://tapin.gg/',
  },
  {
    platform: 'buddie',
    title: 'buddie, EPAL alternative page: voice intros, messages, credits',
    url: 'https://buddie.gg/epal-alternative',
  },
  {
    platform: 'buddie',
    title: 'buddie, EPAL alternatives guide: prices, payment, reviews, rules',
    url: 'https://buddie.gg/blog/epal-alternatives',
  },
  {
    platform: 'metafy',
    title: 'Metafy, How to Make a Purchase: buyer fees, payment methods',
    url: 'https://help.metafy.gg/en/articles/14465213-how-to-make-a-purchase-on-metafy',
  },
  {
    platform: 'metafy',
    title: 'Metafy Refund Policy (Updated)',
    url: 'https://help.metafy.gg/en/articles/12800628-metafy-refund-policy-updated',
  },
  {
    platform: 'metafy',
    title: 'Metafy Terms of Service: pricing by partners, minimum age',
    url: 'https://metafy.notion.site/Metafy-Terms-of-Service-ec924ebb24ae4e6b91d049a1b5ebcfb4',
  },
  {
    platform: 'metafy',
    title: 'Metafy, League of Legends sessions: coach listings and reviews',
    url: 'https://metafy.gg/league-of-legends/sessions',
  },
  {
    platform: 'duoly',
    title: 'Duoly pricing',
    url: '/pricing',
  },
  {
    platform: 'duoly',
    title: 'Duoly fees and refunds',
    url: '/fees-and-refunds',
  },
  {
    platform: 'duoly',
    title: 'How Duoly works',
    url: '/how-it-works',
  },
  {
    platform: 'duoly',
    title: 'Duoly trust and safety',
    url: '/trust-and-safety',
  },
  {
    platform: 'duoly',
    title: 'Duoly terms',
    url: '/terms',
  },
] as const;

/** Index of a source by URL, so a cell names the page it was read from. */
const src = (url: string) => {
  const index = sources.findIndex((source) => source.url === url);
  if (index < 0) throw new Error(`No source ${url}`);
  return index;
};
const EPAL_HOME = src('https://www.epal.gg/');
const EPAL_WALLET = src('https://www.epal.gg/help/faq/21');
const EPAL_DISPUTES = src('https://www.epal.gg/help/faq/31');
const EPAL_APPLY = src('https://www.epal.gg/help/faq/30');
const EPAL_TERMS = src('https://policies.epal.gg/terms');
const TAPIN_LOL = src('https://tapin.gg/answers/hire-a-lol-duo');
const BUDDIE = src('https://buddie.gg/epal-alternative');
const BUDDIE_GUIDE = src('https://buddie.gg/blog/epal-alternatives');
const METAFY_BUY = src(sources[9].url);
const METAFY_REFUNDS = src(sources[10].url);
const METAFY_TERMS = src(sources[11].url);
const METAFY_LOL = src(sources[12].url);
const DUOLY_PRICING = src('/pricing');
const DUOLY_FEES = src('/fees-and-refunds');
const DUOLY_HOW = src('/how-it-works');
const DUOLY_TERMS = src('/terms');

/** A table cell: what the platform's own page says, and which page. */
export interface Cell {
  text: string;
  src?: number;
}
export const NOT_STATED = 'Not stated publicly';

export const comparisonRows: {
  label: string;
  cells: Record<Platform, Cell>;
}[] = [
  {
    label: 'Who sets the price',
    cells: {
      duoly: {
        text: 'Duoly, fixed by game, service and rank',
        src: DUOLY_PRICING,
      },
      epal: { text: 'Each ePal', src: EPAL_APPLY },
      tapin: { text: 'Tapin, per game mode', src: TAPIN_LOL },
      buddie: { text: 'Each buddie', src: BUDDIE_GUIDE },
      metafy: { text: 'Each coach', src: METAFY_TERMS },
    },
  },
  {
    label: 'Sample price',
    cells: {
      duoly: {
        text: `${comparisonExample.price} per game, League of Legends Duo Pro at Gold with a Master+ teammate`,
        src: DUOLY_PRICING,
      },
      epal: {
        text: 'Homepage listings at 2.00 to 3.00 Buff (1 Buff = 1 USD)',
        src: EPAL_HOME,
      },
      tapin: {
        text: 'League of Legends Duo at $4.99 per game',
        src: TAPIN_LOL,
      },
      buddie: {
        text: 'Set per buddie, per game or per hour',
        src: BUDDIE_GUIDE,
      },
      metafy: { text: 'Set per coach and session', src: METAFY_LOL },
    },
  },
  {
    label: 'Added on top',
    cells: {
      duoly: {
        text: 'Nothing; a USD total uses the ECB rate plus 1%',
        src: DUOLY_FEES,
      },
      epal: {
        text: '10% service fee on each Buff top-up, plus a 3% to 4.5% web wallet or 15% to 30% app channel fee',
        src: EPAL_WALLET,
      },
      tapin: {
        text: 'A card fee at checkout, shown before you pay',
        src: TAPIN_LOL,
      },
      buddie: { text: NOT_STATED },
      metafy: {
        text: '3.7% plus $1.79 platform fee (capped) and 2.9% plus $0.40 processing',
        src: METAFY_BUY,
      },
    },
  },
  {
    label: 'How you pay',
    cells: {
      duoly: {
        text: 'One upfront charge through Stripe, in EUR or USD',
        src: DUOLY_FEES,
      },
      epal: { text: 'Buy Buff first', src: EPAL_WALLET },
      tapin: { text: 'Pay per game, or prepaid credits', src: TAPIN_LOL },
      buddie: { text: 'Buy credits first (1 credit = 1 USD)', src: BUDDIE },
      metafy: { text: 'Checkout through Whop, in USD', src: METAFY_BUY },
    },
  },
  {
    label: 'Pick a specific person',
    cells: {
      duoly: {
        text: `No; first verified teammate to accept, ${FREE_REROLLS} free re-rolls`,
        src: DUOLY_HOW,
      },
      epal: { text: 'Yes', src: EPAL_HOME },
      tapin: {
        text: 'No; matched by mode, at least 2 free re-rolls',
        src: TAPIN_LOL,
      },
      buddie: { text: 'Yes, and you can message first', src: BUDDIE },
      metafy: { text: 'Yes', src: METAFY_BUY },
    },
  },
  {
    label: 'Ratings visible before you pay',
    cells: {
      duoly: { text: 'No', src: DUOLY_HOW },
      epal: { text: 'Yes, on listings', src: EPAL_HOME },
      tapin: {
        text: 'Yes, per teammate on the order page',
        src: TAPIN_LOL,
      },
      buddie: {
        text: 'Yes, from completed orders only',
        src: BUDDIE_GUIDE,
      },
      metafy: { text: 'Yes', src: METAFY_LOL },
    },
  },
  {
    label: 'Cancel before it starts',
    cells: {
      duoly: {
        text: 'Free until a teammate accepts; full refund if nobody accepts in 5 minutes',
        src: DUOLY_FEES,
      },
      epal: { text: NOT_STATED },
      tapin: { text: 'Free if matching passes 4 minutes', src: TAPIN_LOL },
      buddie: { text: NOT_STATED },
      metafy: {
        text: 'Unscheduled sessions: 21 days to your card, 45 days as credits',
        src: METAFY_REFUNDS,
      },
    },
  },
  {
    label: 'If a session goes wrong',
    cells: {
      duoly: {
        text: 'A person reviews your report; refund to balance, or card on request',
        src: DUOLY_FEES,
      },
      epal: {
        text: 'Dispute within 72 hours of acceptance; refunds go to your E-Pal account',
        src: EPAL_DISPUTES,
      },
      tapin: {
        text: 'Free redo or partial refund through 24/7 support',
        src: TAPIN_LOL,
      },
      buddie: {
        text: 'Support ticket; the buddie is paid only after the order ends',
        src: BUDDIE,
      },
      metafy: {
        text: 'Completed sessions refunded only for verified technical issues or misconduct',
        src: METAFY_REFUNDS,
      },
    },
  },
  {
    label: 'Minimum age',
    cells: {
      duoly: { text: '18', src: DUOLY_TERMS },
      epal: { text: '18', src: EPAL_TERMS },
      tapin: { text: NOT_STATED },
      buddie: {
        text: '18 for buddies; customers not stated publicly',
        src: BUDDIE_GUIDE,
      },
      metafy: {
        text: '13, with parental consent under 18',
        src: METAFY_TERMS,
      },
    },
  },
];

/** Who each option fits, in the order the page lists them. */
export const fits: [string, string][] = [
  [
    'E-Pal',
    'fits you if you want the widest range of games and social services and like choosing a provider by profile and reviews.',
  ],
  [
    'Tapin',
    'fits you if you want an on-demand duo in League of Legends or Valorant at a listed price, with a rating shown for every teammate.',
  ],
  [
    'buddie',
    "fits you if you want to hear a player's voice intro and message them before you order, across 180+ games.",
  ],
  [
    'Metafy',
    'fits you if you want scheduled coaching from a named coach you pick yourself.',
  ],
  [
    'Duoly',
    'fits you if you want one fixed price per game, service and rank, paid in one upfront payment with nothing added on top.',
  ],
];

/**
 * The visible FAQ, in order. The page's FAQPage JSON-LD maps this same array,
 * so the structured data equals what a reader sees.
 */
export const faq: [string, string][] = [
  [
    'What is E-Pal?',
    "E-Pal is a marketplace run by EPAL, Inc. where players called ePals sell their time for games and social sessions such as chat, karaoke and watching films together. You choose an ePal by profile, pay in Buff, E-Pal's platform currency, and agree the session in chat. Its homepage counts 100+ games and lifestyle services and says over 1,000,000 users have tried them.",
  ],
  [
    'Is E-Pal legit?',
    'Yes. E-Pal is a working marketplace operated by EPAL, Inc., with Terms of Service dated 1 June 2020, a help center, a staff review of every service application within 2 to 3 business days and a dispute process for paid orders. How a session goes still depends on the ePal you choose, which is why listings show ratings and reviews.',
  ],
  [
    'Is E-Pal safe?',
    "E-Pal's terms require every user to be 18 or older and ban sexually explicit content and harassment. Its dispute page asks clients to keep evidence and says staff cannot verify identities on outside platforms such as Discord, so confirm the ePal's contact details in E-Pal chat before you order. Free orders cannot be disputed.",
  ],
  [
    'Is E-Pal worth it?',
    'It is worth it if you want to choose a specific person from a large range of games and social services, with ratings to read first and many listings offering the first order free. Budget for the extras: every Buff top-up adds a 10% service fee plus a payment channel fee, and Buff you buy cannot be withdrawn. For one fixed price per game with nothing added, Tapin and Duoly fit better.',
  ],
  [
    'How much does E-Pal cost, including fees?',
    'Each ePal sets a price in Buff, worth 1.00 USD each. Listings on 1 December 2026 ran from 2.00 to 3.00 Buff. Every top-up adds a 10% service fee plus a payment channel fee of 3% to 4.5% on web wallets or 15% to 30% in the app.',
  ],
  [
    'Can I get a refund on E-Pal?',
    'You can dispute an order within 72 hours after the ePal accepts it. Refunds can be full, partial or refused, and they go to your E-Pal account.',
  ],
  [
    'What is the best E-Pal alternative?',
    'For on-demand duos at a listed price, Tapin or Duoly. For choosing a player by voice and reviews, buddie. For coaching from a coach you pick, Metafy.',
  ],
  [
    'Is there an E-Pal alternative with fixed prices?',
    'Tapin and Duoly both list a set price per game mode or service. Duoly adds nothing at checkout; Tapin adds a card fee, which its order page shows before you pay.',
  ],
  [
    'Can I choose my teammate on Duoly?',
    `Not before the order goes live. The first verified teammate to accept takes it, and you get ${FREE_REROLLS} free re-rolls in the first ${REROLL_MINUTES} minutes.`,
  ],
];
