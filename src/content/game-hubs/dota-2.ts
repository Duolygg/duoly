import type { HubPageCopy } from '../hub-pages';

export const dota2: HubPageCopy = {
  gameSlug: 'dota-2',
  title: 'Dota 2 Teammates: Ranked Duos and Coaching | Duoly',
  description:
    'Book a Dota 2 teammate for ranked, a full five-stack or replay coaching on Duoly, {{from_lower}}. Compare ranked, Turbo and coaching prices.',
  eyebrow: 'Dota 2 teammates',
  h1: 'Dota 2 teammates for ranked, Turbo and coaching',
  lead: 'Party finder channels work for meeting a regular stack. Duoly books a reviewed Ancient, Divine or Immortal player for your next ranked games, fills a full five and sells replay and hero coaching.',
  cta: 'Book a Dota 2 teammate',
  facts: [
    'Ancient+ to Immortal teammates',
    'Ranked, Turbo and unranked All Pick',
    'Voice on Discord, your own account',
  ],
  related: [
    'deadlock',
    'marvel-rivals',
    'overwatch-2',
    'wild-rift',
    'league-of-legends',
  ],
  format: {
    heading: 'What can you book for Dota 2 on Duoly?',
    text: 'A Dota 2 booking on Duoly is one of three things: one teammate who joins your party on your own account, a Ranked 5-Stack fill for the seats you are missing, or coaching by the game. A trio missing two players books two seats. Name your position in the order chat so your teammate drafts around it.',
  },
  services: {
    duo1: 'Ranked with an Ancient player who lanes with you, wards and calls when to group.',
    duo2: 'Ranked with a Divine player who calls smokes, Roshan and the next tower.',
    duo3: 'Ranked with an Immortal player who can take over your hardest games.',
    turbo:
      'Turbo games of about 20 minutes, with more gold and quicker respawns.',
    unranked: 'Unranked All Pick to learn a hero or position with backup.',
    gg1v1:
      'A mid lane 1v1 against a verified Gamer Girl, rematches encouraged.',
    ggbuddy:
      'A patient Gamer Girl plays with you and explains the basics as you go.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and cheers every play.',
    party5:
      'Fill your five with Divine+ players in every position, with one shotcaller.',
    learn:
      'One live ranked game with a Divine coach explaining every decision out loud.',
    replay:
      'One lesson going through your replay: laning, farm, map moves and items.',
    hero: 'One lesson on one hero or position: matchups, builds and farming patterns.',
  },
  intros: {
    teammate:
      'Teammate prices are per game, and the ranked tiers read your own medal, so an Immortal lobby costs more than a Herald one. Turbo, Unranked All Pick and the Gamer Girl sessions hold one price for everybody, because none of them move your rank. One teammate joins your party on your own account and plays the position you ask for. Pick the mode, because only the ranked cards carry a medal list. Name carry, mid, offlane or support in the order chat before the draft.',
    team: 'Count the seats you actually need, because a trio short two players books 2. Name the positions, because a five wants carry, mid, offlane and both supports covered. A solo player who hates queueing supports books 4 seats and keeps position 1.',
    coaching:
      'Let the problem pick the format. A player who dies in the same lane every game books Replay Review instead of a fourth ranked game. Screen share runs on Discord, the coach never logs into your account, and no lesson from Duoly promises a medal.',
  },
  steps: {
    heading: 'How does booking a Dota 2 teammate work?',
    items: [
      'Pick a service and the number of games. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your region, medal, position and language at checkout. A {{rank_duo2}} player on Europe West who plays position 4 can ask for a carry partner who farms the lane while they pull and ward.',
      'Meet your teammate in the order chat. Agree the lane and the draft, then add each other on Steam and queue together.',
    ],
    note: 'Duoly reviews every Dota 2 teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Dota 2 session fits you?',
    intro:
      'Turbo is the shorter-game option, Ranked 5-Stack fills your party, and Replay Review helps you understand your own mistakes. Turbo and Unranked All Pick keep one price at every medal, while Ranked Duo Pro follows your medal. Tell your teammate which position you play, so the draft starts with complementary roles.',
    picks: [
      {
        goal: 'Climbing ranked this season?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Divine teammate from {{p_duo2_low}} per game, priced by your medal and calling the map.',
      },
      {
        goal: 'Stuck in Ancient or Divine lobbies?',
        service: 'duo3',
        answer:
          'Duo Apex brings an Immortal player who can carry fights, {{p_duo3}} per game at {{rank_duo3}}.',
      },
      {
        goal: 'Only have half an hour?',
        service: 'turbo',
        answer:
          'Turbo costs {{p_turbo}} per game, with faster gold, quicker respawns and nothing on the line.',
      },
      {
        goal: 'Want a full five on voice?',
        service: 'party5',
        answer:
          'Ranked 5-Stack covers up to {{seats_party5}} seats with Divine+ players in the positions you name.',
      },
      {
        goal: 'Losing the same way every game?',
        service: 'replay',
        answer:
          'Replay Review is one game of coaching with an Immortal coach on your own match, at {{p_replay}}.',
      },
    ],
  },
  sections: [
    {
      heading: 'Who is the teammate you queue with?',
      paragraphs: [
        'Your teammate is a reviewed Dota 2 player who showed a medal before taking orders. A teammate chooses your request from the queue. Tell them your medal and your two best heroes in the order chat before the draft.',
        'A Divine teammate calls smokes, camp stacks and Roshan attempts. A support can call a smoke while the carry finishes an item, then agree which lane to push before the party leaves vision. You keep your heroes, your decisions and your MMR in all 3 games.',
      ],
    },
    {
      heading: 'How does a Ranked 5-Stack fill work?',
      paragraphs: [
        'A Ranked 5-Stack is one order that hires several players at once, so a part-full party becomes a complete five. Every seat is priced separately, so a party short two players sets the seats to two instead of four. A solo player who only wants to play position 1 books 4 seats and keeps the carry role.',
        'Agree the positions before the draft: name who plays carry, mid and offlane, and who supports. Then agree one shotcaller, because five people calling smokes on voice is how a won game gets thrown. Keep everybody on one call on Discord from the draft to the throne, and nobody ever needs your Steam login.',
      ],
    },
    {
      heading: 'Example evening: three Duo Pro games in Europe West',
      paragraphs: [
        'A {{rank_duo2}} player in Europe West books 3 Duo Pro games with a Divine teammate. The order chat opens straight after payment, and the first message names the region, the medal and the position: Europe West, {{rank_duo2}}, position 4 support, looking for a carry who farms well.',
        'From there the evening runs on a short plan. You agree a lane and two heroes each, voice goes on, and the party invite goes out on Steam. After each game you pick one change, like smoking for the enemy jungle before the ten minute mark instead of waiting in lane.',
      ],
    },
    {
      heading: 'When is Dota 2 coaching the better booking?',
      paragraphs: [
        'Dota 2 coaching is the better booking when the goal is a fix you can repeat.',
        'Duoly reviews every coach before any order goes live, and nobody needs your Steam login. Its closest neighbours here are [Deadlock teammates](/games/deadlock) and [League of Legends teammates](/games/league-of-legends), both MOBAs with the same objective clock.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Dota 2 sessions?',
    items: [
      [
        'Is Duoly a free Dota 2 teammate finder?',
        'No: Duoly is a paid marketplace with reviewed players, so the party finder channels and your Steam friends list stay the free routes to a regular stack.',
      ],
      [
        'How much does a Dota 2 teammate cost?',
        'Duo Pro is {{p_duo2}} per game at {{rank_duo2}}, from {{p_duo2_low}} at the lowest medal. Bundles of {{main}} take {{bundles}}, so 10 games cost {{p_duo2_x10}}.',
      ],
      [
        'Can I choose my position?',
        'Yes: pick carry, mid, offlane, soft support or hard support at checkout, or leave it on Fill, and your teammate drafts around the position you name.',
      ],
      [
        'Does my teammate play on my account?',
        'No: your teammate plays on their own account in your party while you play on yours, and nobody from Duoly ever asks for your Steam login.',
      ],
      [
        'Is Turbo cheaper than ranked?',
        'Yes: Turbo is {{p_turbo}} per game at every medal because it does not move your rank, and unranked All Pick is {{p_unranked}}. Ranked prices follow your own medal.',
      ],
      [
        'Does a teammate booking fill my whole party?',
        'No: a duo adds one teammate and the other seats come from your friends or the normal queue, so book a Ranked 5-Stack when you want several at once.',
      ],
    ],
  },
  closing: {
    heading: 'Ready for your next Dota 2 game?',
    text: 'Pick your medal and position, then agree the lane and the draft in the order chat.',
  },
};
