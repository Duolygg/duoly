import type { HubPageCopy } from '../hub-pages';

export const rocketLeague: HubPageCopy = {
  gameSlug: 'rocket-league',
  title: 'Rocket League LFG: Find a Doubles Partner | Duoly',
  description:
    'Book a Rocket League Doubles partner, a 3v3 fill or mechanics coaching on Duoly, {{from_lower}}. Compare Doubles and Standard prices.',
  eyebrow: 'Rocket League teammates',
  h1: 'Rocket League LFG: find a Doubles partner',
  lead: 'Free LFG Discords work for a casual night. Duoly books a reviewed Champion, Grand Champion or Supersonic Legend partner by the hour, fills 3v3 Standard and sells mechanics training.',
  cta: 'Book a Rocket League partner',
  facts: [
    'Champion+ to Supersonic Legend',
    'Ranked Doubles, Standard and extra modes',
    'Priced per hour, your own account',
  ],
  related: [
    'ea-sports-fc-27',
    'minecraft',
    'arc-raiders',
    'fortnite',
    'apex-legends',
  ],
  intent:
    'After the duo page? It covers rotation, boost calls and the casual modes next to Ranked Doubles.',
  format: {
    heading: 'What can you book for Rocket League on Duoly?',
    text: 'A Rocket League booking on Duoly is a single reviewed partner, a 3v3 Standard fill or a coaching game. Doubles sells by the hour, because one match runs about seven minutes. Agree kickoff positions first.',
  },
  services: {
    duo1: 'An hour of Ranked Doubles with a Champion partner who rotates instead of chasing.',
    duo2: 'An hour of Ranked Doubles with a Grand Champion who sets you up and covers back post.',
    duo3: 'An hour of high-rank Doubles with a Supersonic Legend who wins kickoffs outright.',
    casual:
      'An hour of relaxed casual matches with someone who actually passes.',
    extra:
      'An hour of Rumble, Hoops, Snow Day, Dropshot and Heatseeker. Pure fun.',
    gg1v1:
      'A 1v1 Duels series against a verified Gamer Girl, rematches encouraged.',
    ggbuddy:
      'A patient Gamer Girl plays casual or extra modes and explains the basics as you go.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and keeps the mood up after a loss.',
    three:
      'Ranked Standard with your friend and one or two Grand Champions filling the team.',
    learn:
      'One live game of Doubles with a Grand Champion coach explaining every decision.',
    mech: 'One lesson of aerials, flicks and recoveries, with training packs to keep practicing.',
  },
  intros: {
    teammate:
      'Teammate prices are per hour, because one match runs about seven minutes. Casual 3v3, Extra Modes and the Gamer Girl sessions hold one price for everybody. Pick the mode, because the mode decides whether the rank list on a card matters. Agree a boost rule before hour 1.',
    team: 'The 3v3 Standard fill is the one service priced per match, because a Standard set is shorter than a Doubles session. Count the seats you actually need, because every seat is priced on its own. Agree who takes third man, because a Standard three that all rotates forward concedes the counter. A pair short 1 player books 1 seat.',
    coaching:
      'Let the problem pick the format. A player who misses every aerial books the free play hour instead of a fourth Doubles hour. Screen share runs on Discord, and no lesson from Duoly promises a rank.',
  },
  steps: {
    heading: 'How does booking a Rocket League partner work?',
    items: [
      'Pick a service and the number of hours. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your region, rank, platform and language at checkout. Name Europe, {{rank_duo2}} and controller, so your partner reads the real request before accepting.',
      'Meet your partner in the order chat. Agree kickoff positions, a boost rule and voice, then add each other by Epic name and party up.',
    ],
    note: 'Duoly reviews every Rocket League partner before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Rocket League session fits you?',
    intro:
      'Start with the goal, and each card names the Rocket League session built for it.',
    picks: [
      {
        goal: 'Climbing Ranked Doubles?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Grand Champion from {{p_duo2_low}} per hour, priced by your own rank.',
      },
      {
        goal: 'Facing Supersonic Legend lobbies?',
        service: 'duo3',
        answer:
          'Duo Apex brings a Supersonic Legend who wins kickoffs, {{p_duo3}} per hour at {{rank_duo3}}.',
      },
      {
        goal: 'Want 3v3 Standard instead?',
        service: 'three',
        answer:
          'The Standard fill covers up to {{seats_three}} seats from {{p_three_low}}, priced per match.',
      },
      {
        goal: 'Just want a fun evening?',
        service: 'extra',
        answer:
          'Extra Modes costs {{p_extra}} per hour across Rumble, Hoops, Snow Day and Heatseeker.',
      },
      {
        goal: 'Mechanics holding you back?',
        service: 'mech',
        answer:
          'Mechanics Training is one game of coaching with a Grand Champion coach for {{p_mech}}.',
      },
    ],
  },
  sections: [
    {
      heading: 'Why is Rocket League Doubles priced by the hour?',
      paragraphs: [
        'An hour is the honest unit for Doubles, because one match runs about seven minutes. Settle one rotation habit.',
        'Agree who takes the diagonal kickoff before the first match, then agree a boost rule. A {{main}} bundle saves more the bigger it is: {{savings}}. Two players starving for boost at once loses the counter, so name one caller.',
      ],
    },
    {
      heading: 'What does a 3v3 Standard fill include?',
      paragraphs: [
        'The 3v3 Standard fill is the one Rocket League service priced per match, because a Standard set is shorter than a Doubles session. Count the seats, so a pair short 1 player books 1. A pair who always concede the counter book 1 seat and ask for a dedicated third man.',
        'The fill starts like any other order. Pick the service, pick the seat count, pay once, then meet the team in the order chat. Name your platform, your input and the rotation you want to practise, because a Doubles habit and a Standard habit are different jobs. Voice runs on Discord, invites go out from the Rocket League party menu, and nobody needs your login.',
      ],
    },
    {
      heading: 'Example evening: three Duo Pro hours in Europe',
      paragraphs: [
        'A {{rank_duo2}} player in Europe books 3 Duo Pro hours of Ranked Doubles. A booked hour realistically covers 6 or 7 Ranked Doubles matches, because one match runs about seven minutes. The order chat opens straight after payment, and the first message names the region, the rank and the goal: Europe, {{rank_duo2}}, controller, looking for a partner who shadows instead of double committing.',
        'From there the evening runs on a short plan. You agree kickoff positions and a boost rule, voice goes on, and you party up by Epic name. After each match you pick one adjustment, like holding back post 2 seconds longer before committing.',
      ],
    },
    {
      heading: 'When is Rocket League coaching the better booking?',
      paragraphs: [
        'Rocket League coaching is the better booking when the goal is a repeatable fix. A partner answers a quick question between matches. A coach drills one touch in free play and leaves you with training packs.',
        'Name the touch you keep missing. The full service list and lesson formats live on the [Rocket League coaching page](/games/rocket-league/coaching). [Fortnite teammates](/games/fortnite) and [EA SPORTS FC 27 partners](/games/ea-sports-fc-27) are the nearest neighbours here.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Rocket League sessions?',
    items: [
      [
        'Is Duoly a free Rocket League teammate finder?',
        'Duoly is a paid marketplace with reviewed players. Discord LFG channels and the in-game party menu from Psyonix are the free routes, so try those first.',
      ],
      [
        'How much does a Doubles partner cost?',
        'Duo Pro is {{p_duo2}} per hour at {{rank_duo2}}, and {{p_duo2_low}} at the lowest rank. Ten hours cost {{p_duo2_x10}} with {{pct10}} off.',
      ],
      [
        'How do I book a full Rocket League three?',
        'The 3v3 Standard fill covers up to {{seats_three}} seats from {{p_three_low}} per match with Grand Champion players, and it is priced per match.',
      ],
      [
        'Why is Doubles priced per hour?',
        'A match runs about seven minutes, so an hour prices the real session. A booked hour realistically covers 6 or 7 Ranked Doubles matches.',
      ],
      [
        'Can we play 3v3 Standard?',
        'Yes: the Standard fill adds Grand Champion players from {{p_three_low}} per match for {{seats_three}} seats, priced per match.',
      ],
      [
        'Where do I book a Rocket League coach?',
        'The Rocket League coaching page sells Mechanics Training by the game, plus one live Doubles game in Play and Learn. Coaching gets no quantity or bundle discount.',
      ],
    ],
  },
  closing: {
    heading: 'Ready for a Rocket League session?',
    text: 'Duo Pro is the Ranked Doubles hour with a Grand Champion partner from Duoly. Agree kickoffs and boost.',
  },
};
