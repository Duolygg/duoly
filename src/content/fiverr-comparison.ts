import { calculateQuote } from '../server/pricing';
import { formatPrice, offerSelection } from '../server/seo/offers';
import { AUTO_CANCEL_MINUTES } from '../server/seo/fees';
import { FREE_REROLLS, REROLL_MINUTES } from '../server/seo/booking';
import {
  COACHABLE_GAMES,
  COACHING_PRICE,
  SHARE_PERCENT,
} from '../server/seo/teammate-facts';
import type { CompareRow, CompareSource } from './compare-marks';

/**
 * Every Fiverr fact on /compare/fiverr, with the Fiverr page it was read from.
 *
 * Read on 2026-12-02 from fiverr.com and help.fiverr.com only: the League of
 * Legends game coaching listing, the gaming buddy tag page, the help articles
 * on paying for orders, refunds and creating a Gig, the payment terms and the
 * terms of service. Listing counts and starting prices are what those pages
 * showed that day and move constantly. Nothing comes from a third-party review.
 *
 * Duoly's own prices are quoted through the checkout engine, never typed.
 */
export const FIVERR_CHECKED = '2026-12-02';
export const FIVERR_CHECKED_LABEL = '2 December 2026';
/** The day the comparison first went live, for the Article's datePublished. */
export const FIVERR_PUBLISHED = '2026-12-02';

/** Fiverr's buyer service fee on a Gig, from its help centre and payment terms. */
export const FIVERR_FEE_PERCENT = 5.5;
/** The flat small order fee Fiverr adds to purchases under USD 200. */
export const FIVERR_SMALL_ORDER_FEE = 3.5;
export const FIVERR_SMALL_ORDER_LIMIT = 200;

/** What a buyer pays at checkout for a Gig listed at `price` US dollars. */
export const fiverrBuyerTotal = (price: number) =>
  Math.round(
    (price * (1 + FIVERR_FEE_PERCENT / 100) +
      (price < FIVERR_SMALL_ORDER_LIMIT ? FIVERR_SMALL_ORDER_FEE : 0)) *
      100,
  ) / 100;

const usd = (amount: number) => `USD ${amount.toFixed(2)}`;

/** The lowest and highest starting prices on the first page of the LoL listing. */
export const FIVERR_LOL_FROM = 15;
export const FIVERR_LOL_TO = 30;
export const FIVERR_LOL_RESULTS = 173;
export const FIVERR_BUDDY_SERVICES = 130;

/** The example Gig in the fee walkthrough: the cheapest LoL coaching start. */
export const fiverrExampleGig = {
  listed: usd(FIVERR_LOL_FROM),
  total: usd(fiverrBuyerTotal(FIVERR_LOL_FROM)),
};

const EUR = { eurToUsd: 1, customerCurrency: 'EUR' } as const;
const heroQuote = calculateQuote(
  {
    gameId: 'lol',
    serviceId: 'vod',
    units: 1,
    ...offerSelection('lol', 'vod'),
  } as never,
  EUR,
);

/** The Duoly lesson the hero card prices and the main button books. */
export const fiverrExample = {
  amountMinor: heroQuote.customer.amountMinor,
  price: formatPrice(heroQuote.customer.amountMinor, 'EUR'),
  title: 'League of Legends VOD Review',
  unit: 'game',
  href: '/?game=lol&service=vod#modes-h',
};

const lolListing =
  'https://www.fiverr.com/categories/lifestyle/buy/gaming/game-coaching/league-of-legends';
const buddyTag = 'https://www.fiverr.com/gigs/gaming-buddy';
const paying =
  'https://help.fiverr.com/hc/en-us/articles/360050216133-Paying-for-orders-extras-or-custom-offers';
const refunds =
  'https://help.fiverr.com/hc/en-us/articles/360049910953-Refunds-and-chargebacks-What-to-expect';
const creatingGig =
  'https://help.fiverr.com/hc/en-us/articles/360010451397-Creating-a-Gig';
const paymentTerms =
  'https://www.fiverr.com/legal-portal/legal-terms/payment-terms-of-service';
const terms =
  'https://www.fiverr.com/legal-portal/legal-terms/terms-of-service';

