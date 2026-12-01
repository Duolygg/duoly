import type { HubPageCopy } from '../hub-pages';

export const valorant: HubPageCopy = {
  gameSlug: 'valorant',
  title: 'Valorant Teammates, Duos and Coaching | Duoly',
  description:
    'Book a Valorant teammate, a five-stack or a coach on Duoly, {{from_lower}}. Compare Competitive, Swiftplay, Unrated and Premier prices.',
  eyebrow: 'Valorant teammates',
  h1: 'Book a Valorant teammate, a duo or a coach',
  lead: 'Free LFG Discords work for building a regular group. Duoly books a reviewed Ascendant, Immortal or Radiant teammate for your next games, fills the empty seats of a five-stack and sells coaching when you want to learn.',
  cta: 'Book a Valorant teammate',
  facts: [
    'Ascendant+, Immortal+ and Radiant teammates',
    'Competitive, Swiftplay, Unrated and Premier',
    'Your own account, voice on Discord',
  ],
  related: [
    'call-of-duty',
    'pubg',
    'apex-legends',
    'counter-strike-2',
    'rainbow-six-siege',
  ],
  intent:
    'After the LFG page? It covers the free Discord routes, what a post should say and the paid duo next to them.',
  format: {
    heading: 'What can you book for Valorant on Duoly?',
    text: 'A Valorant booking on Duoly is one of three things: a teammate who queues with you, a fill that completes your party, or a lesson by the hour. The teammate tiers are Duo Plus with an Ascendant+ player, Duo Pro with an Immortal+ player and Duo Apex with a Radiant player. Name your region and rank in the order chat before anybody hits Find Match.',
  },
  services: {
    duo1: 'Competitive with an Ascendant+ teammate who plays around your agent and trades every duel.',
    duo2: 'Competitive with an Immortal+ teammate who calls the round, the rotate and the retake.',
    duo3: 'Competitive with a Radiant teammate for Immortal lobbies and rounds that need a 1v2 held.',
    swift:
      'Swiftplay games of about 15 minutes with the full buy system and no rank at stake.',
    unrated:
      'Unrated, the full 13-round format, while you learn an agent or a second role.',
    dm: 'Deathmatch and Team Deathmatch together as an aim warm-up before you queue Competitive.',
    gg1v1:
      'A custom 1v1 duel against a verified Gamer Girl: aim maps, pistols and rematches.',
    ggbuddy:
      'A patient Gamer Girl plays Unrated or Swiftplay with you and explains the basics.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and keeps the mood up after a loss.',
    stack:
      'Competitive as a five-stack: Duoly fills the empty seats with Immortal+ players.',
    premier:
      'A Premier roster filled with Immortal+ players who run real strats on your match night.',
    learn:
      'One live Competitive game with an Immortal+ coach explaining every decision out loud.',
    vod: 'One hour on a recent match: positioning, utility and decisions, round by round.',
    aim: 'One hour on crosshair placement, peeking and counter-strafing, plus a training routine.',
  },
  intros: {
    teammate:
      'Teammate prices are per game, and Competitive follows your own rank, so a higher lobby costs more than a lower one. Swiftplay, Unrated, a Deathmatch warm-up and the Gamer Girl sessions hold one price for everybody. Pick the mode, because the mode decides whether the rank list on a card matters. Every teammate booking adds one player to your party, so the tier decides who takes that seat. Agree the agent pair in the order chat before game 1.',
    team: 'A Valorant fill is one order that hires several Immortal+ players at once, so a part-full party becomes a full five. Count the seats you actually need, because every seat is priced on its own. A trio short two players books 2 seats. One checkout opens one order chat, so the whole roster lands in the same Discord call.',
    coaching:
      'Let the problem pick the format. A player who dies on the first peek of every round books Aim and Crosshair instead of a fourth duo game. Screen share runs on Discord, the coach never logs into your account, and no lesson from Duoly promises a rank.',
  },
  steps: {
    heading: 'How does booking a Valorant teammate work?',
    items: [
      'Pick a service and the number of games. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your region, rank, main role and language at checkout. Name EU, {{rank_duo2}} and the role you want covered, so your teammate reads the real request before accepting.',
      'Meet your teammate in the order chat. Agree the agent pair and the mode, then send the party invite from the Valorant client.',
    ],
    note: 'Duoly reviews every Valorant teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Valorant session fits you?',
    intro:
      'Choose the session around the evening you have: Competitive, a short Swiftplay, a full party or time to work on a recurring mistake. Swiftplay and Unrated keep one price at every rank, while Competitive prices follow your own rank. Agree the agents and roles before either player queues.',
    picks: [
      {
        goal: 'Climbing Competitive this act?',
        service: 'duo2',
        answer:
          'Duo Pro names an Immortal+ teammate from {{p_duo2_low}} per game, priced by your rank.',
      },
      {
        goal: 'Need the empty seats of a five filled?',
        service: 'stack',
        answer:
          'Stack Fill hires Immortal+ players for the seats you are missing, from {{p_stack_low}} for {{seats_stack}} seats.',
      },
      {
        goal: 'Just want a relaxed evening?',
        service: 'swift',
        answer:
          'Swiftplay costs {{p_swift}} per game at every rank, and 5 games get {{pick5}} off.',
      },
      {
        goal: 'Short players for your Premier night?',
        service: 'premier',
        answer:
          'Premier Roster fills {{seats_premier}} seats for your weekly matches at {{p_premier}} per game.',
      },
      {
        goal: 'Want to fix one repeatable mistake?',
        service: 'vod',
        answer:
          'VOD Review is one hour with an Immortal+ coach for {{p_vod}}, round by round.',
      },
    ],
  },
  sections: [
    {
      heading: 'Who is the teammate you queue with?',
      paragraphs: [
        'The teammate you queue with is a reviewed Valorant player who applied for the game and showed a rank before taking orders. Orders are not auto-assigned: a teammate picks yours up from the queue, so the person who accepts chose your request. Nobody from Duoly ever logs into your account.',
        'What the tier buys is calm, useful comms. An Immortal+ teammate calls the rotate and names the retake plan. Voice runs on Discord, so the call lands before the push. You keep your agent, your decisions and your account in all 3 games.',
      ],
    },
    {
      heading: 'What does a Valorant five-stack booking include?',
      paragraphs: [
        'You keep your own account, your own agent and your own party leader. Every seat is priced on its own, so a trio short two players books 2 seats.',
        'Both fills start the same way. Pick the service, pick the seat count, pay once, then meet everybody in the order chat. Name the region, the agents you already cover and the night you want to play, so the roster arrives knowing what is left to fill. Voice runs on Discord, the party invite comes from the Valorant client, and nobody needs your login.',
      ],
    },
    {
      heading: 'Example evening: three Swiftplay games on EU',
      paragraphs: [
        'Swiftplay is the one to show, because the mode has no rank gate at all, so any 2 accounts on EU can queue it. The order chat opens straight after payment, and the first message names the region and the evening you want: EU, happy to play sentinel, looking for someone who entries first.',
        'From there the evening runs on a short plan. You agree who takes the entry and who holds the flank, voice goes on, and the party invite comes from the Valorant client. After each game you pick one adjustment, like smoking the far side of the site instead of the choke.',
      ],
    },
    {
      heading: 'When is Valorant coaching the better booking?',
      paragraphs: [
        'Valorant coaching is the better booking when the goal is a repeatable fix. A duo teammate answers a quick question between rounds. A coach stops the match, names the pattern and leaves you with homework.',
        'The full service list, preparation tips and lesson formats live on the [Valorant coaching page](/games/valorant/coaching). The [Valorant LFG page](/games/valorant/lfg) sets the free Discords beside the paid duo, and [Counter-Strike 2 teammates](/games/counter-strike-2) and [Rainbow Six Siege teammates](/games/rainbow-six-siege) are the other tactical shooters here.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Valorant sessions?',
    items: [
      [
        'Is Duoly a free Valorant teammate finder?',
        'Duoly is a paid marketplace with reviewed players. The VALORANT Discord and the in-game friend list from Riot Games are the free routes, so try those first.',
      ],
      [
        'How much does a Valorant duo cost?',
        'Duo Pro is {{p_duo2}} per game at {{rank_duo2}} on EU, and {{p_duo2_low}} at the lowest rank. Swiftplay is {{p_swift}}, Unrated {{p_unrated}} and a Deathmatch warm-up {{p_dm}}.',
      ],
      [
        'How do I book a full five-stack in Valorant?',
        'Stack Fill hires Immortal+ players for the empty seats of your Competitive party from {{p_stack_low}} for {{seats_stack}} seats, and Premier Roster covers a Premier night at {{p_premier}} per game.',
      ],
      [
        'Can I choose my agent and my role?',
        'Yes: name the role in the order chat and your teammate plans around the pick, like an Immortal+ initiator flashing for your duelist entry.',
      ],
      [
        'Do bundles make several games cheaper?',
        'Yes, on {{main}}: {{bundles}}, so 3 Duo Pro games cost {{p_duo2_x3}} at {{rank_duo2}}.',
      ],
      [
        'Where do I book a Valorant coach?',
        'The Valorant coaching page sells VOD Review and Aim and Crosshair by the hour, plus one live Competitive game in Play and Learn. Coaching gets no quantity or bundle discount.',
      ],
    ],
  },
  closing: {
    heading: 'Ready to queue in Valorant?',
    text: 'Duo Pro is the Competitive tier with an Immortal+ teammate from Duoly. Pick your rank and role, then agree the agent pair and the mode in the order chat.',
  },
};
