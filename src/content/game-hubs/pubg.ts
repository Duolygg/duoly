import type { HubPageCopy } from '../hub-pages';

export const pubg: HubPageCopy = {
  gameSlug: 'pubg',
  title: 'PUBG Teammates: Ranked Squads and Coaching | Duoly',
  description:
    'Book a PUBG: Battlegrounds teammate for Ranked, a squad fill or coaching on Duoly, {{from_lower}}. Compare Ranked and Duos prices.',
  eyebrow: 'PUBG teammates',
  h1: 'PUBG teammates for Ranked, Duos and squads',
  lead: 'Discord LFG channels work for finding a regular squad. Duoly books a reviewed Diamond or Master player for your next hour of Ranked, fills your squad and sells recoil and positioning coaching.',
  cta: 'Book a PUBG teammate',
  facts: [
    'Diamond+ and Master teammates',
    'Ranked, Normal Duos and Arcade',
    'Voice on Discord, your own account',
  ],
  related: [
    'apex-legends',
    'fortnite',
    'rocket-league',
    'call-of-duty',
    'valorant',
  ],
  format: {
    heading: 'What can you book for PUBG on Duoly?',
    text: 'Duoly sells three things for PUBG: Battlegrounds: one teammate who joins your squad on your own account, a Squad Fill for the seats you are missing, and coaching. Teammate time is booked by the hour, because a match ends whenever you die or win, while coaching is priced per game. Duo Plus brings a Diamond+ player who calls the drop, Duo Pro a Master player who reads the zone, and Normal Duos a Master partner for the two-player mode. Name your perspective first.',
  },
  services: {
    duo1: 'An hour of Ranked with a Diamond player who calls drops and rotations.',
    duo2: 'An hour of Ranked with a Master player who reads the zone and picks fights.',
    duos: 'Normal Duos with a Master partner, just the two of you.',
    arcade:
      'Team Deathmatch, Intense Battle Royale and Arcade modes to warm up your spray.',
    gg1v1:
      'A custom match 1v1 against a verified Gamer Girl, rematches encouraged.',
    ggbuddy:
      'A patient Gamer Girl plays with you and explains the basics as you go.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and cheers every chicken dinner.',
    squad:
      'Fill your squad with Master players who call rotations and trade properly.',
    learn:
      'One live game of Ranked with a Master coach explaining every decision.',
    spray:
      'One lesson on spray control, attachments and where to stand in every circle.',
  },
  intros: {
    teammate:
      'Teammate prices are per hour, and the Ranked tiers read your own tier, so a Master lobby costs more than a Bronze one. Normal Duos, Arcade and TDM, plus the Gamer Girl sessions, hold one price for everybody, because none of them move your rank. One teammate joins your squad on your own account. Pick the mode, because only the Ranked cards carry a tier list. Name TPP or FPP and the drop you like in the order chat.',
    team: 'Count the seats you actually need, because a duo short two players books 2. Agree the jobs, because a four wants somebody on smokes, somebody driving and one caller. A solo player books 3 seats and keeps the drop call.',
    coaching:
      'Let the problem pick the format. A player who loses every long range fight books Recoil and Positioning instead of a fourth Ranked hour. Screen share runs on Discord, the coach never logs into your account, and no lesson from Duoly promises a tier.',
  },
  steps: {
    heading: 'How does booking a PUBG teammate work?',
    items: [
      'Pick a service and the number of hours. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your region, tier, perspective and language at checkout. Name Europe, {{rank_duo2}} and TPP, so your teammate reads the real request before accepting the order.',
      'Meet your teammate in the order chat. Add each other in the game and agree the drop before the plane leaves.',
    ],
    note: 'Duoly reviews every PUBG teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which PUBG session fits you?',
    intro:
      'Start with the goal, and each card names the PUBG session built for it.',
    picks: [
      {
        goal: 'Climbing Ranked this season?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Master teammate from {{p_duo2_low}} per hour, priced by your own tier.',
      },
      {
        goal: 'Want just the two of you?',
        service: 'duos',
        answer:
          'Normal Duos costs {{p_duos}} per hour with a Master partner and no rank on the line.',
      },
      {
        goal: 'Need a full squad tonight?',
        service: 'squad',
        answer:
          'Squad Fill covers up to {{seats_squad}} seats with Master players who call rotations.',
      },
      {
        goal: 'Only want to warm up?',
        service: 'arcade',
        answer:
          'Arcade and TDM costs {{p_arcade}} per hour: fast fights and no waiting.',
      },
      {
        goal: 'Losing every long range fight?',
        service: 'spray',
        answer:
          'Recoil and Positioning is one game of coaching with a Master coach, at {{p_spray}}.',
      },
    ],
  },
  sections: [
    {
      heading: 'Who is the teammate you drop with?',
      paragraphs: [
        'The teammate you drop with is a reviewed PUBG player who applied for the game and showed a Ranked tier before taking orders. Orders are not auto-assigned, because a teammate picks yours up from the queue, so the person who accepts chose your request. Say whether you play FPP or TPP in the order chat.',
        'What the tier buys you is zone reads. A Master teammate picks the compound before the circle closes, knows when to rotate early, and calls which squad to fight and which to leave. Voice runs on Discord, so the call lands before the blue zone does. You keep your account, your loadout and your tier across all 3 hours.',
      ],
    },
    {
      heading: 'How does a PUBG Squad Fill work?',
      paragraphs: [
        'A Squad Fill is one order that hires several players at once, so a half-empty squad becomes a full four. Every seat is priced separately, so a duo short two players books 2 seats instead of 3. A trio who always run out of smokes book 1 seat and name the job.',
        'Agree the plan before the plane: the drop, who carries the smokes and who drives. Then agree one caller, because four people calling rotations on voice is how a top ten turns into a wipe. Keep everybody on one call on Discord, and nobody ever needs your login.',
      ],
    },
    {
      heading: 'Example evening: three hours of Duo Pro in Europe',
      paragraphs: [
        'A {{rank_duo2}} player in Europe books 3 hours of Duo Pro with a Master teammate. The order chat opens straight after payment, and the first message names the region, the tier and the perspective: Europe, {{rank_duo2}}, third person squads, looking to win more late game fights.',
        'From there the evening runs on a short plan. You agree a drop and a backup, voice goes on, and the invite goes out in the game. After each match you pick one change, like rotating to the edge of the next circle before the zone moves instead of after.',
      ],
    },
    {
      heading: 'When is PUBG coaching the better booking?',
      paragraphs: [
        'PUBG coaching is the better booking when you lose fights you should win.',
        'Screen share runs on Discord, and the coach never logs into your account. Duoly reviews every PUBG coach before any order goes live. The nearest neighbours here are [Apex Legends teammates](/games/apex-legends) and [Fortnite teammates](/games/fortnite), both battle royales priced by the hour.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about PUBG sessions?',
    items: [
      [
        'Is Duoly a free PUBG squad finder?',
        'No: Duoly is a paid marketplace with reviewed players, so Discord LFG channels and your friends list stay the free routes to a regular squad.',
      ],
      [
        'How much does a PUBG teammate cost?',
        'Duo Pro is {{p_duo2}} per hour at {{rank_duo2}}, from {{p_duo2_low}} at the lowest tier. Bundles of {{main}} take {{bundles}}, so 10 hours cost {{p_duo2_x10}}.',
      ],
      [
        'Why is PUBG booked by the hour?',
        'A PUBG match ends whenever your squad is out or wins, so a per match price would suit neither side, and an hour prices the real session the same for everybody.',
      ],
      [
        'Does my teammate play on my account?',
        'No: your teammate plays on their own account in your squad while you play on yours, and nobody from Duoly ever asks for your login.',
      ],
      [
        'Can I play first person or third person?',
        'Both work: name FPP or TPP in the order chat, and your teammate queues the same perspective with you for the whole booking.',
      ],
      [
        'Does a teammate booking fill my whole squad?',
        'No: a duo adds one teammate and the other seats come from your friends or the queue, so book a Squad Fill when you want several at once.',
      ],
    ],
  },
  closing: {
    heading: 'Ready for your next drop?',
    text: 'Pick your tier and perspective, then agree the drop in the order chat.',
  },
};
