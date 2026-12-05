import type { HubPageCopy } from '../hub-pages';

export const wildRift: HubPageCopy = {
  gameSlug: 'wild-rift',
  title: 'Wild Rift Duo Partners: Ranked and Coaching | Duoly',
  description:
    'Book a Wild Rift duo partner for ranked, a full five or champion coaching on Duoly, {{from_lower}}. Compare ranked, ARAM and coaching prices.',
  eyebrow: 'Wild Rift teammates',
  h1: 'Wild Rift teammates for ranked, ARAM and coaching',
  lead: 'Discord LFG channels work for meeting a regular duo. Duoly books a reviewed Diamond, Master or Grandmaster player for your next ranked games, fills a full five and sells champion coaching.',
  cta: 'Book a Wild Rift teammate',
  facts: [
    'Diamond+ to Grandmaster+ teammates',
    'Ranked, ARAM and normal matches',
    'Voice on Discord, your own account',
  ],
  related: [
    'dota-2',
    'deadlock',
    'marvel-rivals',
    'league-of-legends',
    'teamfight-tactics',
  ],
  format: {
    heading: 'What can you book for Wild Rift on Duoly?',
    text: 'A Wild Rift booking on Duoly is one of three things: one teammate who joins your lobby on your own account, a Ranked 5-Stack fill for the seats you are missing, or a coaching game. Name your lane first.',
  },
  services: {
    duo1: 'Ranked with a Diamond player who tracks the jungler and calls dragons.',
    duo2: 'Ranked with a Master player who shot-calls fights and the next objective.',
    duo3: 'Ranked with a Grandmaster or higher player who can take over a match.',
    aram: 'ARAM with a strong teammate: random champions, one lane, nonstop fights.',
    norm: 'Normal matches to try a new champion or lane with backup.',
    gg1v1:
      'A mid lane 1v1 against a verified Gamer Girl, rematches encouraged.',
    ggbuddy:
      'A patient Gamer Girl plays with you and explains the basics as you go.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and cheers every play.',
    five: 'Fill your five with Master+ players on the lanes you need, on voice.',
    learn:
      'One live ranked game with a Master coach explaining every decision out loud.',
    champ:
      'One lesson on one champion: combos, builds, matchups and power spikes.',
  },
  intros: {
    teammate:
      'Teammate prices are per game, and the ranked tiers read your own rank, so a Sovereign lobby costs more than an Iron one. ARAM, Normal Match and the Gamer Girl sessions hold one price for everybody, because none of them move your rank. One teammate joins your lobby on your own account and takes the lane you ask for. Pick the mode, because only the ranked cards carry a rank list. Name Baron Lane, Jungle, Mid, Dragon Lane or Support in the order chat before the draft.',
    team: 'Count the seats you actually need, because a trio short two players books 2. Name the lanes, because a five wants Baron Lane, Jungle, Mid, Dragon Lane and Support covered. A duo that never finds a jungler books 3 seats and keeps the bot pairing.',
    coaching:
      'Let the problem pick the format. A player who loses the same lane matchup every game books Champion Mastery instead of a fourth ranked game. Screen share runs on Discord, the coach never logs into your account, and no lesson from Duoly promises a rank.',
  },
  steps: {
    heading: 'How does booking a Wild Rift teammate work?',
    items: [
      'Pick a service and the number of games. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your area, rank, lane and language at checkout. Name Europe, {{rank_duo2}} and Dragon Lane, so your teammate reads the real request before accepting the order.',
      'Meet your teammate in the order chat. Add each other by Riot ID and agree who plays which lane.',
    ],
    note: 'Duoly reviews every Wild Rift teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Wild Rift session fits you?',
    intro:
      'Start with the goal, and each card names the Wild Rift session built for it.',
    picks: [
      {
        goal: 'Climbing ranked this season?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Master teammate from {{p_duo2_low}} per game, priced by your own rank.',
      },
      {
        goal: 'Pushing for Grandmaster or higher?',
        service: 'duo3',
        answer:
          'Duo Apex brings a Grandmaster or higher player, {{p_duo3}} per game at {{rank_duo3}}.',
      },
      {
        goal: 'Just want quick fun games?',
        service: 'aram',
        answer:
          'ARAM costs {{p_aram}} per game at every rank, with nonstop teamfights.',
      },
      {
        goal: 'Want a full five on voice?',
        service: 'five',
        answer:
          'Ranked 5-Stack covers up to {{seats_five}} seats with Master+ players on the lanes you name.',
      },
      {
        goal: 'Learning a new main?',
        service: 'champ',
        answer:
          'Champion Mastery is one game of coaching with a Grandmaster+ coach on one champion, at {{p_champ}}.',
      },
    ],
  },
  sections: [
    {
      heading: 'Who is the teammate you queue with?',
      paragraphs: [
        'The teammate you queue with is a reviewed Wild Rift player who applied for the game and showed a rank before taking orders. Orders are not auto-assigned, because a teammate picks yours up from the queue, so the person who accepts chose your request. Tell them your rank and your lane in the order chat before the first draft.',
        'What the rank buys you is objective calls. A Master teammate tracks the enemy jungler, calls the dragon before it spawns and says when Baron is safe to start. Voice runs on Discord, so the call lands while the fight is still winnable. You keep your champions, your decisions and your account in all 3 games.',
      ],
    },
    {
      heading: 'How does a Wild Rift 5-Stack fill work?',
      paragraphs: [
        'A Ranked 5-Stack is one order that hires several players at once, so a part-full group becomes a complete five. Every seat is priced separately, so a duo short three players books 3 seats instead of 4. A pair who always lose the jungle book 1 seat and keep their own bot lane.',
        'Agree the lanes before the draft: Baron Lane, Jungle, Mid, Dragon Lane and Support. Then agree one shotcaller, because five people calling Baron on voice is how a won game gets thrown. Keep everybody on one call on Discord, and nobody ever needs your Riot login.',
      ],
    },
    {
      heading: 'Example evening: three Duo Pro games in Europe',
      paragraphs: [
        'A player at {{rank_duo2}} in Europe books 3 Duo Pro games with a Master teammate. The order chat opens straight after payment, and the first message names the area, the rank and the lane: Europe, {{rank_duo2}}, Dragon Lane, looking for a support who roams.',
        'From there the evening runs on a short plan. You agree a lane pairing and two champions each, voice goes on, and the invite goes out by Riot ID. After each game you pick one change, like grouping for the second dragon instead of farming the side lane.',
      ],
    },
    {
      heading: 'When is Wild Rift coaching the better booking?',
      paragraphs: [
        'Wild Rift coaching is the better booking when the goal is a fix you can repeat.',
        'Screen share runs on Discord, and the coach never logs into your account. Duoly reviews every Wild Rift coach before any order goes live. The nearest neighbours here are [League of Legends teammates](/games/league-of-legends) on PC and [Dota 2 teammates](/games/dota-2).',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Wild Rift sessions?',
    items: [
      [
        'Is Duoly a free Wild Rift duo finder?',
        'No: Duoly is a paid marketplace with reviewed players, so Discord LFG channels and your friends list stay the free routes to a regular duo.',
      ],
      [
        'How much does a Wild Rift teammate cost?',
        'Duo Pro is {{p_duo2}} per game at {{rank_duo2}}, from {{p_duo2_low}} at the lowest rank. Bundles of {{main}} take {{bundles}}, so 10 games cost {{p_duo2_x10}}.',
      ],
      [
        'Is this Wild Rift or League of Legends on PC?',
        'This page is Wild Rift, the mobile game, and Duoly sells [League of Legends on PC](/games/league-of-legends) separately with its own teammates and its own prices.',
      ],
      [
        'Can I choose my lane?',
        'Yes: pick Baron Lane, Jungle, Mid, Dragon Lane or Support at checkout, or leave it on Fill, and your teammate drafts around the lane you name.',
      ],
      [
        'Does my teammate play on my account?',
        'No: your teammate plays on their own account in your lobby while you play on yours, and nobody from Duoly ever asks for your Riot login.',
      ],
      [
        'Does a teammate booking fill my whole team?',
        'No: a duo adds one teammate and the other seats come from your friends or the queue, so book a Ranked 5-Stack when you want several at once.',
      ],
    ],
  },
  closing: {
    heading: 'Ready for your next Wild Rift game?',
    text: 'Pick your rank and lane, then agree the draft in the order chat.',
  },
};
