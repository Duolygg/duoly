import type { HubPageCopy } from '../hub-pages';

export const apexLegends: HubPageCopy = {
  gameSlug: 'apex-legends',
  title: 'Apex Legends Duos, Trios and Coaching | Duoly',
  description:
    'Book an Apex Legends duo, a full trio or a coach on Duoly, {{from_lower}}. Compare Ranked, Duos, Trios, Mixtape and movement lesson prices.',
  eyebrow: 'Apex Legends teammates',
  h1: 'Book an Apex Legends duo, a trio or a coach',
  lead: 'Free LFG Discords work for a casual squad. Duoly books a reviewed Diamond, Master or Apex Predator teammate by the hour, fills your trio and sells a movement course when you want to learn.',
  cta: 'Book an Apex teammate',
  facts: [
    'Diamond+ to Apex Predator teammates',
    'Ranked, Duos playlist and Mixtape',
    'Priced per hour, your own account',
  ],
  related: [
    'fortnite',
    'rocket-league',
    'ea-sports-fc-27',
    'pubg',
    'call-of-duty',
  ],
  intent:
    'Want the squad-finding page? It sets the free Discords and in-game tools next to the paid Ranked sessions.',
  format: {
    heading: 'What can you book for Apex Legends on Duoly?',
    text: 'An Apex Legends booking on Duoly is an hour of play, because a battle royale match has no fixed length. The tiers are Duo Plus with a Diamond+ teammate and Duo Pro with a Master or Apex Predator who reads the ring. Share your area and rank in the order chat first.',
  },
  services: {
    duo1: 'An hour of Ranked with a Diamond player who calls drops, rotations and fights clearly.',
    duo2: 'An hour of Ranked with a Master or Predator who reads the ring and times every push.',
    duos: 'The Duos playlist: just the two of you, more fights and quicker games.',
    mix: 'An hour of Team Deathmatch, Control and Gun Run to warm up or learn a legend.',
    pubs: 'An hour of unranked battle royale to try a legend or weapon with cover.',
    gg1v1:
      'A Firing Range 1v1 against a verified Gamer Girl, rematches encouraged.',
    ggbuddy:
      'A patient Gamer Girl plays Mixtape or pubs with you and explains the basics as you go.',
    gghype:
      'A verified Gamer Girl watches your Discord stream and keeps the mood up after a loss.',
    trio: 'Two high-rank players fill your trio. You play your legend, they handle the rest.',
    learn:
      'One live hour of Ranked with a Master coach explaining every decision out loud.',
    move: 'One hour of tap strafes, slide jumps, wall bounces and positioning in the Firing Range.',
  },
  intros: {
    teammate:
      'Teammate prices are per hour, because an Apex match can end on the first ring or run to the last squad. The Duos playlist, Mixtape, Pubs and the Gamer Girl sessions hold one price for everybody. Pick the mode, because the mode decides whether the rank list on a card matters. Agree the drop spot before hour 1.',
    team: 'Decide whether you want one teammate or two, because a Ranked trio is 3 players and the Duos playlist is 2. Agree the legend classes, since a trio wants scan, cover and damage covered. A solo player books 2 seats and keeps their own legend.',
    coaching:
      'Let the problem pick the format. A player who cannot escape a bad fight books the Movement Course instead of a fourth Ranked hour. Screen share runs on Discord, and no lesson from Duoly promises a rank.',
  },
  steps: {
    heading: 'How does booking an Apex Legends duo work?',
    items: [
      'Pick a service and the number of hours. Bundle and quantity discounts come off at checkout by themselves.',
      'Add your area, rank, platform and language at checkout. Name Europe, {{rank_duo2}} and your legend pool, so your teammate reads the real request before accepting.',
      'Meet your teammate in the order chat. Agree a drop spot and a backup, then invite each other with your EA ID.',
    ],
    note: 'Duoly reviews every Apex teammate before any order goes live. See the [payment and refund terms](/terms), read the [privacy policy](/privacy) for what gets stored, or [contact support](/contact) any time.',
  },
  decide: {
    heading: 'Which Apex Legends session fits you?',
    intro:
      'Start with the goal, and each card names the Apex session built for it.',
    picks: [
      {
        goal: 'Climbing Ranked this split?',
        service: 'duo2',
        answer:
          'Duo Pro adds a Master or Predator teammate from {{p_duo2_low}} per hour, priced by your own rank.',
      },
      {
        goal: 'Tired of a third random?',
        service: 'duos',
        answer:
          'The Duos playlist costs {{p_duos}} per hour for the two of you, with quicker games.',
      },
      {
        goal: 'Learning a new legend?',
        service: 'pubs',
        answer:
          'Pubs and Legend Practice is unranked battle royale at {{p_pubs}} per hour, with cover.',
      },
      {
        goal: 'Want a full trio?',
        service: 'trio',
        answer:
          'Full Trio hires {{seats_trio}} Master+ players from {{p_trio_low}} per hour, so a solo queue becomes a trio.',
      },
      {
        goal: 'Movement holding you back?',
        service: 'move',
        answer:
          'The Movement Course is one Firing Range hour with a Master coach for {{p_move}}.',
      },
    ],
  },
  sections: [
    {
      heading: 'Who is the teammate you queue with?',
      paragraphs: [
        'The teammate you queue with is a reviewed Apex player who applied for the game and showed a rank before taking orders. Orders are not auto-assigned: a teammate picks yours up from the queue, so the person who accepts chose your request. Nobody from Duoly ever logs into your account.',
        'What the rank buys is a squad that moves together. A Master teammate calls the drop and the first rotation instead of chasing a fight across two zones. Voice runs on Discord, so a knocked call lands before the push. You keep your legend and your account in all 3 hours.',
      ],
    },
    {
      heading: 'What does a Full Trio booking include in Apex?',
      paragraphs: [
        'Apex Ranked plays in squads of 3, so two hired seats is the whole rest of your squad. Agree the legend classes, because a trio wants scan, ground control and damage. A Recon main books both seats and asks for a Controller and a Support legend.',
        'Voice runs on Discord, invites go out with your EA ID, and nobody needs your login.',
      ],
    },
    {
      heading: 'Example evening: three Duo Pro hours in Europe',
      paragraphs: [
        'A {{rank_duo2}} player in Europe books 3 Duo Pro hours of Ranked with a Master teammate. The order chat opens straight after payment, and the first message names the area, the rank and the legend pool: Europe, {{rank_duo2}}, Bloodhound or Bangalore, looking for a partner who scans before the push.',
        'From there the evening runs on a short plan. You agree a drop spot and a backup, voice goes on, and the invite goes out with the EA ID. After each game you pick one adjustment, like rotating a zone earlier instead of holding the edge.',
      ],
    },
    {
      heading: 'When is Apex coaching the better booking?',
      paragraphs: [
        'Apex coaching is the better booking when the goal is a repeatable fix. A duo teammate answers a quick question between games. A coach drills one skill in the Firing Range and leaves you with homework.',
        'Name the fight you keep losing. The full service list, preparation tips and lesson formats live on the [Apex Legends coaching page](/games/apex-legends/coaching). The [Apex Legends LFG page](/games/apex-legends/lfg) sets the free Discords beside the paid hours, and [Fortnite teammates](/games/fortnite) and [PUBG teammates](/games/pubg) cover the other two battle royales Duoly sells.',
      ],
    },
  ],
  faq: {
    heading: 'What do players ask about Apex Legends sessions?',
    items: [
      [
        'Is Duoly a free Apex Legends teammate finder?',
        'Duoly is a paid marketplace with reviewed players. Discord LFG channels and the in-game social features from Respawn Entertainment are the free routes, so try those first.',
      ],
      [
        'How much does an Apex duo cost?',
        'Duo Pro is {{p_duo2}} per hour at {{rank_duo2}}, and {{p_duo2_low}} at the lowest rank. Ten hours cost {{p_duo2_x10}} with {{pct10}} off.',
      ],
      [
        'How do I book a full Apex Legends trio?',
        'Full Trio hires {{seats_trio}} Master+ players from {{p_trio_low}} per hour, so a solo queue becomes a real trio on one order and one order chat.',
      ],
      [
        'Why per hour instead of per match?',
        'A battle royale match has no fixed length, so an hour covers the real session. One booked hour usually covers several Ranked games with the same teammate.',
      ],
      [
        'Can we play the Duos playlist instead of trios?',
        'Yes: the Duos playlist is its own service at {{p_duos}} per hour, with shorter games and more fights for each booked hour.',
      ],
      [
        'Where do I book an Apex Legends coach?',
        'The Apex Legends coaching page sells the Firing Range Movement Course by the hour, plus one live Ranked hour in Play and Learn. Coaching gets no quantity or bundle discount.',
      ],
    ],
  },
  closing: {
    heading: 'Ready to drop into Apex Legends?',
    text: 'Duo Pro is the Ranked tier with a Master or Predator teammate from Duoly. Agree your drop, then invite each other in game.',
  },
};
