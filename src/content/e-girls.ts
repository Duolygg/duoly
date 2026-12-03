/**
 * Copy and curation for /e-girls (src/pages/e-girls.astro).
 *
 * Every price and number arrives as an argument: the page reads prices from
 * the checkout's own quote (src/server/seo/e-girls.ts) and the booking facts
 * from src/server/seo/booking.ts and src/server/seo/fees.ts, so nothing in
 * this file can drift from what a customer is charged.
 *
 * Wording rules for this page (owner): "play with", "hang out", "duo" and
 * "book". Never "rent" or "hire" in visible copy, nothing suggestive or
 * dating-like. Friendly company only.
 */

// The owner edits this list: these Gamer Girls lead the grid, in this order, whenever their profile is public.
export const FEATURED_EGIRLS: readonly string[] = [
  'valerie',
  'maelle',
  'charmy-2',
  'itskeikooo',
  'blubi',
];

export const EGIRLS_PATH = '/e-girls';

export const EGIRLS_TITLE =
  'Play with E-Girls: Verified Gamer Girls on Voice | Duoly';

export const EGIRLS_H1 = 'Play with an e-girl';

/** The figures the copy needs, all read from the engine or the booking facts. */
export interface EgirlFacts {
  /** Cheapest Gamer Girl game session on the page, formatted for display. */
  gameFrom: string;
  /** Cheapest Social hour, formatted for display. */
  socialFrom: string;
  /** League of Legends Gamer Girl Duo, per game. */
  lolDuo: string;
  /** The game that cheapest session is in. */
  gameFromName: string;
  /** League of Legends Gamer Girl Ranked, per game. */
  lolRanked: string;
  /** The rank a League of Legends Gamer Girl Ranked teammate holds, e.g. "Diamond+". */
  rankedTier: string;
  rerolls: number;
  rerollMinutes: number;
  autoCancelMinutes: number;
  /** Games with Gamer Girl sessions besides League of Legends, by name. */
  otherGames: string[];
  /** "card, Apple Pay, Google Pay, PayPal, Klarna" */
  methods: string;
}

const list = (items: string[]) =>
  new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(
    items,
  );

export const egirlDescription = (f: EgirlFacts) =>
  `Play with a verified 18+ Gamer Girl on Discord voice. Duo in your game from ${f.gameFrom} per game, or hang out from ${f.socialFrom} per hour, with free re-rolls.`;

export const egirlLead =
  'Verified Gamer Girls who duo, chat and hang out with you on Discord voice.';

/** The hero trust row: four short facts, each true as written. */
export const egirlTrust = (f: EgirlFacts) => [
  { icon: 'shield', text: 'Verified Gamer Girls, 18+' },
  {
    icon: 'reroll',
    text: `${f.rerolls} free re-rolls in the first ${f.rerollMinutes} minutes`,
  },
  {
    icon: 'refund',
    text: `Refund if nobody accepts in ${f.autoCancelMinutes} minutes`,
  },
  { icon: 'card', text: 'Pay with PayPal or card' },
];

export const egirlGridIntro =
  'Every card is a verified Gamer Girl with a public profile on Duoly. Pick the game or session you want with her, and the booking page opens with exactly that selected.';

export const egirlBookNote =
  'Pick a session with her and she is added to your favorites, which means she sees your order the moment it goes live. If she is in another session, a different verified Gamer Girl can take it, and the first minutes are yours to see if the match feels right.';

export const egirlEmpty =
  'Gamer Girl profiles appear here as soon as they go public. You can book right now: your order goes to every verified Gamer Girl, and the first to accept joins you.';

export const egirlPlayIntro = (f: EgirlFacts) =>
  `League of Legends has every Gamer Girl session Duoly sells, each priced per game: relaxed normals, a ranked climb with a ${f.rankedTier} Gamer Girl, a 1v1 in mid lane, a patient buddy for new players or a hype squad for your stream.`;

export const egirlOtherGamesIntro = (f: EgirlFacts) =>
  `The same Gamer Girl Duo and Gamer Girl Ranked sessions run in ${list(f.otherGames)}.`;

export const egirlHangIntro =
  'Social is time together on voice with no match to win. Every activity costs the same per hour, and a longer order takes a discount before you pay.';

export const egirlSteps = (f: EgirlFacts) => [
  '**Pick her, or let us match you.** Pick a game or session on her card and she joins your favorites, so your order reaches her the moment it goes live. Book a session straight from the price cards and the first verified Gamer Girl to accept takes it.',
  `**Pay once.** One payment through Stripe with ${f.methods} or a local method. There is no booking fee, no payment surcharge and no subscription, so the price shown is the price you pay.`,
  '**She joins your Discord voice.** Say hi in the order chat, share your Discord name and start playing or talking. You both stay on your own accounts the whole time.',
];

export const egirlDecision = (f: EgirlFacts) =>
  `**No risk if you don't click.** You get ${f.rerolls} free re-rolls in the first ${f.rerollMinutes} minutes after a match. Cancel free until a Gamer Girl accepts, and an order nobody accepts within ${f.autoCancelMinutes} minutes refunds itself.`;

