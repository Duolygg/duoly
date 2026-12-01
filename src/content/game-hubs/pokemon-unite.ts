import type { HubPageCopy } from '../hub-pages';

export const pokemonUnite: HubPageCopy = {
  gameSlug: 'pokemon-unite',
  title: 'Pokemon Unite LFG: Squads and Coaching | Duoly',
  description:
    'Book a Pokémon Unite squad, a lane partner or draft coaching on Duoly, {{from_lower}}. Compare Ranked and Quick Battle prices.',
  eyebrow: 'Pokémon Unite teammates',
  h1: 'Pokémon Unite LFG: find players for Ranked games',
  lead: 'Free LFG Discords work for finding a lane partner. Duoly books a reviewed Ultra, Master or Legend teammate for Ranked, fills a full five and sells draft and macro coaching by the hour.',
  cta: 'Book a Pokémon Unite teammate',
  facts: [
    'Ultra+ to Legend teammates',
    'Ranked, Standard and Quick Battle',
    'Voice on Discord, your own account',
  ],
  related: [
    'teamfight-tactics',
    'league-of-legends',
    'wild-rift',
    'world-of-warcraft',
    'arc-raiders',
  ],
  intent:
    'After the one-teammate page? It covers lane pairings, objective calls and an example ranked plan in detail.',
  format: {
    heading: 'What can you book for Pokémon Unite on Duoly?',
    text: 'A Pokémon Unite booking on Duoly is a single reviewed teammate, a Full Squad fill or a coaching hour. The Ranked tiers are Duo Plus with an Ultra+ teammate, Duo Pro with a Master player who plans Drednaw, Rotom and Zapdos, and Duo Apex with a Legend player. Name your lane first.',
  },
  services: {
    duo1: 'Ranked with an Ultra player who plays the lane next to yours and calls objectives.',
    duo2: 'Ranked with a Master player who plans rotations around Drednaw, Rotom and Zapdos.',
    duo3: 'Ranked with a Legend player, the highest rank, for your top-rated games.',
    quick:
      'Standard or Quick Battle: relaxed games to practice new Pokémon with backup.',
    gg1v1:
      'A custom 1v1 match against a verified Gamer Girl, rematches encouraged.',
    ggbuddy:
      'A patient Gamer Girl plays Standard or Quick Battle and explains the basics as you go.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and keeps the mood up after a loss.',
    squad:
      'Fill your five with Master players on set roles, all on voice together.',
    learn:
      'One live Ranked match with a Master coach explaining every decision out loud.',
    draft:
      'One hour on picks that work together, objective timing and when to rotate.',
  },
  intros: {
    teammate:
      'Teammate prices are per game, and Ranked follows your own rank, so a higher lobby costs more than a lower one. Standard and Quick Battle holds one price for everybody, and so do the Gamer Girl sessions, because neither moves your rank. Pick the mode, because the mode decides whether the rank list on a card matters. Agree the lane pairing before game 1.',
    team: 'A Full Squad is one order that hires several players at once, so a part-full group becomes a complete five. Count the seats you actually need, because every seat is priced on its own: a duo short 3 players books 3 seats. Name the roles, because the five wants an Attacker, a Defender, a Supporter and somebody on the central area. Ask for a Defender and a Supporter.',
    coaching:
      'Let the problem pick the format. A player who loses every Zapdos fight books the macro hour instead of a fourth Ranked game. Screen share runs on Discord, and no lesson from Duoly promises a rank.',
  },
  steps: {
    heading: 'How does booking a Pokémon Unite teammate work?',
    items: [
      'Pick a service and the number of games. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your area, rank, path and language at checkout. Name Europe, {{rank_duo2}} and bottom lane, so your teammate reads the real request before accepting.',
      'Meet your teammate in the order chat. Agree the lane pairing and the Pokémon, then invite each other by trainer name.',
    ],
    note: 'Duoly reviews every Pokémon Unite teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Pokémon Unite session fits you?',
    intro:
      'Choose the session around what your team needs: a Ranked lane partner, relaxed Standard games, a full five or time to understand your own decisions. Standard and Quick Battle keep one price at every rank, while Ranked prices follow your own rank. Agree the lane pairing before locking in, leaving room for the central area.',
    picks: [
      {
        goal: 'Climbing Ranked this season?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Master teammate from {{p_duo2_low}} per game, priced by your own rank.',
      },
      {
        goal: 'Already at Master or above?',
        service: 'duo3',
        answer:
          'Duo Apex brings a Legend player, the highest rank in the game, {{p_duo3}} at {{rank_duo3}}.',
      },
      {
        goal: 'Learning a new Pokémon?',
        service: 'quick',
        answer:
          'Standard and Quick Battle costs {{p_quick}} per game with backup and nothing on the line.',
      },
      {
        goal: 'Want a full five on voice?',
        service: 'squad',
        answer:
          'Full Squad covers up to {{seats_squad}} seats for {{p_squad}} per game.',
      },
      {
        goal: 'Objectives always going wrong?',
        service: 'draft',
        answer:
          'Draft and Macro is one hour with a Master coach for {{p_draft}}.',
      },
    ],
  },
  sections: [
    {
      heading: 'Who is the teammate you queue with?',
      paragraphs: [
        'The teammate you queue with is a reviewed Pokémon Unite player who applied for the game and showed a rank before taking orders. Orders are not auto-assigned: a teammate picks yours up from the queue, so the person who accepts chose your request. Your teammate plays on a separate account, so nobody needs your login.',
        'What the rank buys is objective timing. A Master teammate calls the Drednaw group before the timer, and leaves a lane only with a plan. Voice runs on Discord, so a rotation call lands while the fight is still winnable. You keep your Pokémon and your account in all 3 games.',
      ],
    },
    {
      heading: 'What does a Full Squad booking include in Unite?',
      paragraphs: [
        'Every Unite team holds 5 players, so the seat count is simply the gap between your group and five. Name the roles, because the five wants an Attacker, a Defender, a Supporter and somebody on the central area. A duo short 3 players books 3 seats.',
        'The fill starts like any other order. Pick the service, pick the seat count, pay once, then meet everybody in the order chat. Name your area, the lane you want and the Pokémon you trust, so the squad arrives with a workable composition. Voice runs on Discord, lobby invites go out with your Trainer details, and every hired player joins on a separate account.',
      ],
    },
    {
      heading: 'Example evening: three Duo Pro games in Europe',
      paragraphs: [
        'A {{rank_duo2}} player in Europe books 3 Duo Pro games with a Master teammate. Every Unite team holds 5 players, so the booked teammate takes 1 seat and 3 more arrive from the normal queue. The order chat opens straight after payment, and the first message names the area, the rank and the path: Europe, {{rank_duo2}}, bottom lane Attacker, looking for a Supporter in the same lane.',
        'From there the evening runs on a short plan. You agree a lane pairing and a backup pick each, voice goes on, and the invite goes out by trainer name. After each game you pick one adjustment, like grouping for Rotom 30 seconds earlier instead of farming the jungle camp.',
      ],
    },
    {
      heading: 'When is Pokémon Unite coaching the better booking?',
      paragraphs: [
        'Pokémon Unite coaching is the better booking when the goal is a repeatable fix.',
        'Name the objective you keep losing. The one-teammate side is covered on the [Pokémon Unite teammate](/games/pokemon-unite/teammate) page. [League of Legends teammates](/games/league-of-legends) and [Teamfight Tactics partners](/games/teamfight-tactics) are the nearest neighbours here.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Pokémon Unite sessions?',
    items: [
      [
        'Is Duoly a free Pokémon Unite teammate finder?',
        'Duoly is a paid marketplace with reviewed players. Discord LFG channels and in-game friend invites are the free routes, so try those first.',
      ],
      [
        'How much does a Pokémon Unite teammate cost?',
        'Duo Pro is {{p_duo2}} per game at {{rank_duo2}}, and {{p_duo2_low}} at the lowest rank. Ten games cost {{p_duo2_x10}} with {{pct10}} off.',
      ],
      [
        'How do I book a full Pokémon Unite five?',
        'Full Squad hires Master players for up to {{seats_squad}} seats at {{p_squad}} per game, and you set the seat count to the gap between your group and five.',
      ],
      [
        'Can I ask for a particular lane partner?',
        'Yes: name your lane and your Pokémon in the order chat, then ask for a complementary role, like a Defender who makes space for your Attacker.',
      ],
      [
        'Can I ask for a specific lane?',
        'Yes: name the path in the order chat, and your teammate takes the lane next to yours or the central area instead.',
      ],
      [
        'Does a teammate booking fill my whole squad?',
        'No: a duo adds one teammate, and the other seats come from your party or the normal queue. Book a Full Squad for several at once.',
      ],
    ],
  },
  closing: {
    heading: 'Ready for your next Unite ranked game?',
    text: 'Duo Pro is the Ranked tier with a Master teammate from Duoly. Agree your lane pairing before the first pick.',
  },
};
