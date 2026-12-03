// Page copy for /games/social, rendered by src/components/seo/Hub.astro. Every
// game hub lives in src/content/game-hubs; Social is not a game, so it keeps
// this registry of its own.
// **Bold** and [links](/path or https://...) are rendered by
// src/components/seo/rich.ts. Prices never appear here: the price grid quotes
// them from checkout, and `{price}` in the description is filled the same way.
import { FREE_REROLLS, REROLL_MINUTES } from '../server/seo/booking';

export interface SocialCopy {
  title: string;
  /** Meta description; `{price}` becomes the hourly price summary. */
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  cta: string;
  facts: string[];
  /** The 50 to 60 word direct answer under the hero. */
  answer: string;
  activities: {
    heading: string;
    intro: string;
    items: [string, string][];
    /** Hands the in-game search to the game pages. */
    lobby: string;
  };
  audience: {
    heading: string;
    items: [string, string][];
    outro: string;
  };
  steps: { heading: string; items: string[]; note: string };
  prices: { heading: string; intro: string; note: string };
  rules: { heading: string; items: [string, string][]; outro: string };
  faq: [string, string][];
  closing: { heading: string; text: string };
}

const rerolls = `${FREE_REROLLS} free re-rolls in the first ${REROLL_MINUTES} minutes`;

