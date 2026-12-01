import type { HubPageCopy } from '../hub-pages';

export const callOfDuty: HubPageCopy = {
  gameSlug: 'call-of-duty',
  title: 'Call of Duty Duos, Warzone Squads and Coaching | Duoly',
  description:
    'Book a Call of Duty duo, a Warzone squad fill or a coach on Duoly, {{from_lower}}. Compare Ranked Play, Resurgence and Zombies hour prices.',
  eyebrow: 'Call of Duty teammates',
  h1: 'Book a Call of Duty duo, a Warzone squad or a coach',
  lead: 'Free LFG Discords work for a casual lobby. Duoly books a reviewed Crimson or Iridescent teammate by the hour, fills a quad and sells loadout coaching when you want to learn.',
  cta: 'Book a Call of Duty teammate',
  facts: [
    'Crimson+ to Iridescent teammates',
    'Warzone, Ranked Play and Resurgence',
    'Priced per hour, your own account',
  ],
  related: ['pubg', 'apex-legends', 'fortnite', 'valorant', 'counter-strike-2'],
  intent:
    'Just after a squad for tonight, free or paid? The dedicated page sets the free Discords next to Warzone and Ranked Play sessions you can book.',
  format: {
    heading: 'What can you book for Call of Duty on Duoly?',
    text: 'A Call of Duty booking on Duoly is an hour of play, because a Warzone match has no fixed length. Share your rank first.',
  },
  services: {
    duo1: 'An hour of multiplayer Ranked Play with a Crimson player who holds lanes and plays the objective.',
    duo2: 'An hour of Warzone duos with a player who knows loadouts, rotations and when to fight.',
    duo3: 'An hour of Warzone Ranked with an Iridescent player, for when placement points count.',
    rebirth:
      'Fast Resurgence games on the small island, where respawns keep the action going.',
    zombies:
      'Round-based Zombies with someone who knows the map, the wonder weapon and the steps.',
    party:
      'Unranked multiplayer and party playlists together, with nothing at stake.',
    gg1v1:
      'A private-match gunfight against a verified Gamer Girl, rematches encouraged.',
    ggbuddy:
      'A patient Gamer Girl plays Zombies, party modes or Resurgence and explains the basics.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and keeps the mood up after a loss.',
    quads:
      'Bring a friend or two and we fill your Warzone quad with players who play for the win.',
    mp4: 'Fill your multiplayer Ranked Play team with players who know the maps and the spawns.',
    learn:
      'One live hour of Warzone with an Iridescent coach explaining every decision out loud.',
    loadout:
      'One hour on builds that suit your play, plus slide cancels, mantles and positioning.',
  },
  intros: {
    teammate:
      'Teammate prices are per hour, because a Warzone match can end in four minutes or run twenty. Rebirth Duo, Zombies Run, Party Modes and the Gamer Girl sessions hold one price for everybody. Pick the mode, because the mode decides whether the rank list on a card matters. Agree the drop before hour 1.',
    team: 'A Call of Duty fill is one order that hires several players at once, so a duo becomes a full squad. A four-player Ranked Play party may mix any ranks only while every player sits at Diamond or below, a rule from Activision read. Above that a Crimson or Iridescent player is capped at a party of 2, so the bigger lobby does not widen the gap at the top. Count the seats you actually need, because every seat is priced on its own. A trio short one player books 1 seat.',
    coaching:
      'Let the problem pick the format. Screen share runs on Discord, and no lesson from Duoly promises a rank.',
  },
  steps: {
    heading: 'How does booking a Call of Duty duo work?',
    items: [
      'Pick a service and the number of hours. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your area, rank, platform and language at checkout. Name Europe, {{rank_duo1}} and controller or keyboard, so your teammate reads the real request before accepting.',
      'Meet your teammate in the order chat. Agree a drop and a loadout plan, then add each other with your Activision ID.',
    ],
    note: 'Duoly reviews every Call of Duty teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Call of Duty session fits you?',
    intro:
      'Start with the goal, and each card names the Call of Duty session built for it.',
    picks: [
      {
        goal: 'Dropping into Warzone?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Crimson+ teammate from {{p_duo2_low}} per hour, loadouts and rotations included.',
      },
      {
        goal: 'Climbing multiplayer Ranked Play?',
        service: 'duo1',
        answer:
          'Duo Plus adds a Crimson player from {{p_duo1_low}} per hour, priced by your own rank.',
      },
      {
        goal: 'Chasing placement points?',
        service: 'duo3',
        answer:
          'Warzone Ranked adds an Iridescent player, {{p_duo3}} per hour at {{rank_duo3}}.',
      },
      {
        goal: 'Just want a laugh?',
        service: 'zombies',
        answer:
          'Zombies Run costs {{p_zombies}} per hour with someone who knows the Easter egg steps.',
      },
      {
        goal: 'Loadouts never feel right?',
        service: 'loadout',
        answer:
          'Loadouts and Movement is one hour with an Iridescent coach for {{p_loadout}}.',
      },
    ],
  },
  sections: [
    {
      heading: 'Warzone or multiplayer: which duo should you book?',
      paragraphs: [
        'Warzone and multiplayer need different teammates, so Duoly prices the two separately. Pick the mode, because the two teammates train very different habits.',
        'Warzone Ranked brings an Iridescent player for the nights when placement points decide the session. Rebirth Duo runs on the small island, where respawns keep the hour moving and a wipe is rarely the end. Zombies Run is the co-op shape, with a partner who already knows the map and the wonder weapon steps.',
      ],
    },
    {
      heading: 'What does a Call of Duty squad fill include?',
      paragraphs: [
        'A Call of Duty squad fill is one order that hires several Crimson+ players at once. A duo short two players books 2 seats, because each seat is priced on its own.',
        'Both fills start the same way. Pick the service, pick the seat count, pay once, then meet the squad in the order chat. Name your platform, your input and the drop you like, so nobody lands on the far side of the map. Voice runs on Discord or the in-game party, invites go out with your Activision ID, and nobody needs your login.',
      ],
    },
    {
      heading: 'Example evening: three Warzone duo hours',
      paragraphs: [
        'A {{rank_duo2}} player in Europe books 3 Duo Pro hours of Warzone. A Warzone duo is 2 of the 4 seats, so the other 2 come from your friends or from Squad Fill in the lobby. The order chat opens straight after payment, and the first message names the area, the platform and the goal: Europe, controller, looking for a partner who calls rotations and plays the edge of the circle.',
        'From there the evening runs on a short plan. You agree a landing spot and a contract route, voice goes on, and the invite goes out with the Activision ID. After each game you pick one adjustment, like buying back earlier instead of saving for a loadout.',
      ],
    },
    {
      heading: 'When is Call of Duty coaching the better booking?',
      paragraphs: [
        'Call of Duty coaching is the better booking when the goal is a repeatable fix. A duo teammate answers a quick question between games. A coach watches an hour of your play, names the pattern and leaves you with homework.',
        'Name the pattern you keep repeating. Call of Duty has no separate Duoly coaching page yet, so every lesson is booked from the prices above. The [Call of Duty LFG page](/games/call-of-duty/lfg) sets the free Discords beside the paid hours, and [Fortnite teammates](/games/fortnite) and [Apex Legends teammates](/games/apex-legends) cover the other battle royales.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Call of Duty sessions?',
    items: [
      [
        'Is Duoly a free Call of Duty teammate finder?',
        'Duoly is a paid marketplace with reviewed players. Discord LFG channels and the in-game friend list from Activision are the free routes, so try those first.',
      ],
      [
        'How much does a Warzone duo cost?',
        'Duo Pro is {{p_duo2}} per hour at {{rank_duo2}}, and {{p_duo2_low}} at the lowest rank. Warzone Ranked is {{p_duo3}} per hour at {{rank_duo3}}, because placement points need a stronger player.',
      ],
      [
        'How do I book a full Call of Duty quad?',
        'Warzone Quad Fill hires Crimson+ players for {{seats_quads}} seats at {{p_quads}} per hour, and Ranked 4-Stack is the multiplayer version from {{p_mp4_low}}.',
      ],
      [
        'Why per hour instead of per match?',
        'A Warzone match has no fixed length, so an hour covers the real session, however many drops it takes.',
      ],
      [
        'Do you play on my account?',
        'No: you play on your own account and add each other with your Activision ID, like before the first drop. Never send login details to anyone.',
      ],
      [
        'Can a fill cover fewer than three seats?',
        'Yes: set the seats to what you actually need, and agree roles first. Warzone Quad Fill opens at {{seats_quads}} seats and goes down to one.',
      ],
    ],
  },
  closing: {
    heading: 'Ready to drop into Warzone?',
    text: 'Agree your drop, then add each other in game.',
  },
};