export const fiverrRows: CompareRow[] = [
  {
    label: 'Who sets the price',
    duoly: 'neutral',
    rival: 'neutral',
    duolyNote: `Duoly fixes the price. A coaching game is ${COACHING_PRICE} in each of the ${COACHABLE_GAMES} games it coaches.`,
    rivalNote:
      'Each freelancer sets a USD price per package, up to three packages per Gig, from a minimum of USD 5.',
    rivalSource: creatingGig,
  },
  {
    label: 'Buyer fees added at checkout',
    duoly: 'no',
    rival: 'yes',
    duolyNote: 'The listed price is the amount charged, in one payment.',
    rivalNote: `A ${FIVERR_FEE_PERCENT}% service fee on every purchase, plus a USD ${FIVERR_SMALL_ORDER_FEE.toFixed(2)} small order fee under USD ${FIVERR_SMALL_ORDER_LIMIT}.`,
    rivalSource: paying,
  },
  {
    label: 'Choose a named coach before paying',
    duoly: 'no',
    rival: 'yes',
    duolyNote:
      'A verified coach accepts the order from the queue; you do not browse profiles.',
    rivalNote:
      'You pick a specific freelancer from the listing, each with a profile, Gigs and packages.',
    rivalSource: lolListing,
  },
  {
    label: 'Ratings shown for each coach',
    duoly: 'no',
    rival: 'yes',
    duolyNote: 'No coach ratings are shown before or during booking.',
    rivalNote:
      'Listing cards show a star rating, a review count and a seller level.',
    rivalSource: lolListing,
  },
  {
    label: 'Choice of coaches',
    duoly: 'neutral',
    rival: 'yes',
    duolyNote:
      'Coaches are matched from the verified roster for the game and service you book.',
    rivalNote: `The League of Legends coaching listing showed ${FIVERR_LOL_RESULTS} results, with filters for 1:1 sessions, replay reviews and Fiverr-vetted talent.`,
    rivalSource: lolListing,
  },
  {
    label: 'Coaches checked before they can sell',
    duoly: 'yes',
    rival: 'part',
    duolyNote:
      'Every provider sends an intro video, passes a check of the account and its rank history, and plays a tryout game before going online.',
    rivalNote:
      'New Gigs pass an automatic policy review. Some categories are vetted-only, and the listing offers a Fiverr-vetted talent filter.',
    rivalSource: creatingGig,
  },
  {
    label: 'Teammate sessions as well as lessons',
    duoly: 'yes',
    rival: 'yes',
    duolyNote:
      'Ranked duos, casual games and Gamer Girl sessions sit beside the coaching in one checkout.',
    rivalNote: `A separate gaming buddy tag page listed ${FIVERR_BUDDY_SERVICES} services from individual sellers.`,
    rivalSource: buddyTag,
  },
  {
    label: 'Cancelled order money',
    duoly: 'neutral',
    rival: 'neutral',
    duolyNote:
      'Refunds go to the Duoly balance by default and can be paid back to the original payment method on request.',
    rivalNote:
      'Cancelled order funds go to the Fiverr balance by default. A refund to the original payment provider can be requested, and can take up to 10 days.',
    rivalSource: refunds,
  },
  {
    label: 'Cancel when nobody picks it up',
    duoly: 'yes',
    rival: 'unknown',
    duolyNote: `An order nobody accepts within ${AUTO_CANCEL_MINUTES} minutes cancels and refunds itself.`,
    rivalNote:
      'Gig orders go to the freelancer you chose. An automatic cancel on a timer is not stated on the pages we read.',
    rivalSource: paymentTerms,
  },
  {
    label: 'Swap the provider after matching',
    duoly: 'yes',
    rival: 'neutral',
    duolyNote: `${FREE_REROLLS} free re-rolls in the first ${REROLL_MINUTES} minutes after someone accepts.`,
    rivalNote:
      'An order belongs to the freelancer you hired, and the payment terms say an order can only be cancelled as a whole.',
    rivalSource: paymentTerms,
  },
  {
    label: 'Published provider share',
    duoly: 'yes',
    rival: 'unknown',
    duolyNote: `A coach or teammate keeps ${SHARE_PERCENT}% of each flat-priced game or hour.`,
    rivalNote:
      'Seller earnings clear for withdrawal 14 days after an order completes. The seller fee is not stated on the pages we read.',
    rivalSource: paymentTerms,
  },
  {
    label: 'Minimum age',
    duoly: 'neutral',
    rival: 'neutral',
    duolyNote: 'The Duoly terms require every account holder to be 18 or over.',
    rivalNote:
      'Users must be 18, and 13 to 17 year olds may only buy through a parent or guardian account.',
    rivalSource: terms,
  },
  {
    label: 'Bookable by an AI assistant',
    duoly: 'yes',
    rival: 'unknown',
    duolyNote:
      'A public MCP server lets an assistant read prices and build a booking link. Payment still happens on duoly.gg.',
    rivalNote: 'No assistant connector is stated on the pages we read.',
    rivalSource: lolListing,
  },
];

