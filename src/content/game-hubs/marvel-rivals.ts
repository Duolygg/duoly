import type { HubPageCopy } from '../hub-pages';

export const marvelRivals: HubPageCopy = {
  gameSlug: 'marvel-rivals',
  title: 'Marvel Rivals Team Finder: Teammates and Coaching | Duoly',
  description:
    'Find Marvel Rivals teammates, a 6-stack or hero coaching on Duoly, {{from_lower}}. Compare Competitive, Quick Match and Team-Up prices.',
  eyebrow: 'Marvel Rivals teammates',
  h1: 'Marvel Rivals team finder: book teammates or a coach',
  lead: 'Free LFG Discords work for a casual six. Duoly books a reviewed Diamond, Grandmaster or Celestial teammate for Competitive, fills the empty seats of a six and sells hero coaching by the hour.',
  cta: 'Book a Marvel Rivals teammate',
  facts: [
    'Diamond+ to Celestial teammates',
    'Competitive, Quick Match and Team-Up',
    'Voice on Discord, your own account',
  ],
  related: [
    'overwatch-2',
    'rainbow-six-siege',
    'counter-strike-2',
    'deadlock',
    'dota-2',
  ],
  intent:
    'After the two-player page? It covers hero pairings, Team-Up abilities and prices for a pair on their own.',
  format: {
    heading: 'What can you book for Marvel Rivals on Duoly?',
    text: 'A Marvel Rivals booking on Duoly is a single reviewed teammate, a 6-stack fill or a coaching hour. The Competitive tiers are Duo Plus with a Diamond+ teammate, Duo Pro with a Grandmaster+ player and Duo Apex with a Celestial+ player. Name your platform and role first.',
  },
  services: {
    duo1: 'Competitive with a Diamond player who fills the missing role and holds fights together.',
    duo2: 'Competitive with a Grandmaster player who tracks ultimates and calls every dive.',
    duo3: 'Competitive with a Celestial or higher player who can carry fights on any role.',
    teamup:
      'Pick a hero pair with a Team-Up ability and learn to land it together.',
    quick:
      'Quick Match and Arcade: no-pressure games to try new heroes or just have fun.',
    gg1v1:
      'A custom hero duel against a verified Gamer Girl, rematches encouraged.',
    ggbuddy:
      'A patient Gamer Girl plays Quick Match or Arcade and explains the basics as you go.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and keeps the mood up after a loss.',
    six: 'Bring your friends and we fill your six with Grandmaster+ players on voice.',
    learn:
      'One live Competitive match with a Grandmaster+ coach explaining every decision.',
    hero: 'One hour on one hero: abilities, ultimate timing, positioning and matchups.',
  },
  intros: {
    teammate:
      'Teammate prices are per match, and Competitive follows your own rank, so a higher lobby costs more than a lower one. Quick Match and Arcade, Team-Up Duo and the Gamer Girl sessions hold one price for everybody. Pick the mode, because the mode decides whether the rank list on a card matters. Every teammate booking adds one player to your party, so the tier decides who takes that seat. Agree the hero pair before match 1.',
    team: 'A 6-stack fill is one order that hires several players at once, so a part-full group becomes a complete six. Count the seats you actually need, because every seat is priced on its own. Name the roles, because a Marvel Rivals six usually wants two Vanguards, two Duelists and two Strategists and the fill covers whichever of those your group is short. A trio short 3 players books 3 seats.',
    coaching:
      'Let the problem pick the format. A player who dies straight after the ultimate books the hero hour instead of a fourth Competitive match. Screen share runs on Discord, and no lesson from Duoly promises a rank.',
  },
  steps: {
    heading: 'How does booking a Marvel Rivals duo work?',
    items: [
      'Pick a service and the number of matches. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your region, rank, platform and hero pool at checkout. Name Europe, {{rank_duo2}} and two Strategists, so your teammate reads the real request before accepting.',
      'Meet your teammate in the order chat. Agree the hero pair and a Team-Up to try, then invite each other by username.',
    ],
    note: 'Duoly reviews every Marvel Rivals teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Marvel Rivals session fits you?',
    intro:
      'Choose the session around what your party needs: a ranked teammate, a specific hero pairing, a full six or a lesson on your own play. Quick Match and Arcade keep one price at every rank, while Competitive prices follow your own rank. Agree the hero pair, and check the active Team-Up panel before planning a shared ability.',
    picks: [
      {
        goal: 'Climbing Competitive this season?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Grandmaster+ teammate from {{p_duo2_low}} per match, priced by your own rank.',
      },
      {
        goal: 'Missing a Vanguard or Strategist?',
        service: 'duo1',
        answer:
          'Duo Plus fills the role your team keeps lacking with a Diamond+ player, {{p_duo1}} at {{rank_duo1}}.',
      },
      {
        goal: 'Want to land a Team-Up properly?',
        service: 'teamup',
        answer:
          'Team-Up Duo costs {{p_teamup}} per match, built around one hero pairing and its shared ability.',
      },
      {
        goal: 'Need a full six?',
        service: 'six',
        answer:
          '6-Stack Fill covers up to {{seats_six}} seats from {{p_six_low}} per match, with Grandmaster+ players on each one.',
      },
      {
        goal: 'One hero never clicking?',
        service: 'hero',
        answer:
          'Hero Coaching is one hour with a Grandmaster+ coach for {{p_hero}}.',
      },
    ],
  },
  sections: [
    {
      heading: 'Who is the teammate you queue with?',
      paragraphs: [
        'The teammate you queue with is a reviewed Marvel Rivals player who applied for the game and showed a rank before taking orders. Orders are not auto-assigned: a teammate picks yours up from the queue, so the person who accepts chose your request. Nobody from Duoly ever logs into your account.',
        'What the rank buys is fight discipline. A Grandmaster+ teammate tracks the enemy ultimates and calls the reset instead of walking in alone, so the dive lands before a cooldown returns. Voice runs on Discord for exactly that reason. You keep your hero and your account in all 3 matches.',
      ],
    },
    {
      heading: 'What does a 6-stack fill include in Marvel Rivals?',
      paragraphs: [
        'Marvel Rivals Competitive is 6v6, so the fill is how a trio or a four becomes a full team on one order. Every seat is priced on its own, so a trio short 3 players books 3 seats. A group with two Duelists and no Strategist books one seat and keeps its own front line.',
        'The fill starts like any other order. Pick the service, pick the seat count, pay once, then meet everybody in the order chat. Name the platform, the roles you already cover and the evening you want to play, so the hired players arrive knowing the gaps. Voice runs on Discord, invites go out by username, and nobody needs your login.',
      ],
    },
    {
      heading: 'Example evening: three Duo Pro matches in Europe',
      paragraphs: [
        'A {{rank_duo2}} Strategist in Europe books 3 Duo Pro matches with a Grandmaster teammate. Competitive is 6v6, so the booked teammate takes 1 of the 6 seats and the other 4 arrive from the party or the normal queue. The order chat opens straight after payment, and the first message names the region, the rank and the role: Europe, {{rank_duo2}}, Strategist, looking for a Vanguard who holds the front line.',
        'From there the evening runs on a short plan. You agree a hero pair and a Team-Up to try, voice goes on, and the invite goes out by username. After each match you pick one adjustment, like holding the ultimate for the second push instead of spending it on the first contest.',
      ],
    },
    {
      heading: 'When is Marvel Rivals coaching the better booking?',
      paragraphs: [
        'Marvel Rivals coaching is the better booking when the goal is a repeatable fix. A duo teammate answers a quick question between fights. A coach pauses the clip, names the pattern and leaves you with homework.',
        'Name the habit you keep repeating. The full lesson list lives on the [Marvel Rivals coaching page](/games/marvel-rivals/coaching), and the two-player side is covered on the [Marvel Rivals duo partner](/games/marvel-rivals/duo-partner) page. [Overwatch 2 teammates](/games/overwatch-2) and [Deadlock teammates](/games/deadlock) are the other hero shooters here.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Marvel Rivals sessions?',
    items: [
      [
        'Is Duoly a free Marvel Rivals teammate finder?',
        'Duoly is a paid marketplace with reviewed players. Discord LFG channels and the in-game friend list from NetEase Games are the free routes, so try those first.',
      ],
      [
        'How much does a Marvel Rivals duo cost?',
        'Duo Pro is {{p_duo2}} per match at {{rank_duo2}}, and {{p_duo2_low}} at the lowest rank. Ten matches cost {{p_duo2_x10}} with {{pct10}} off.',
      ],
      [
        'How do I book a full Marvel Rivals six?',
        '6-Stack Fill hires Grandmaster+ players for up to {{seats_six}} seats from {{p_six_low}} per match, and you set the seat count to the gaps your group actually has.',
      ],
      [
        'Do you pick the Team-Up heroes for me?',
        'No: agree the pair with your teammate using the current in-game Team-Up panel, like before match 1, because the pairings change between seasons.',
      ],
      [
        'Does a duo booking fill all six seats?',
        'No: a duo adds one teammate, and the other seats come from your party or the normal queue. Book a 6-Stack Fill for several at once.',
      ],
      [
        'Where do I book Marvel Rivals coaching?',
        'The Marvel Rivals coaching page sells Hero Coaching by the hour, plus one live Competitive match in Play and Learn. Coaching gets no quantity or bundle discount.',
      ],
    ],
  },
  closing: {
    heading: 'Ready to queue in Marvel Rivals?',
    text: 'Duo Pro is the Competitive tier with a Grandmaster+ teammate from Duoly. Agree your hero pair before the first queue.',
  },
};