export const socialContent: SocialCopy = {
  title: 'Paid Gaming Companion: Social Voice Sessions | Duoly',
  description:
    'Book a verified Gamer Girl, 18+, for an hour of chat, a shared stream, karaoke or a sleep call on Discord. {price}, friendly company only.',
  eyebrow: 'Duoly Social',
  h1: 'Paid gaming companion: friendly company on voice, by the hour',
  lead: 'Some nights the game is fine and the problem is the empty Discord. A Social session puts a verified Gamer Girl on voice with you for an hour of talk, a shared stream, karaoke or a calm call before sleep.',
  cta: 'Book a Social session',
  facts: [
    'Verified Gamer Girls, 18+',
    'Hourly voice calls on Discord',
    'Just Chat, Watch Together, Sleep Call, Karaoke',
  ],
  answer:
    '**The short answer.** Yes, you can pay someone to keep you company while you game or unwind. On Duoly, a Social session books a verified Gamer Girl, 18 or older, for one hour or more on Discord, priced per hour. You pick the activity, pay once and say hi in the order chat. It is friendly company only, with no dating.',
  activities: {
    heading: 'What an hour on the call looks like',
    intro:
      'Every session is the same hourly Discord call. The activity sets the mood.',
    items: [
      [
        'Just Chat',
        'Talk about the patch that gutted your main, the boss you finally beat at 2 a.m., music or your day. Bring a topic or none.',
      ],
      [
        'Watch Together',
        'Put on a film, a show or an esports stream and react to it together on voice. Sync playback first, because fixing a stream eats into your hour.',
      ],
      [
        'Sleep Call',
        'Soft talk while you wind down, then quiet company. Agree how the call ends before it starts.',
      ],
      ['Karaoke', 'Bring a playlist or pick from hers.'],
    ],
    lobby:
      'Looking for a gamer girl to play with in your actual lobby? Those sessions live on each game page. Open [League of Legends](/games/league-of-legends), [Pokémon Unite](/games/pokemon-unite) or [any other game](/games) and pick the Gamer Girls tab. She plays on her account, you play on yours. To see the Gamer Girls first, with their photos, games and languages, browse [play with an e-girl](/e-girls).',
  },
  audience: {
    heading: 'Who books a Social session',
    items: [
      [
        'The late player.',
        'Your squad logged off at midnight, or lives six time zones away, and you still want to talk about the match.',
      ],
      [
        'The new arrival.',
        'You moved, the old group chat went quiet, and solo queue is where you spend your evenings. You are in large company: a Meta-Gallup survey across more than 140 countries found [24% of people worldwide feel very or fairly lonely](https://news.gallup.com/opinion/gallup/512618/almost-quarter-world-feels-lonely.aspx). An hour on voice is a small fix for a quiet Tuesday, and that is how Duoly sells it.',
      ],
      [
        'The player worn down by lobbies.',
        "In ADL's 2023 survey, [76% of adult players experienced harassment in online multiplayer games](https://www.adl.org/resources/report/hate-no-game-hate-and-harassment-online-games-2023). A booked call comes with rules both people agreed to and a report button.",
      ],
      [
        'The fan without a watch party.',
        'The final is on and none of your friends care.',
      ],
    ],
    outro:
      'Social is built for adults who want conversation, and it is the wrong place to look for dating.',
  },
  steps: {
    heading: 'How booking works',
    items: [
      'Choose Social, then the activity and how many hours.',
      'Pick your area so she knows your time zone, and add your Discord name. Duoly never asks for a game login or a password.',
      'Pay once. Your order goes to every verified Gamer Girl, and the first to accept takes it.',
      'Say hi in the order chat, agree a start time and join the call.',
    ],
    note: 'Use a screen name and ask before recording. The full flow is on [how Duoly works](/how-it-works).',
  },
  prices: {
    heading: 'What a Social hour costs',
    intro:
      'All four activities cost the same per hour. Book several hours in one order and the discount comes off before you pay.',
    note: 'The checkout total is the full charge, with no booking fee. Details on [fees and refunds](/fees-and-refunds).',
  },
  rules: {
    heading: 'House rules',
    items: [
      [
        '18+ on both sides.',
        'Customers and Gamer Girls must both be 18 or older.',
      ],
      [
        'Friendly company only.',
        'A request for dating, romantic or sexual services ends the session and can end the account.',
      ],
      [
        'Your accounts stay yours.',
        "Nobody at Duoly asks for a login, and nobody may ask for, give or use another person's account.",
      ],
      [
        'Everything stays on Duoly.',
        'Payment, chat and reports run through your order room. Never send a private payment.',
      ],
      ['Wrong match?', `The order room gives you ${rerolls} after matching.`],
      [
        'Changed your mind?',
        'Cancel free until a Gamer Girl accepts, and the full amount returns to your Duoly balance. An order nobody accepts within 5 minutes cancels itself and refunds in full.',
      ],
      [
        'Something went wrong?',
        'For a no-show, an early exit or toxic behavior, report it from the order room. A person at Duoly reviews it and can refund the order to your balance.',
      ],
    ],
    outro:
      'The full rules sit in the [terms](/terms) and on [trust and safety](/trust-and-safety).',
  },
  faq: [
    [
      'Is it normal to pay someone to play games with you?',
      "It is common. A 2025 peer-reviewed paper, citing industry reports, says China's play companion market alone [grew from 200 million RMB in 2017 to over 2.5 billion RMB by 2021](https://journals.sagepub.com/doi/pdf/10.1177/20594364251369653). On Duoly you book a time slot and an activity, with prices, rules and a report route shown before you pay.",
    ],
    [
      'Is a Social session a date?',
      'No. It is friendly company on voice. Dating, romantic and sexual requests are against the rules and end the session.',
    ],
    [
      'Can I choose who I talk to?',
      `Not before the order goes live. The first verified Gamer Girl to accept takes it, and you can re-roll twice in the first ${REROLL_MINUTES} minutes.`,
    ],
    [
      'Can we play a game during a Social session?',
      "Social is voice company without a game. To play together, book a Gamer Girl session on your game's page.",
    ],
    [
      'What do I need?',
      'Discord with a working microphone and your Discord name. No game account.',
    ],
    [
      'How does this compare with E-Pal and other e-girl websites?',
      'Duoly calls its e-girl service Gamer Girls, lists one price per hour, adds no top-up fee and keeps every booking on record. See the side by side on [compare Duoly with E-Pal](/compare/e-pal).',
    ],
  ],
  closing: {
    heading: 'Book your first hour',
    text: 'Pick an activity, add your Discord name and say hi once she accepts.',
  },
};