export const egirlSafety: [string, string][] = [
  [
    'Verified and 18+.',
    'Every Gamer Girl on Duoly is verified, and customers and Gamer Girls must both be 18 or older.',
  ],
  [
    'Friendly company only.',
    'Sessions are for playing, chatting and hanging out, as the [terms](/terms) set out for both sides.',
  ],
  [
    'Your accounts stay yours.',
    'Voice runs on Discord and each of you plays on your own account. Nobody at Duoly will ever ask for your password.',
  ],
  [
    'Something feels off?',
    'For a no-show, an early exit or toxic behavior, report it from the order room. A person at Duoly reviews it and can refund the order to your balance.',
  ],
];

/** The direct answer at the top of the guide: 50 to 60 words. */
export const egirlAnswer =
  'An e-girl gaming service lets you book a gamer girl to play with you or keep you company on voice. On Duoly she is a verified Gamer Girl, 18 or older, who joins your Discord for a set number of games or hours. You pay once upfront, both of you use your own accounts, and the session is friendly company only.';

export const egirlCostParagraphs = (f: EgirlFacts) => [
  `Two things set the price: what you do together and how long. Playing is priced per game in most titles. A League of Legends Gamer Girl Duo costs ${f.lolDuo} per game, and Gamer Girl Ranked costs ${f.lolRanked} per game. The cheapest Gamer Girl game on Duoly is ${f.gameFrom} per game in ${f.gameFromName}, while a few games sold by time, such as Minecraft, are priced per hour.`,
  `Hanging out is priced per hour. Every Social activity, from Just Chat to Karaoke, costs ${f.socialFrom} an hour. Book several games or hours in one order and the quantity discount comes off the total before you pay.`,
];

export const egirlFindIntro =
  'Free options come first, and they work if you are patient:';

export const egirlFindRoutes: [string, string][] = [
  [
    'Game Discord servers.',
    'Most big communities have LFG channels. Post your region, rank and the vibe you want.',
  ],
  [
    'In-game groups and clubs.',
    'Add the people you enjoyed a match with while the scoreboard is still up.',
  ],
  [
    'Streamer communities.',
    'Regular viewers often queue together after a stream ends.',
  ],
  [
    'Subreddits for your game.',
    'Weekly LFG threads are slower, but good for finding a regular group in your time zone.',
  ],
];

export const egirlCheckIntro =
  'Whichever route you take, a few questions save a wasted evening:';

export const egirlChecks: string[] = [
  'Do you share a language and a time zone, so the call happens at a sensible hour for both of you?',
  'Does she play your game, on your server, near your rank?',
  'Do you want to win, to learn, or just to talk? Say it before the first queue.',
  'Is the price agreed in advance, with a clear way to get your money back?',
];

export const egirlFindPaid =
  'A paid session is for the evenings you want someone friendly on voice right now, with the time, the game and the mood settled before anyone queues. Our [gaming buddies guide](/find-gaming-buddies) walks through every free route in detail, and the [Duoly and E-Pal comparison](/compare/e-pal) sets prices and refund rules side by side.';

export const egirlWhatMore =
  'The word grew out of an online style, and our guide on [what an e-girl is](/blog/what-is-an-egirl) covers where it came from. Here it simply names the Gamer Girl you play with: someone who likes games, likes voice chat and is good company on a quiet evening.';

export const egirlRedFlags =
  'The same signs of a scam apply on every platform. Walk away from anyone who asks for your login, wants payment outside the site, or pushes you to move the chat somewhere private before a session is booked.';

export const egirlSafeAnswer =
  'Yes, when everything stays on Duoly. Payment, chat and reports run through your order room, so never send a private payment, and nobody needs your login. The [fees and refunds](/fees-and-refunds) page lists every case where money comes back.';

export const egirlFaq = (f: EgirlFacts): [string, string][] => [
  [
    'Can I pick a specific e-girl?',
    'Yes. Pick a session on her card or her profile and she is saved as your favorite, so she sees your order the moment it goes live. The first verified Gamer Girl to accept takes the order, so she may not take every one.',
  ],
  [
    "What if we don't click?",
    `Re-roll. The order room gives you ${f.rerolls} free re-rolls in the first ${f.rerollMinutes} minutes after matching, and Duoly finds you someone new at no extra cost.`,
  ],
  [
    'Which games can I play with an e-girl?',
    `League of Legends, ${list(f.otherGames)}. Social sessions need no game at all: just chat, watch something together, sing or study on voice.`,
  ],
  [
    'How do I pay?',
    `Once, upfront, through Stripe. You can use ${f.methods} or a local method, and Duoly never sees your full card details.`,
  ],
  [
    'Is it 18+?',
    'Yes, on both sides. Every customer and every Gamer Girl must be 18 or older, and sessions are friendly company only.',
  ],
  [
    'Can I book the same e-girl again?',
    'Yes. Book again from your order history, and keep her as a favorite so your next order reaches her first.',
  ],
  [
    'Do I need a game account for a Social session?',
    'No. Social needs Discord with a working microphone and your Discord name.',
  ],
];

export const egirlClosing = {
  heading: 'Ready to play?',
  text: 'Pick a Gamer Girl from the grid, or book a session and let the first verified Gamer Girl to accept join you on Discord.',
};