export const fiverrSources: CompareSource[] = [
  {
    title: 'Fiverr League of Legends game coaching listing',
    url: lolListing,
    accessed: FIVERR_CHECKED,
  },
  {
    title: 'Fiverr gaming buddy tag page',
    url: buddyTag,
    accessed: FIVERR_CHECKED,
  },
  {
    title: 'Fiverr Help: paying for orders, extras or custom offers',
    url: paying,
    accessed: FIVERR_CHECKED,
  },
  {
    title: 'Fiverr Help: refunds and chargebacks',
    url: refunds,
    accessed: FIVERR_CHECKED,
  },
  {
    title: 'Fiverr Help: creating a Gig',
    url: creatingGig,
    accessed: FIVERR_CHECKED,
  },
  {
    title: 'Fiverr payment terms of service',
    url: paymentTerms,
    accessed: FIVERR_CHECKED,
  },
  {
    title: 'Fiverr terms of service',
    url: terms,
    accessed: FIVERR_CHECKED,
  },
];

/**
 * The visible FAQ, in order. The page's FAQPage JSON-LD maps this same array,
 * so the structured data equals what a reader sees.
 */
export const fiverrFaq: [string, string][] = [
  [
    'Can you hire a gaming coach on Fiverr?',
    `Yes. Fiverr runs a game coaching category with a page per game, and the League of Legends page showed ${FIVERR_LOL_RESULTS} results when we checked. Each coach is a freelancer who writes their own Gig, sets their own packages and delivers through the Fiverr order page.`,
  ],
  [
    'How much is gaming coaching on Fiverr?',
    `The first page of League of Legends coaching Gigs started between USD ${FIVERR_LOL_FROM} and USD ${FIVERR_LOL_TO}. Those are starting prices for the cheapest package, and Fiverr adds its service fee at checkout, so a USD ${FIVERR_LOL_FROM} Gig comes to ${fiverrExampleGig.total}.`,
  ],
  [
    'What fees does Fiverr charge buyers?',
    `Fiverr adds a ${FIVERR_FEE_PERCENT}% service fee to each purchase and a USD ${FIVERR_SMALL_ORDER_FEE.toFixed(2)} small order fee to purchases under USD ${FIVERR_SMALL_ORDER_LIMIT}. Each payment carries its own fee, so an extra or a tip added later is charged again. Duoly adds nothing to its listed price.`,
  ],
  [
    'Is Fiverr or Duoly cheaper for coaching?',
    `For a short session, a low-priced Fiverr Gig can cost less than a Duoly lesson at ${COACHING_PRICE}, even after the fees. Duoly gives you one game with a high-ranked coach at a fixed price, while a Fiverr price depends on the package and its length, so compare what each one includes.`,
  ],
  [
    'What happens if a Fiverr order is cancelled?',
    'The money returns to your Fiverr balance by default and is applied to your next order automatically. You can request a refund to your original payment provider from the balances page on desktop or iOS, and Fiverr says it can take up to 10 days to arrive.',
  ],
  [
    'Is Fiverr a good place to find a gaming buddy?',
    `It can be. The gaming buddy tag page listed ${FIVERR_BUDDY_SERVICES} services, and you choose the person yourself. Duoly works differently: you book a mode, a verified teammate accepts from the queue, and you can re-roll in the first ${REROLL_MINUTES} minutes if the match does not suit you.`,
  ],
];
