import type { HubPageCopy } from '../hub-pages';

export const rainbowSixSiege: HubPageCopy = {
  gameSlug: 'rainbow-six-siege',
  title: 'Rainbow Six Siege Coaching, Duos and Stacks | Duoly',
  description:
    'Book Rainbow Six Siege coaching, a duo or a 5-stack fill on Duoly, {{from_lower}}. Compare Ranked, Quick Match and lesson prices.',
  eyebrow: 'Rainbow Six Siege teammates',
  h1: 'Book Rainbow Six Siege coaching, a duo or a stack',
  lead: 'Free LFG Discords work for a casual five. Duoly books a reviewed Emerald, Diamond or Champion-level teammate for Ranked, fills a five and sells operator and map lessons by the hour.',
  cta: 'Book a Siege teammate',
  facts: [
    'Emerald+ to Champion teammates',
    'Ranked, Quick Match and Arcade',
    'Voice on Discord, your own account',
  ],
  related: [
    'counter-strike-2',
    'valorant',
    'call-of-duty',
    'overwatch-2',
    'marvel-rivals',
  ],
  intent:
    'Only after teammates for tonight, free or paid? The dedicated page sets the free Discords next to the paid Ranked sessions, rank by rank.',
  format: {
    heading: 'What can you book for Rainbow Six Siege on Duoly?',
    text: 'A Rainbow Six Siege booking on Duoly is a single reviewed teammate, a 5-stack fill or a coaching hour. The Ranked tiers are Duo Plus with an Emerald+ teammate, Duo Pro with a Diamond+ caller and Duo Apex with a Champion-level player. Name your data centre and rank first.',
  },
  services: {
    duo1: 'Ranked with an Emerald player who drones, calls and takes anchor or entry as needed.',
    duo2: 'Ranked with a Diamond player who calls the round: drones, rotations and defender reads.',
    duo3: 'Ranked with a Champion-level player who can win rounds alone in high lobbies.',
    quick:
      'Unranked matches to learn maps and operators with someone explaining as you play.',
    arcade:
      'Warm-up modes and arcade playlists between ranked matches, with nothing at stake.',
    gg1v1: 'A custom 1v1 against a verified Gamer Girl, one clutch at a time.',
    ggbuddy:
      'A patient Gamer Girl plays Quick Match or Arcade and explains the basics as you go.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and keeps the mood up after a loss.',
    stack:
      'Bring your friends and we fill your five with Diamond+ players who run real utility.',
    learn:
      'One live Ranked match with a Champion coach explaining every decision out loud.',
    ops: 'One hour on one attacker and one defender: gadgets, setups and exact timings.',
    maps: 'One hour on your weakest map, room by room: callouts, rotations and site setups.',
  },
  intros: {
    teammate:
      'Teammate prices are per match, and Ranked follows your own rank, so a higher lobby costs more than a lower one. Quick Match, Arcade and Deathmatch, plus the Gamer Girl sessions, hold one price for everybody, because none of them have a ladder to climb. Pick the mode, because the mode decides whether the rank list on a card matters. Agree the site setup before match 1.',
    team: 'A stack fill is one order that hires several players at once, so a part-full party becomes a real five. Count the seats you actually need, because every seat is priced on its own. Name the jobs, because a five wants a hard breach, a drone, an anchor and a roamer covered. A trio short 2 players books 2 seats.',
    coaching:
      'Let the problem pick the format. A player who loses the same site every match books the map hour instead of a fourth Ranked queue. Screen share runs on Discord, and no lesson from Duoly promises a rank, which the Player Protection rules from Ubisoft prohibit outright.',
  },
  steps: {
    heading: 'How does booking a Siege duo work?',
    items: [
      'Pick a service and the number of matches. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your data centre, rank, role and language at checkout. Name EU West, {{rank_duo2}} and whether you anchor or entry, so your teammate reads the real request first.',
      'Meet your teammate in the order chat. Agree operators and the first site, then add each other with your Ubisoft name.',
    ],
    note: 'Duoly reviews every Siege teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Rainbow Six Siege session fits you?',
    intro:
      'Start with the goal, and each card names the Siege session built for it.',
    picks: [
      {
        goal: 'Climbing Ranked this season?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Diamond+ caller from {{p_duo2_low}} per match, priced by your own rank.',
      },
      {
        goal: 'Already in Diamond lobbies?',
        service: 'duo3',
        answer:
          'Duo Apex brings a Champion-level player who can hold a site alone, {{p_duo3}} at {{rank_duo3}}.',
      },
      {
        goal: 'Still learning the maps?',
        service: 'quick',
        answer:
          'Quick Match costs {{p_quick}} per match with someone explaining callouts and setups.',
      },
      {
        goal: 'Short a player or four?',
        service: 'stack',
        answer:
          '5-Stack Fill covers up to {{seats_stack}} seats for {{p_stack}}, inside the same rank limits.',
      },
      {
        goal: 'One map ruining your rank?',
        service: 'maps',
        answer:
          'Map and Callouts is one hour with a Champion coach for {{p_maps}}, room by room.',
      },
    ],
  },
  sections: [
    {
      heading: 'Who is the teammate you queue with?',
      paragraphs: [
        'The teammate you queue with is a reviewed Siege player who applied for the game and showed a rank before taking orders. Orders are not auto-assigned: a teammate picks yours up from the queue, so the person who accepts chose your request. Nobody from Duoly ever logs into your account.',
        'What the rank buys is information. A Diamond+ teammate drones the site before the push and names the defender instead of guessing, so the callout lands while the timer still matters. Voice runs on Discord for exactly that reason. A {{main}} bundle saves more the bigger it is: {{savings}}. You keep your operator and your account in all 3 matches.',
      ],
    },
    {
      heading: 'What does a Siege 5-stack fill include?',
      paragraphs: [
        'Count the seats, because every seat is priced on its own, so a trio short 2 players books 2. Name the jobs you already cover, since a five needs a hard breach, a live drone, an anchor and a roamer. A pair with no hard breach books 3 seats and asks for a Thermite main.',
        'The fill starts like any other order. Pick the service, pick the seat count, pay once, then meet the squad in the order chat. Name your platform, your data centre and the maps you practise, so the roster arrives ready for the right setup. Voice runs on Discord, invites go out with your Ubisoft name, and nobody needs your login. The Player Protection rules from Ubisoft prohibit paying to inflate a rank, so every session here is shared playing time.',
      ],
    },
    {
      heading: 'Example evening: three Duo Pro matches on EU West',
      paragraphs: [
        'A {{rank_duo2}} player on EU West books 3 Duo Pro matches with a Diamond teammate. The order chat opens straight after payment, and the first message names the data centre, the rank and the role: EU West, {{rank_duo2}}, anchor on defence, looking for a partner who drones the site properly.',
        'From there the evening runs on a short plan. You agree two maps and a site setup for each, voice goes on, and the friend request goes out on Ubisoft Connect. After each match you pick one adjustment, like droning before the entry instead of during it.',
      ],
    },
    {
      heading: 'When is Siege coaching the better booking?',
      paragraphs: [
        'Siege coaching is the better booking when the goal is a repeatable fix. A duo teammate answers a quick question between rounds. A coach stops the clip, names the pattern and leaves you with homework.',
        'Name the round you keep losing. The full service list, preparation tips and lesson formats live on the [Rainbow Six Siege coaching page](/games/rainbow-six-siege/coaching). The [Rainbow Six Siege LFG page](/games/rainbow-six-siege/lfg) sets the free routes beside the paid ones, and [Counter-Strike 2 teammates](/games/counter-strike-2) is the other tactical shooter here.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Rainbow Six Siege sessions?',
    items: [
      [
        'Is Duoly a free Rainbow Six Siege teammate finder?',
        'Duoly is a paid marketplace with reviewed players. Discord LFG channels and the in-game friend list from Ubisoft are the free routes, so try those first.',
      ],
      [
        'How much does a Siege duo cost?',
        'Duo Pro is {{p_duo2}} per match at {{rank_duo2}}, and {{p_duo2_low}} at the lowest rank. Ten matches cost {{p_duo2_x10}} with {{pct10}} off.',
      ],
      [
        'How do I book a full Rainbow Six Siege five?',
        '5-Stack Fill hires Diamond+ players for up to {{seats_stack}} seats from {{p_stack_low}} per match, and you set the seat count to the gaps your party actually has.',
      ],
      [
        'Can I ask for a specific role?',
        'Yes: name anchor, roam or entry in the order chat, and your teammate plans the operator pool and the site setup around the request.',
      ],
      [
        'Can a stack fill cover fewer seats?',
        'Yes: set the seats to the gaps you actually have, like 2 of 4, and agree roles first. 5-Stack Fill opens at {{seats_stack}} seats.',
      ],
      [
        'Do you need my account?',
        'No: you play on your own account and add each other on Ubisoft Connect. Never send login details to anyone, including a teammate or a coach.',
      ],
    ],
  },
  closing: {
    heading: 'Ready to queue in Rainbow Six Siege?',
    text: 'Duo Pro is the Ranked tier with a Diamond+ caller from Duoly. Agree your site setup, then add each other on Ubisoft Connect.',
  },
};
