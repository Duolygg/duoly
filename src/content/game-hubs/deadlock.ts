import type { HubPageCopy } from '../hub-pages';

export const deadlock: HubPageCopy = {
  gameSlug: 'deadlock',
  title: 'Deadlock Teammates: Ranked Duos and Coaching | Duoly',
  description:
    'Book a Deadlock teammate for ranked, a full six or macro coaching on Duoly, {{from_lower}}. Compare ranked, unranked and coaching lesson prices.',
  eyebrow: 'Deadlock teammates',
  h1: 'Deadlock teammates for ranked and coaching',
  lead: 'Discord LFG channels work for meeting a regular group. Duoly books a reviewed Oracle, Phantom or Ascendant player for your next ranked matches, fills a full six and sells macro coaching.',
  cta: 'Book a Deadlock teammate',
  facts: [
    'Oracle+ to Ascendant+ teammates',
    'Ranked and unranked matches',
    'Voice on Discord, your own account',
  ],
  related: [
    'marvel-rivals',
    'overwatch-2',
    'rainbow-six-siege',
    'dota-2',
    'wild-rift',
  ],
  intent:
    'After the LFG page? It covers lane pairs, soul orbs and the Urn and Mid Boss calls a partner makes.',
  format: {
    heading: 'What can you book for Deadlock on Duoly?',
    text: 'A Deadlock booking on Duoly is one of three things: one teammate who joins your party on your own account, a 6-Stack Fill for the seats you are missing, or a coaching game. Name your heroes first.',
  },
  services: {
    duo1: 'Ranked with an Oracle player who lanes with you and secures souls.',
    duo2: 'Ranked with a Phantom player who calls Urn runs, Mid Boss and rotations.',
    duo3: 'Ranked with an Ascendant or Eternus player who wins fights on their own.',
    unranked:
      'Unranked matches to learn a new hero or the map with someone covering you.',
    gg1v1: 'A lane duel 1v1 against a verified Gamer Girl in a private lobby.',
    ggbuddy:
      'A patient Gamer Girl plays with you and explains the basics as you go.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and cheers every play.',
    six: 'Fill your six with Phantom+ players who know their heroes and lanes.',
    learn:
      'One live ranked match with a Phantom coach explaining every decision out loud.',
    macro:
      'One lesson on farming patterns, soul economy, item timings and rotations.',
  },
  intros: {
    teammate:
      'Teammate prices are per game, and the ranked tiers read your own rank, so an Eternus lobby costs more than an Initiate one. Unranked Matches and the Gamer Girl sessions hold one price for everybody, because neither moves your rank. One teammate joins your party on your own account. Pick the mode, because only the ranked cards carry a rank list. Name the lane and the two heroes you actually play in the order chat.',
    team: 'Count the seats you actually need, because a trio short three players books 3. Name the lanes and the heroes you already cover, because a six wants farm, roam and a late-game carry. A pair who never find a roamer book one seat.',
    coaching:
      'Let the problem pick the format. A player who ends every match behind on souls books Macro and Souls instead of a fourth ranked game. Screen share runs on Discord, the coach never logs into your account, and no lesson from Duoly promises a rank.',
  },
  steps: {
    heading: 'How does booking a Deadlock teammate work?',
    items: [
      'Pick a service and the number of games. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your area, rank, favourite heroes and language at checkout. Name Europe, {{rank_duo2}} and the heroes you play, so your teammate reads the real request before accepting the order.',
      'Meet your teammate in the order chat. Add each other on Steam and queue together.',
    ],
    note: 'Duoly reviews every Deadlock teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Deadlock session fits you?',
    intro:
      'Start with the goal, and each card names the Deadlock session built for it.',
    picks: [
      {
        goal: 'Climbing ranked this season?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Phantom teammate from {{p_duo2_low}} per game, priced by your own rank.',
      },
      {
        goal: 'Stuck below Ascendant?',
        service: 'duo3',
        answer:
          'Duo Apex brings an Ascendant or Eternus player, {{p_duo3}} per game at {{rank_duo3}}.',
      },
      {
        goal: 'Learning a new hero?',
        service: 'unranked',
        answer:
          'Unranked matches cost {{p_unranked}} each with backup and nothing on the line.',
      },
      {
        goal: 'Want a full six on voice?',
        service: 'six',
        answer:
          '6-Stack Fill covers up to {{seats_six}} seats with Phantom+ players on the heroes you need.',
      },
      {
        goal: 'Always behind on souls?',
        service: 'macro',
        answer:
          'Macro and Souls is one game of coaching with an Ascendant coach, at {{p_macro}}.',
      },
    ],
  },
  sections: [
    {
      heading: 'Who is the teammate you queue with?',
      paragraphs: [
        'The teammate you queue with is a reviewed Deadlock player who applied for the game and showed a rank before taking orders. Orders are not auto-assigned, because a teammate picks yours up from the queue, so the person who accepts chose your request. Tell them your rank and your two heroes in the order chat.',
        'What the rank buys you is map calls. A Phantom teammate knows when to run the Urn, when Mid Boss is safe and which lane to push next, and spends every quiet minute farming souls. Voice runs on Discord, so the call lands while the fight is still winnable. You keep your heroes, your builds and your account in all 3 games.',
      ],
    },
    {
      heading: 'How does a Deadlock 6-Stack Fill work?',
      paragraphs: [
        'A 6-Stack Fill is one order that hires several players at once, so a part-full party becomes a complete six. Every seat is priced separately, so a party short two players books 2 seats instead of 5. A four who always lack a roamer book 2 seats and keep their own lanes.',
        'Agree the heroes before the match: who takes which lane, who roams and who carries the late game. Then agree one caller, because six people calling the Patron push on voice is how a won match gets thrown. Keep everybody on one call on Discord, and nobody ever needs your Steam login.',
      ],
    },
    {
      heading: 'Example evening: three Duo Pro matches in Europe',
      paragraphs: [
        'A player at {{rank_duo2}} in Europe books 3 Duo Pro games with a Phantom teammate. The order chat opens straight after payment, and the first message names the area, the rank and the heroes: Europe, {{rank_duo2}}, Haze and Seven, looking to farm better.',
        'From there the evening runs on a short plan. You agree a lane and two heroes each, voice goes on, and the party invite goes out on Steam. After each match you pick one change, like taking the jungle camps on the way to a fight instead of walking past them.',
      ],
    },
    {
      heading: 'When is Deadlock coaching the better booking?',
      paragraphs: [
        'Deadlock coaching is the better booking when the goal is a fix you can repeat.',
        'Screen share runs on Discord, and the coach never logs into your account. Duoly reviews every Deadlock coach before any order goes live. Its closest neighbours here are [Dota 2 teammates](/games/dota-2), for the same lane and objective clock, and [Overwatch 2 teammates](/games/overwatch-2) for the hero-shooter half.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Deadlock sessions?',
    items: [
      [
        'Is Duoly a free Deadlock teammate finder?',
        'No: Duoly is a paid marketplace with reviewed players, so Discord LFG channels and your Steam friends list stay the free routes to a regular group.',
      ],
      [
        'How much does a Deadlock teammate cost?',
        'Duo Pro is {{p_duo2}} per game at {{rank_duo2}}, from {{p_duo2_low}} at the lowest rank. Bundles of {{main}} take {{bundles}}, so 10 games cost {{p_duo2_x10}}.',
      ],
      [
        'Can I ask for a specific hero or lane?',
        'Yes: name your heroes and your lane in the order chat, and your teammate picks heroes that work with yours before the first match.',
      ],
      [
        'Does my teammate play on my account?',
        'No: your teammate plays on their own account in your party while you play on yours, and nobody from Duoly ever asks for your Steam login.',
      ],
      [
        'Why is Deadlock priced per game?',
        'A Deadlock match has a clear start and end, so your teammate stays for the whole game however long it runs.',
      ],
      [
        'Does a teammate booking fill my whole party?',
        'No: a duo adds one teammate and the other seats come from your friends or the queue, so book a 6-Stack Fill when you want several at once.',
      ],
    ],
  },
  closing: {
    heading: 'Ready for your next Deadlock match?',
    text: 'Pick your rank and heroes, then agree the lanes in the order chat.',
  },
};
