// Coaching page copy. **Bold** marks service names (rendered by src/components/seo/rich.ts).
export interface Lesson {
  title: string;
  h1: string;
  lead: string;
  format: string;
  /** Intro above the price cards: what the unit buys, in this game's terms. */
  prices: string;
  /** The three booking steps shown above the booking answer. */
  steps: [string, string, string];
  /** The booking answer under the steps, written for this game. */
  booking: string;
  sections: { heading: string; paragraphs: string[] }[];
  prepare: string;
  faq: [string, string][];
  /** Page-specific section headings; the template's questions apply when unset. */
  headings?: { cover?: string; book?: string; prepare?: string; faq?: string };
  /** Outside sources the copy relies on, listed under the FAQ. */
  sources?: { label: string; href: string }[];
  /** The day the sources were read, shown with the list. */
  sourcesChecked?: string;
}
export const lessons: Record<string, Lesson> = {
  valorant: {
    title: 'Valorant Coaching, VOD Review and Aim Training | Duoly',
    h1: 'Valorant coaching with a focused practice plan',
    lead: 'Book a Valorant coach for live Play and Learn, a round-by-round VOD review or an aim lesson. Work on one repeatable decision before adding more drills.',
    format:
      'Decide where your rounds fall apart. A lost opening duel can mean a crosshair trailing the angle, a flash landing late or nobody close enough to trade. Bring the agent you actually queue, and include eco rounds as well as full buys. A Sheriff with light shields costs 1200, so the plan for an eco differs from a rifle round with full utility. Every lesson runs on your own Riot account over voice and screen share.',
    prices:
      'Play and Learn is sold per game: one live Competitive match beside an Immortal+ coach.',
    steps: [
      'Pick the format for the problem: a live game, an hour of VOD Review or an hour on aim.',
      'Pay once at checkout. Every format costs the same, so choose by the problem.',
      'Meet your coach in the order chat and start on Discord.',
    ],
    booking:
      'A Valorant booking is a single checkout for one lesson, so check whether the format is sold per game or by the hour before paying. The order chat is where a lesson gets set up properly: send your region, your agent pool and the round you want to open with. A line saying you lose B site retakes on Ascent saves ten minutes of guessing. Send your Riot ID and your current rank too, so the coach arrives knowing which lobbies you actually queue into. Keep your login private and a coach from Duoly never needs a password, only a call on Discord.',
    sections: [
      {
        heading: 'Why does a missed shot often start before the peek?',
        paragraphs: [
          'A missed shot is usually the last step of a bad route into a fight. Check the route before touching the sensitivity. On attack, a duelist needs a teammate close enough to trade, an initiator needs utility timed to the entry, and a controller needs smokes on the sightlines the entry has to cross. Sentinels get a different question: flank information, and the cost of a rotation that starts late.',
          'Bring an agent you actually queue. A Sova player can check whether the drone cleared the angle the entry player needed, and an Omen player can compare a smoke placed too early with a smoke landing as teammates take space. Half-time comes after round 12. A habit fixed on attack therefore pays again on defense, and Riot Games keeps rotating maps every season. An Immortal+ coach from Duoly ties every point to your own recording over screen share.',
        ],
      },
      {
        heading: 'Example round: what makes an entry untradeable?',
        paragraphs: [
          'An untradeable entry is a peek with no teammate ready to answer the kill. The entry player turns a corner while the second player is still behind a smoke. Pause the recording a second before the peek and ask three things: what information was available, which angle the second player could see, and whether utility was about to expire. Moving together or waiting for the flash usually beats a harder shot.',
          'For practice, mark the first contact of 5 rounds in your next recording. Note whether a teammate could trade. Check whether the crosshair sat at head height before the opponent appeared. Compare each moment with the round result. A Competitive match is a race to 13. Replaying one peek 3 times usually settles whether the route or the shot was the problem, and an Immortal+ coach from Duoly adapts the exercise to your role and agent, reviewing clips over screen share. Want the playing side instead? [Valorant teammates](/games/valorant) lists every teammate service and the free routes beside them.',
        ],
      },
    ],
    prepare:
      'Preparation for Valorant coaching is a short checklist, and ten minutes before the call is enough. For VOD Review, bring a full match recording with the HUD and audio intact. Add two timestamps where the round felt unclear, like a peek you could not explain and a rotation that arrived late. A close game teaches more than a highlight reel, so pick the match that ended 13-11. Note the patch as well, because Riot Games keeps adjusting agent utility every season. For Aim and Crosshair, keep your usual sensitivity and crosshair so the coach sees real habits. For Play and Learn, send your current rank and the mode you want, because an Immortal+ coach plays the game beside you and explains every decision out loud. Test voice and screen share, then hide private notifications. Never send login details to anyone, including a coach from Duoly. Write one line naming the habit you want changed by the end of the hour.',
    faq: [
      [
        'Which lesson should I pick?',
        'Three Valorant lessons are open, and the problem picks the lesson. VOD Review is the choice for players who already know which rounds go wrong, because an hour of pausing beats another live match. Aim and Crosshair suits a crosshair or peeking problem. Play and Learn is for applying a plan during a Competitive game.',
      ],
      [
        'How much does it cost?',
        'A Valorant lesson from Duoly costs {amount:learn}, whichever format you book. Play and Learn is billed per game, while VOD Review and Aim and Crosshair are billed per hour, so a second hour of review costs the same as the first.',
      ],
      [
        'Do I need a recording?',
        'Bring a full recent match for VOD Review, with the HUD and audio intact. Mark a round where utility felt wasted and a duel you cannot explain. Aim and Crosshair and live Play and Learn need no recording at all.',
      ],
      [
        'Can I work on just one agent?',
        'Yes, and a narrow goal works better. Name Omen smoke timing or clearing space with Sova, then share the clip over screen share.',
      ],
    ],
  },
  'league-of-legends': {
    title: 'League of Legends Coaching and VOD Review | Duoly',
    h1: 'League of Legends coaching for your next practice goal',
    lead: 'Choose LoL coaching for lane decisions, champion mastery or a review of your own match. Build a practice goal you can recognize in your next game.',
    format:
      'Bring the role and champion pool you actually queue. A mid laner who keeps dying after the first recall usually needs wave control and jungle tracking. Each outer turret carries 5 plates. Fixing the first ten minutes therefore changes the rest of the game. Every lesson runs on your own Riot account over voice and screen share.',
    prices:
      'Your rank does not change the price, and you pay once at checkout.',
    steps: [
      'Pick the format for the problem: a live ranked game, an hour of VOD Review or an hour on one champion.',
      'Pay once at checkout. Every format costs the same, so choose by the problem.',
      'Meet your coach in the order chat and start on Discord.',
    ],
    booking:
      'A League of Legends booking is a single checkout for one lesson, so check whether the format is sold per game or by the hour before paying. The order chat is where a lesson gets set up properly: send your server, your role and the replay you want opened. A line saying the Renekton matchup keeps going wrong as Camille saves ten minutes of guessing. Send your Riot ID and your division too, so a Master+ coach knows which lobbies to expect and a Grandmaster+ coach can open the right replay. Keep your login private and a coach from Duoly never needs a password, only a call on Discord.',
    sections: [
      {
        heading: 'Why does wave state decide a lane trade?',
        paragraphs: [
          'Wave state is the position and size of the minion waves, and wave state sets the price of a trade. Read the wave before pressing a button. With a large enemy wave arriving, a long trade costs health, experience and a safe recall. With your own wave about to crash, staying for one more plate costs a clean reset. Plates stop dropping at 14:00. Until then a Grandmaster+ coach from Duoly can price every trade in gold.',
          'Jungle and support lessons need different evidence. A jungler can bring camp sequencing and lane priority, while a support can bring the vision route that went down before a fight. A bot lane review often focuses on spacing with your support and the timing of a shared recall, watched over screen share. Name the patch, because Riot Games keeps moving gold and objective values every season.',
        ],
      },
      {
        heading: 'Example lane review: what makes a recall expensive?',
        paragraphs: [
          'An expensive recall is a reset that gives away minions, experience or tower plates. A mid laner recalls while the wave stops just outside the enemy tower. The opponent holds the wave, and the returning laner walks forward for experience. Ask whether the wave could have been crashed fully. Ask whether the enemy jungler was visible on the map. Compare the item bought with the minions and plates likely to be lost.',
          'A take-home exercise is to label your first 3 recalls in the next game. Use three labels: wave crashed, wave rolling toward you, or wave held away from you. Add the information available before pressing B. Replaying the same recall 3 times usually ends the argument. A recall at 13:30 is a different decision from a recall at 15:00. Plates make the early reset more expensive, and a Grandmaster+ coach from Duoly adapts the task to your matchup, watching the replay over screen share. Want the playing side instead? [League of Legends teammates](/games/league-of-legends) lists every teammate service, from ARAM to ranked duo.',
        ],
      },
    ],
    prepare:
      'Preparation for League of Legends coaching is one replay and one honest question about your role. For VOD Review, bring a recent full replay with the patch and the role you played. Pick a loss where decisions were still open, like a recall you regret and a fight you joined late. A game lost by a small margin teaches more than a 15-minute surrender. Riot Games ships a new patch every two weeks, so name the patch you played. For Champion Mastery, name one champion and the matchups that keep going wrong. For Play and Learn, send your server and your division, because a Master+ coach plays the live ranked game beside you and explains every decision out loud. Test voice and screen share, then hide private chat and notifications. Stay on your own Riot account and never send login details, including to a coach from Duoly. Write the one decision you want to make differently in your next ranked game.',
    faq: [
      [
        'Which lesson should I pick?',
        'Three League of Legends lessons are open, and the problem picks the lesson. VOD Review is the choice for wave management, jungle tracking and map decisions. Champion Mastery is an hour on one champion and the matchups around the champion. Play and Learn is for making the calls during a live ranked game.',
      ],
      [
        'How much does it cost?',
        'A League of Legends lesson from Duoly costs {amount:learn}, whichever format you book. Play and Learn is billed per game, while VOD Review and Champion Mastery are billed per hour with a Grandmaster+ coach, so a second hour costs the same as the first.',
      ],
      [
        'What replay should I bring?',
        'Bring a close game, win or loss, with the patch and the role noted. Mark two moments you cannot explain, like a recall that cost plates or a jungle rotation that arrived late.',
      ],
      [
        'Can I focus on one matchup?',
        'Yes. Book Champion Mastery, name the lane opponent and explain where the wave gets away from you, then share the replay over screen share.',
      ],
    ],
  },
  'rocket-league': {
    title: 'Rocket League Coaching and Mechanics Training | Duoly',
    h1: 'Rocket League coaching for decisions and mechanics',
    lead: 'Book Rocket League coaching for live Doubles or a mechanics lesson. Turn a replay problem into a drill you can repeat in free play.',
    format:
      'One Rocket League match runs about seven minutes, so a booked hour usually covers 6 or 7 Doubles matches. **Mechanics Training** is an hour on aerials, flicks and recoveries, ending with training packs you keep. Decide whether the problem is the execution or the decision before the touch. Missing an aerial after a clean approach is a mechanics question, while jumping for a ball your partner already covered is a rotation question. Boost settles a lot of the argument: a big pad refills the tank to 100, and small pads give 12. Both formats run on your own account over voice and screen share.',
    prices:
      'Play and Learn runs inside live Doubles, so the coach reacts to real kickoffs, challenges and recoveries. Mechanics Training runs in free play, where one touch can be repeated 20 times with no match on the line. A player who keeps ball-chasing learns more from live Doubles than from another aerial drill.',
    steps: [
      'Pick the hour that matches the problem: live Doubles or mechanics in free play.',
      'Pay once at checkout. Both hours cost the same, so choose by the problem.',
      'Meet your Grand Champion coach in the order chat and start on Discord.',
    ],
    booking:
      'A Rocket League booking is a single checkout for one hour, so decide first whether the hour belongs in a live queue or in training. The order chat is where an hour gets set up properly: send your platform, your input, your usual playlist and a replay showing how a goal was conceded. The touch before a double commit explains more than the shot that beat the keeper. Keep your camera and sensitivity settings unchanged, because a coach has to see real habits. Keep your login private and invite the coach from your own account. A Grand Champion coach from Duoly never needs a password, only a call on Discord.',
    sections: [
      {
        heading: 'How should the second player read a Doubles attack?',
        paragraphs: [
          'A good second-player position is a place to pressure the next touch while still covering a dangerous clear. Watch whether your partner can recover after the challenge. A rebound above the opposing net looks inviting while both defenders are already moving toward the ball. Pause the replay before the commit and name the worst likely clear. Five small pads add up to 60. Driving the pad line often beats crossing the field for a big pad.',
          'Keep enough boost for the drive back toward your own net. Comparing a few replays over screen share shows whether the same commitment keeps leaving you stranded. Judge the decision on the information available before the touch. A Grand Champion coach from Duoly can replay the same ten seconds 3 times until the read becomes obvious.',
        ],
      },
      {
        heading: 'How can you practice recovering after a tempting rebound?',
        paragraphs: [
          'A controlled recovery is a landing and a route back into the play after an aerial or a challenge. Choose a replay where a missed rebound left the net open. Pause as your partner shoots and compare your boost with the distance to the next safe position. Name where a losing challenge would send the ball. A standard Doubles clock runs 5:00. Overtime removes the clock, so a bad landing can decide the whole match.',
          'Practice a simple aerial, land on the wheels and steer toward a useful route. Ask the coach to tie the drill to the replay, since a pack repeated 10 times at a controlled speed beats five attempts at full speed. Keep the first version slow enough to control the landing before adding height, speed or a harder angle. A Grand Champion coach from Duoly watches the attempts over screen share. Want the playing side instead? [Rocket League teammates](/games/rocket-league) lists every service, from a Doubles hour to the 3v3 Standard fill.',
        ],
      },
    ],
    prepare:
      'Preparation for Rocket League coaching is one replay, two timestamps and one practice question. Save a close Doubles match showing the approach to a conceded goal. Mark the two moments that matter, like the touch before a double commit and the recovery that never happened. Share your platform, input, region and usual playlist before the hour starts. Keep familiar camera and sensitivity settings. Test voice and screen share, then hide private notifications. Name your rank and the playlist you queue, so a Grand Champion coach from Duoly can pitch the drills at the right level for the 2026 season. Agree on the goal before loading into a drill or a queue. Keep account access private and send the invite from your own account. Repeat the chosen exercise at a controlled pace so the coach sees a habit.',
    faq: [
      [
        'Which lesson should I pick?',
        'Two Rocket League lessons are open, and the replay usually decides. Mechanics Training is the hour for aerials, flicks and recoveries. Play and Learn is the hour for Doubles rotation, boost management and knowing when to challenge. If the answer is unclear, bring the replay of a conceded goal.',
      ],
      [
        'How much does it cost?',
        'Either Rocket League format from Duoly costs {amount:learn}. Both are hourly, and talking a play through is part of the hour, so a live session has no fixed match count. A second hour costs the same as the first.',
      ],
      [
        'Should I change my settings first?',
        'Keep your usual camera and sensitivity so the coach sees real habits. Share your platform, input and playlist, then bring a close Doubles replay with the touches before a double commit.',
      ],
      [
        'Will I have something to practice afterward?',
        'Yes. Mechanics Training ends with training packs for aerials, flicks and recoveries, and the coach ties one drill to your replay over screen share.',
      ],
    ],
  },
  fortnite: {
    title: 'Fortnite Coaching for Builds, Edits and Decisions | Duoly',
    h1: 'Fortnite coaching for your next practice goal',
    lead: 'Choose a Fortnite coach for live learning or Creative build and edit practice. Set the mode and input first so the lesson fits the fights you play.',
    format:
      'A battle royale game has no fixed length, so a booked hour usually covers 3 or 4 Ranked games. **Build and Edit Course** is an hour in Creative on piece control, edits and box fights. Say whether you play Builds or Zero Build, and whether you use controller or keyboard. A fast edit still exposes your whole character when the wall opens from the wrong position. A finished wood wall holds 150, and brick and metal take longer to reach full strength, so the material decides how much time an edit costs. Both formats run on your own account over voice and screen share.',
    prices:
      'Play and Learn runs inside live Ranked, so the coach reads the storm and the rotation. The Build and Edit Course runs in Creative, where one box fight can be rerun 20 times. A Zero Build player gets everything from a live rotation lesson and nothing from edit drills.',
    steps: [
      'Pick the hour that matches the mode: live Ranked or Creative build and edit practice.',
      'Pay once at checkout. Both hours cost the same, so choose by the problem.',
      'Meet your coach in the order chat and start on Discord.',
    ],
    booking:
      'A Fortnite booking is a single checkout for one hour, so name the mode and the input before paying. The order chat is where an hour gets set up properly: send your region, your platform, your binds and a clip of a fight you lost. The seconds before a lost box fight show the setup and the recovery, which a kill cam never does. A Battle Royale lobby holds 100, so most of a match is rotation. Send your rank as well, because the lobby follows the highest rank in the party. Keep your login private and a coach from Duoly never needs a password, only a call on Discord.',
    sections: [
      {
        heading: 'How do you make an edit safer before adding speed?',
        paragraphs: [
          'A safer edit is an opening that gives you a shot while limiting the angle the opponent gets back. Check piece ownership and your position before opening the wall. Standing too close to the middle exposes your whole character even when the edit is fast. Choose one protected peek and name two things out loud: the angle you open and the route back behind cover.',
          'Open the same wall 20 times from the same position before adding speed, then reset after the shot and get back behind cover. Keep the same input and sensitivity while the coach watches the setup over screen share. Ask an Unreal coach from Duoly to judge the setup and the recovery alongside the edit, since a clean edit into an open angle still loses the fight. Zero Build players should take the live hour and work on cover, rotations and fight selection instead.',
        ],
      },
      {
        heading: 'How can you practice an edit, shot and reset together?',
        paragraphs: [
          'An edit and reset drill is a controlled sequence of opening a shot, firing and returning behind cover. Start inside a box with a wall you own. Choose an opening that keeps most of your character protected from a target directly ahead. Check your position before touching the edit. Repeat the sequence until the reset feels controlled, usually around 10. Then move the target angle and ask whether the same opening still works.',
          'Ask the coach to match the drill to your controller or keyboard, because a keyboard setup can hide a bind problem a controller player never has. Count controlled returns to cover before trying to go faster. A short clip of a lost fight ties the Creative drill to a decision you recognize, and an Unreal coach from Duoly can compare the clip with the drill over screen share. Want the playing side instead? [Fortnite teammates](/games/fortnite) lists every teammate service and the free Fill button beside them.',
        ],
      },
    ],
    prepare:
      'Preparation for Fortnite coaching is a clear mode, your input and one clip of a repeatable problem. Share your region, platform and experience before the hour starts. Bring the seconds before a lost box fight, like the setup you built and the recovery that never came. Name whether the goal belongs in Creative or in live Ranked. Keep familiar settings and binds so the coach sees your usual execution. Epic Games changes the loot pool and the map every season, so name the 2026 season you are playing. Test voice and screen share, then hide private notifications. Load the right mode before the call and keep your account under your own control. Never send login details to anyone, including a coach from Duoly. Practice a simple edit and reset at a controlled speed before trying to go faster.',
    faq: [
      [
        'Which lesson should I pick?',
        'Two Fortnite lessons are open, and the mode usually decides. Build and Edit Course is the hour for box fights, piece control and edits in Creative. Play and Learn is the hour for Ranked decisions, including zone rotations and fight selection. A Zero Build player belongs in the live hour, because there is no edit to drill.',
      ],
      [
        'How much does it cost?',
        'Either Fortnite format from Duoly costs {amount:learn}. Both are hourly, so pick the mode and the input you actually play before booking. A second hour costs the same as the first.',
      ],
      [
        'Can I take a lesson on controller?',
        'Yes. Share your controller or keyboard setup so the coach can match the drills to your input. Keep your usual binds and sensitivity, then bring a clip of a lost box fight to show whether the problem starts with positioning or the edit.',
      ],
      [
        'What if I only play Zero Build?',
        'Take Play and Learn and say so at booking. Bring a question about cover, zone rotations or when to leave a fight, then share the clip over screen share.',
      ],
    ],
  },
  'teamfight-tactics': {
    title: 'TFT Coaching and Teamfight Tactics Econ Review | Duoly',
    h1: 'TFT coaching for economy and decisions',
    lead: 'Book TFT coaching to review when you level, roll and commit to a board. Build a decision process that adapts when the shop does not cooperate.',
    format:
      'Bring a full recording with the shop, bench, items and augment choices visible, because a final-board screenshot hides every decision that spent your gold or health. A reroll comp can fall behind if you spend too early, hold the wrong pairs or contest another board. Interest pays 10% of the gold you hold at the end of a round, capped at 5 gold, so a bank above 50 gold earns nothing extra. A greedy save and a weak board therefore rarely survive together. Note the set and patch, since unit costs, traits and viable boards change. The hour runs over voice and screen share, with time to pause, compare lines and rebuild the spending plan.',
    prices:
      'A full Teamfight Tactics game takes over half an hour to play and far longer to understand, and the hour buys the pauses at stage transitions, where gold, health and level get decided. A fourth place with a clean econ plan teaches more than a first place handed over by a lucky augment.',
    steps: [
      'Pick the game you want opened and record the full match, not the final board.',
      'Pay once at checkout and the hour is yours.',
      'Meet your Master+ coach in the order chat and start on Discord.',
    ],
    booking:
      'Set up the review in order: send a full recording, name the set and patch, then mark two spending timestamps. Your Master+ coach from Duoly needs the shop as it looked before the gold was spent. A stage 3 roll-down with pairs on the bench shows the upgrades you could buy against the level you could save for. Note the health, gold and next opponent at each timestamp, then agree a start time in the order chat and test screen share before the call. Keep your login private: the review needs a recording, never your password.',
    sections: [
      {
        heading: 'How should you connect gold to board strength?',
        paragraphs: [
          'Economy management is a trade between future buying power and the health a weak board gives away now. Before spending: check health and likely opponents, identify upgrades from your bench pairs and items, then set a spending limit. Interest pays 10% of the gold you hold at the end of a round, capped at 5 gold. So 49 gold earns 4 interest, 50 gold earns 5 and 90 gold still earns 5. That does not automatically make rolling correct: compare a useful upgrade with the cost of your next level.',
          'Compare the shop before spending with the fight that followed over screen share. Bring the set and patch, since Riot Games changes units, traits and costs. A Master+ coach from Duoly reviews the information you had before the shop refreshed. Leave with a reason to save or spend that does not depend on knowing the final placement.',
        ],
      },
      {
        heading: 'How do you review a decision to roll or level?',
        paragraphs: [
          'A roll or level review is a comparison of available upgrades and the health cost of waiting. Pause at a stage transition before gold is spent, then record your health, level and bench pairs. A weak front line holding pairs may need upgrades before the next fight, while a stable board may benefit more from saving for another unit slot. Compare the upgrades available at level 7 with the plan for level 8.',
          'Review the options over screen share, with the next opponents and unassigned items visible. Watch the fight before deciding whether the board needed damage, a front line or another level. Name the 2026 set, because the units and traits in the shop change with every set. Ask your Master+ coach from Duoly to explain a spending rule you can apply before seeing the next shop. For live help instead, [Teamfight Tactics partners](/games/teamfight-tactics) includes the separate Board Coach service sold per game.',
        ],
      },
    ],
    prepare:
      'Preparation for Teamfight Tactics coaching is one full recording with the shop, bench, items and augment choices visible. Note the current set and patch before sending the link. A final-board screenshot hides the shop before a roll-down, so send the recording before and after that decision. Choose two spending moments and write the reason for each, like a roll-down at stage 3 and a level decision at stage 4. Riot Games reshuffles units, traits and augments with every set, so name the 2026 set you played. Keep the game audio and the shop visible in the recording. Test voice and screen share, then hide private notifications. Keep your account under your own control and never send login details, including to a Master+ coach from Duoly. Track gold, health and level at every stage transition, and note the interest, which pays 10% of held gold up to 5 gold a round.',
    faq: [
      [
        'Which lesson should I pick?',
        'Comp and Econ Review is the one Teamfight Tactics lesson from Duoly, and the hour follows your composition, gold and spending choices through a full game. Board Coach on the game hub is separate live help sold per game. Pick the review when you want time to pause and compare lines, and Board Coach when you want the call while the lobby happens.',
      ],
      [
        'How much does it cost?',
        'Comp and Econ Review from Duoly costs {amount:econ}. The booking is one hour of review, and a second hour costs the same as the first. Board Coach has its own per-game price on the game hub.',
      ],
      [
        'Is a screenshot of my final board enough?',
        'No. Record the full game with the shop, bench, items and augment choices, then note the set and patch. Mark the roll-down or comp pivot that felt unclear so the coach sees the options you actually had.',
      ],
      [
        'Can I review a game where I got unlucky?',
        'Yes. Include shops before and after the decision, then share the recording over screen share. The review compares econ, health and available upgrades without treating the placement as proof.',
      ],
    ],
  },
  'apex-legends': {
    title: 'Apex Legends Coaching and Movement Practice | Duoly',
    h1: 'Apex Legends coaching for movement and rotations',
    lead: 'Choose Apex coaching for live Ranked learning or focused movement practice. Work on reaching the next position with enough options to take the fight.',
    format:
      'A Ranked game can end in 4 minutes or run to the last ring, so the hour has no fixed game count. **Movement Course** is an hour in the Firing Range on tap-strafes, slide jumps, wall bounces and positioning. Share your input, platform and preferred legends, because a technique from a keyboard clip rarely transfers to a controller. A clean slide into an open crossing still leaves the squad exposed when another team holds the angle. Apex Ranked plays in squads of 3, so movement only one player can run is movement the squad cannot follow. Both formats run on your own account over voice and screen share.',
    prices:
      'Play and Learn runs inside live Ranked or Mixtape, so the coach talks through the ring and the rotation before the fight starts. The Movement Course runs in the Firing Range, where the same route can be run 20 times. A player who dies to third parties needs rotation reads.',
    steps: [
      'Pick the hour that matches the problem: live Ranked or Firing Range movement.',
      'Pay once at checkout. Both hours cost the same, so choose by the problem.',
      'Meet your coach in the order chat and start on Discord.',
    ],
    booking:
      'An Apex Legends booking is a single checkout for one hour, so decide first whether the hour belongs in Ranked or in the Firing Range. The order chat is where an hour gets set up properly: send your region, your platform, your input and the legends you queue. A clip showing the approach to a crossing explains more than the final knock. A live hour has no fixed match count, since a Ranked game can end in 4 minutes or run to the last ring. Send your rank as well, so the coach arrives knowing which lobbies you actually drop into. Keep your login private and a coach from Duoly never needs a password, only a call on Discord.',
    sections: [
      {
        heading: 'How should movement connect to cover in Apex Legends?',
        paragraphs: [
          'Useful movement is a route toward cover or a fighting angle that leaves you options for the next action. Ask where a technique puts your character after the landing. A quick slide into an exposed lane can create a harder fight than a slower protected route. Name two things before leaving safety: the next piece of cover and the fallback if the cover is taken. Every route has to work for two teammates as well as for you.',
          'Match the technique to your input, platform and legend. Rehearse the route in the Firing Range over screen share, and run the same approach 10 times so the coach can watch aim and control settle. Ask whether another squad already holds the angle. A Master coach from Duoly ties the execution back to ring information, spacing and the choice to take or leave a fight.',
        ],
      },
      {
        heading: 'How do you review a rotation after losing the angle?',
        paragraphs: [
          'A late rotation is a move started after another squad already controls the route or the position you wanted. Pause the clip before your squad leaves cover. The direct path into the next ring gets dangerous when opponents already watch the only crossing. Compare cover, alternate routes and the information your legend abilities gave you, then name an earlier signal to move. A Ranked lobby starts with 20 squads and ends with 1.',
          'Choose the next protected position and a fallback in case the position is occupied. Watching the same rotation 3 times usually reveals the signal the whole squad missed. Test a simple move toward cover while keeping aim under control, and a Master coach from Duoly adapts the drill to your input and platform before adding speed over screen share. Want the playing side instead? [Apex Legends teammates](/games/apex-legends) lists every teammate service and the free routes beside them.',
        ],
      },
    ],
    prepare:
      'Preparation for Apex Legends coaching is your region, platform, input and one clear goal for the hour. Name your preferred legends and the fight or rotation you want to understand. Bring a clip showing the approach, like the route your squad took and the moment the third party arrived. A clip starting at the knock hides the decision that caused the knock. Respawn Entertainment reworks legends and the map rotation every season, so name the 2026 split you are playing. Choose live Ranked or Firing Range practice before the call starts, because the two hours use completely different drills. Test voice and screen share, then hide private notifications. Send your rank and the mode you want, because a Master coach plays the hour beside you and explains every decision out loud. Never send login details to anyone, including a coach from Duoly. Rehearse one simple move toward cover before asking for a harder variation.',
    faq: [
      [
        'Which lesson should I pick?',
        'Two Apex Legends lessons are open, and the cause of death usually decides. Movement Course is the hour for control and movement in the Firing Range. Play and Learn is the hour for rotations, legend roles and third-party risk, beside a Master coach in live Ranked.',
      ],
      [
        'How much does it cost?',
        'Either Apex Legends format from Duoly costs {amount:learn}. Both are hourly, and a live hour has no fixed match count because game length and review time vary. A second hour costs the same as the first.',
      ],
      [
        'What kind of clip should I bring?',
        'Include the route into the fight, the ring information and squad positions. Name your legend and the call you wanted, like a push onto high ground. A clip starting at the knock hides the rotation that invited the third party.',
      ],
      [
        'Does the coach fill our whole trio?',
        'No. The booking adds one coach beside you, so the third seat still comes from your party or the queue. Agree who covers which legend role before queueing voice.',
      ],
    ],
  },
  'marvel-rivals': {
    title: 'Marvel Rivals Coaching and Hero Practice | Duoly',
    h1: 'Marvel Rivals coaching for your hero and role',
    lead: 'Book Marvel Rivals coaching for live learning or a focused hero lesson. Learn when to use your abilities and when your team is ready to follow.',
    format:
      'Play and Learn is sold per match, so a 3-0 sweep and a seven-round decider cost the same. **Hero Coaching** is an hour on one hero: abilities, ultimate timing, positioning and matchups. Bring the role you actually queue, whether Vanguard, Duelist or Strategist. A Strategist who spends a defensive cooldown just before a dive and a Vanguard who engages before the team can follow have very different problems. Marvel Rivals Competitive is 6 versus 6. A strong combo still needs five other players in position to use the opening. Bring the current patch and your hero pool so Team-Ups stay relevant. Both formats run on your own account over voice and screen share.',
    prices:
      'Play and Learn is sold per match: one live Competitive game beside a Grandmaster+ coach. Hero Coaching is sold by the hour, which buys the matchup talk and the ability sequences a live match never waits for.',
    steps: [
      'Pick the format for the problem: one live Competitive match or an hour on one hero.',
      'Pay once at checkout. Every format costs the same, so choose by the problem.',
      'Meet your coach in the order chat and start on Discord.',
    ],
    booking:
      'A Marvel Rivals booking is a single checkout for one lesson, so check whether the format is sold per match or by the hour before paying. The order chat is where a lesson gets set up properly: send your platform, your region, your hero pool and the patch you are playing. A line naming one hero and one lost team fight is enough to start. NetEase Games has shipped new heroes and Team-Ups every season since the launch in 2024. Send your rank as well, so a Grandmaster+ coach knows which lobbies to expect. Keep your login private and a coach from Duoly never needs a password, only a call on Discord.',
    sections: [
      {
        heading: 'How does your role change a Marvel Rivals team fight?',
        paragraphs: [
          'Your role is the starting point for reviewing a Marvel Rivals engage. As Vanguard, ask whether teammates can use the space you take. As Duelist, choose an angle with a route back to safety. As Strategist, keep a cooldown ready for the enemy commitment. Pause the recording before the engage and check where your teammates stood, because the first question is whether anyone was close enough to follow you in.',
          'A dive hero needs a plan for getting out after committing, while a backline hero needs safe sightlines and a warning when an opponent flanks. Hero Coaching follows the hero you play, comparing the position before the fight with the escape options left afterwards. Bring the current patch, because the roster has grown every season since 2024. A Grandmaster+ coach from Duoly works from your own recording over screen share.',
        ],
      },
      {
        heading:
          'Example team fight: why can an ultimate fail without follow-up?',
        paragraphs: [
          'An ultimate can fail when teammates cannot act on its opening. Two teammates might still be walking back from spawn when the ultimate lands, so nobody is close enough to follow onto the point. Review the activation in order: pause before the cast, count the teammates who could reach the target, and finally check the enemy defensive abilities and the objective timer. Decide whether the point required an immediate contest or whether you could wait for the team.',
          'A practice task is to review 5 ultimate uses from your next matches. Write the intended purpose before judging the outcome: engage, response, survival or objective contest. Check whether the teammates the plan needed were alive and close. Ask a Grandmaster+ coach from Duoly to identify a cue for waiting or committing over screen share. Test that cue against another fight. For playing time instead, [Marvel Rivals teammates](/games/marvel-rivals) lists the available modes.',
        ],
      },
    ],
    prepare:
      'Preparation for Marvel Rivals coaching is context: hero, role, patch and one problem. Bring your platform, region, hero pool and the current patch before the call. A recording should include the lead-up to the fight, teammate positions and the objective. Pick two timestamps where the call was unclear, like an engage you regret and an ultimate nobody followed. NetEase Games adds heroes and Team-Ups every season, so name the 2026 season you are playing. For Hero Coaching, choose one hero and the matchup that keeps going wrong. For Play and Learn, send your rank and the mode you want, because a Grandmaster+ coach plays the match beside you and explains every decision out loud. Test voice and screen share, then hide private notifications. Stay on your own account and never send login details, including to a coach from Duoly. Write your main role in one line so the hour starts with the right questions.',
    faq: [
      [
        'Which lesson should I pick?',
        'Two Marvel Rivals lessons are open, and the problem picks the lesson. Hero Coaching is the hour for one hero, including matchups, Team-Ups and ultimate timing. Play and Learn is one live Competitive match with feedback as it happens, beside a Grandmaster+ coach. Bring the role you actually queue: Vanguard, Duelist or Strategist.',
      ],
      [
        'How much does it cost?',
        'A Marvel Rivals lesson from Duoly costs {amount:learn}, whichever format you book. Play and Learn is billed per match, while Hero Coaching is billed per hour with a Grandmaster+ coach, so a second hour costs the same as the first.',
      ],
      [
        'What should I bring to Hero Coaching?',
        'Name your hero, role and current patch. Bring a recording with the lead-up to a fight, including teammate positions, then mark an ultimate you were unsure about or a Team-Up that never found an opening.',
      ],
      [
        'Can I work on team fights as a Strategist?',
        'Yes. Work on when to hold a defensive ability, where to move a healing sightline or whether to save an ultimate, then share the full fight over screen share.',
      ],
    ],
  },
  'counter-strike-2': {
    title: 'CS2 Coaching, Demo Review and Lineups | Duoly',
    h1: 'CS2 coaching for your demos and your map pool',
    lead: 'Book a CS2 coach for a live Premier match, an hour of demo review or a lineup session for your map pool. Fix one mid-round habit before adding more utility.',
    format:
      'Decide whether the round died on the buy, the execute or the retake. A lost 5v4 often starts with a flash thrown before anyone could use the opening. Valve prices an AK-47 at 2700 and an AWP at 4750, so a force buy and a full buy are different plans. Premier is first to 13, with half-time after 12 rounds. Every lesson runs on your own Steam account over voice and screen share.',
    prices:
      'Play and Learn is sold per match: one live match beside your coach. Demo Review and Utility and Lineups are sold by the hour, which buys the pauses a live round cannot. Review a lost Mirage retake or rehearse the smoke that protects your entry.',
    steps: [
      'Pick the format for the problem: a live match, an hour of demo review or an hour on utility.',
      'Pay once at checkout. Every format costs the same, so choose by the problem.',
      'Meet your coach in the order chat and start on Discord.',
    ],
    booking:
      'After checkout, send your region, map pool, Steam profile link and CS Rating in the order chat, along with the demo you want reviewed. Name Mirage A retakes and mark the round where the flash landed before anyone could enter, because the timestamp lets a coach from Duoly compare the setup with the entry. Agree a start time and test voice. Keep your login private, because your coach needs an invite or a demo and never your password.',
    sections: [
      {
        heading: 'Why does a lost round usually start on the buy screen?',
        paragraphs: [
          'A buy is a plan for the whole round, and the plan decides the fight. Count the money on both teams before choosing a weapon. Valve prices an AK-47 at 2700 and an AWP at 4750, so a rifle with no utility is often a worse buy than a cheaper gun plus a smoke and two flashes. Valve prices a flashbang at 200 and a smoke at 300.',
          'Agree the round type out loud: full buy, force or save. A team that saves two rifles starts the next round with real utility instead of pistols. Premier is first to 13, so half-time arrives after 12 rounds and the side you struggle on gets a second chance. A FACEIT 10 coach from Duoly ties every buy to your own demo over screen share, and the same hour can compare 3 buys from the same half.',
        ],
      },
      {
        heading: 'Example round: what makes a site execute fall apart?',
        paragraphs: [
          'A failed execute is utility spent before anyone can use the space it opened. The smoke lands, the flash goes over the wall and the entry player is still three seconds behind. Pause the demo before the first smoke and ask who was ready to enter, which angle the flash actually covered and whether a defender had already rotated. Moving on the utility usually beats a better spray.',
          'For practice, mark the first utility of 5 rounds in your next demo. Note whether a teammate moved on the flash. Check whether the smoke sat on the angle the entry had to cross. Compare each moment with the round result. Replaying one execute 3 times usually settles whether the utility or the timing was the problem, and a FACEIT 10 coach from Duoly adapts the exercise to your role and your map pool, reviewing the demo over screen share. Want the playing side instead? [Counter-Strike 2 teammates](/games/counter-strike-2) lists every service, from a Premier duo to a FACEIT stack.',
        ],
      },
    ],
    prepare:
      'Preparation for Counter-Strike 2 coaching is your current map pool, Premier or FACEIT rating and a question about one recurring problem. For Demo Review, download a recent Premier or FACEIT demo and check the file opens. Mark two rounds: an execute nobody followed and a rotation that arrived late. Include the setup before the death so your coach can trace the opening decision. For Utility and Lineups, name the map, side and angle you cannot clear, like the A site retake on Mirage. For Play and Learn, send your CS Rating and Steam profile link for the invite. Test voice and screen share, then hide private notifications. Keep your login private; your FACEIT Level 10 coach from Duoly never needs your password. Ask for a practice task you can use in your next match.',
    faq: [
      [
        'Which lesson should I pick?',
        'Three Counter-Strike 2 lessons are open, and the problem picks the lesson. Demo Review is the choice for players who already know which rounds go wrong, because an hour of pausing beats another Premier queue. Utility and Lineups suits a map pool with holes in it.',
      ],
      [
        'How much does it cost?',
        'A Counter-Strike 2 lesson from Duoly costs {amount:learn}, whichever format you book. Play and Learn is billed per game, while Demo Review and Utility and Lineups are billed per hour with a FACEIT 10 coach, so a second hour of review costs the same as the first.',
      ],
      [
        'Do I need a demo?',
        'Download a recent Premier or FACEIT demo for Demo Review and have it ready to load. Mark a round where utility felt wasted and a duel you cannot explain. Utility and Lineups and live Play and Learn need no demo at all.',
      ],
      [
        'Can I work on just one map?',
        'Yes, and a narrow goal works better. Name Mirage A site executes or Inferno banana control, then share the demo over screen share.',
      ],
    ],
  },
  'overwatch-2': {
    title: 'Overwatch 2 Coaching and Role Coaching | Duoly',
    h1: 'Overwatch 2 coaching for your role and your rank',
    lead: 'Book an Overwatch 2 coach for a live Competitive match or an hour on your role. Learn when to take space and when your team is ready to follow.',
    format:
      'Play and Learn is sold per match, so a fast two-round push and a full five-round grind cost the same. Bring the role you actually queue. A support who spends a defensive cooldown just before a dive and a tank who engages before the team can follow have very different problems. Role Queue fills one tank, two damage and two support, so Overwatch 2 is 5 versus 5 and a strong engage still needs four teammates in position. Both formats run on your own account over voice and screen share.',
    prices:
      'Play and Learn is sold per match: one live Competitive game beside a Grandmaster+ coach. Role Coaching is sold by the hour, which buys the matchup talk a live match never waits for.',
    steps: [
      'Pick the format for the problem: one live Competitive match or an hour on your role.',
      'Pay once at checkout. Every format costs the same, so choose by the problem.',
      'Meet your Grandmaster+ coach in the order chat and start on Discord.',
    ],
    booking:
      'An Overwatch 2 booking is a single checkout for one lesson, so check whether the format is sold per match or by the hour before paying. The order chat is where a lesson gets set up properly: send your platform, your region, your role and the hero pool you queue. A line naming one hero and one lost team fight is enough to start. Send your BattleTag too, so the invite does not become a search. Say whether the live match is Competitive or Quick Play, because the two read very differently. Keep your login private and a coach from Duoly never needs a password, only a call on Discord.',
    sections: [
      {
        heading: 'How does your role change an Overwatch 2 team fight?',
        paragraphs: [
          'A team fight in Overwatch 2 is a chain of role decisions, and every role carries a different risk. Check the tank, where space the team cannot use yet is space wasted, the damage hero, who takes an angle and needs an escape route off the same angle, and the support, who has to keep one cooldown back for the moment an opponent commits. Role Queue fills one tank, two damage and two support.',
          'Check who could see the target and which cooldowns were ready before the engage. Role Coaching stays with the role you play: a dive tank needs a plan for getting out, while a backline support needs safe sightlines and flank awareness. Control is a best of three, so a lost first round is information. A Grandmaster+ coach from Duoly works from your own recording over screen share.',
        ],
      },
      {
        heading: 'Example fight: how do you track the ultimate economy?',
        paragraphs: [
          'Ultimate economy is the difference between the ultimates your team holds and the ones the other team holds. A team that contests a point with no cooldowns ready usually hands over the ultimate charge that wins the next fight. Count out loud before a fight: two ultimates against none is a fight to take, and none against two is a fight to delay.',
          'A small practice task is to name the enemy ultimate you fear most, once per fight, across 5 fights in your next matches. Say the hero and the counter your team holds. Check whether a defensive ultimate was saved for it. Compare the call with what actually happened. Overwatch 2 is 5 versus 5, so one missing teammate changes the maths, and a Grandmaster+ coach from Duoly adapts the exercise to your role over screen share. Want the playing side instead? [Overwatch 2 teammates](/games/overwatch-2) lists every teammate service and the free routes beside them.',
        ],
      },
    ],
    prepare:
      'Preparation for Overwatch 2 coaching is context: role, hero pool, rank and one problem. Bring your platform, region and BattleTag before the call. A recording should include the lead-up to the fight, teammate positions and the objective. Pick two timestamps where the call was unclear, like an engage you regret and an ultimate nobody followed. Blizzard ships new heroes and balance changes every season, so name the 2026 season you are playing. For Role Coaching, choose one role and the matchup that keeps going wrong. For Play and Learn, say whether you want the live match in Competitive or in Quick Play, where no rank is on the line. Test voice and screen share, then hide private notifications. Stay on your own account and never send login details, including to a coach from Duoly. Write your main role in one line so the hour starts with the right questions.',
    faq: [
      [
        'Which lesson should I pick?',
        'Two Overwatch 2 lessons are open, and the problem picks the lesson. Role Coaching is the hour for one role: positioning, cooldown use and the matchups around your hero pool. Play and Learn is one live Competitive match with feedback as it happens.',
      ],
      [
        'How much does it cost?',
        'An Overwatch 2 lesson from Duoly costs {amount:learn}, whichever format you book. Play and Learn is billed per match, while Role Coaching is billed per hour with a Grandmaster+ coach, so a second hour costs the same as the first.',
      ],
      [
        'Which coach tier comes with an Overwatch 2 lesson?',
        'Yes: Play and Learn is one live Competitive match with a Grandmaster+ coach, and Role Coaching is an hour on tank, damage or support. Both cost the same, because coaching is one flat price.',
      ],
      [
        'Can I work on support?',
        'Yes. Work on when to hold a defensive cooldown, where to stand for a safe healing sightline or whether to save an ultimate, then share the full fight over screen share.',
      ],
    ],
  },
  'rainbow-six-siege': {
    title: 'Rainbow Six Siege Coaching and Operator Lab | Duoly',
    h1: 'Rainbow Six Siege coaching for your maps and operators',
    lead: 'Book an R6 coach for a live Ranked match, an hour on two operators or a room-by-room pass on your weakest map. Turn one lost site into a setup you can repeat.',
    format:
      'Play and Learn is sold per match, so a 4-0 and a 7-6 overtime cost the same. Decide whether the round died in the prep phase or in the fight. A lost site often starts with a reinforcement spent on a wall nobody was going to attack. Each defender carries 2 reinforcements, so a team has 10 walls to spend. Every lesson runs on your own account over voice and screen share.',
    prices:
      'Play and Learn is sold per game: one live Ranked match beside a Champion coach. Operator Lab and Map and Callouts are hours, which buy the custom game a live round cannot.',
    steps: [
      'Pick the format for the problem: a live match, an hour on two operators or an hour on one map.',
      'Pay once at checkout. Every format costs the same, so choose by the problem.',
      'Meet your coach in the order chat and start on Discord.',
    ],
    booking:
      'A Rainbow Six Siege booking is a single checkout for one lesson, so check whether the format is sold per game or by the hour before paying. The order chat is where a lesson gets set up properly: send your platform, your operator pool and the map you keep losing. A line saying you cannot hold Clubhouse basement saves ten minutes of guessing. Send your Ubisoft name and your rank too, so the coach arrives knowing which lobbies you actually queue into. Keep your login private and a coach from Duoly never needs a password, only a call on Discord.',
    sections: [
      {
        heading: 'Why does a defence usually break during the prep phase?',
        paragraphs: [
          'A prep phase is a budget, and spending the budget badly loses the round before anyone shoots. Count the walls before the drones go in. Each defender carries 2 reinforcements, so a team has 10 to spend, and a wall placed where no attacker was coming is a wall the site never gets.',
          'Agree who anchors and who roams before the drones land. Two roamers on the same side of the map leave the site with one defender and no rotation. Keep one rotation hole open so a defender can reach the second site and one anchor who never leaves, and a Champion coach from Duoly ties every reinforcement to your own recording over screen share, often watching the same prep phase 3 times.',
        ],
      },
      {
        heading: 'Example round: what makes a site retake fail?',
        paragraphs: [
          'A failed retake is a push onto a planted defuser without the information the push needed. Two defenders enter from the same door while the third is still rotating. A defuser runs for 45 seconds once planted, so the clock is the real opponent. Pause the recording as the plant lands and ask who had a line on the defuser, which gadget could have delayed the plant and whether the two pushes could have arrived together.',
          'For practice, mark the plant in 5 rounds from your next recordings. Note how many seconds were left when the first defender arrived. Check whether a second angle was covered. Compare each retake with the round result. Replaying one retake 3 times usually settles whether the timing or the entry was the problem, and a Champion coach from Duoly adapts the exercise to your operator pool over screen share. Want the playing side instead? [Rainbow Six Siege teammates](/games/rainbow-six-siege) lists every teammate service and the free routes beside them.',
        ],
      },
    ],
    prepare:
      'Preparation for Rainbow Six Siege coaching is your platform, your rank and one map you keep losing. For Map and Callouts, name the map and the site that goes wrong most often. Bring a recording with the prep phase included, like the reinforcements you placed and the rotation that never happened. A clip starting at the plant hides the setup that caused the plant. Ubisoft reworks operators and the map rotation every season, so name the 2026 season you are playing. For Operator Lab, pick one attacker and one defender. For Play and Learn, send your rank and the mode you want, because a Champion coach plays the match beside you and explains every call out loud. Test voice and screen share, then hide private notifications. Never send login details to anyone, including a coach from Duoly. Write one line naming the habit you want changed by the end of the hour.',
    faq: [
      [
        'Which lesson should I pick?',
        'Three Rainbow Six Siege lessons are open, and the problem picks the lesson. Map and Callouts is the hour for a map you keep losing, room by room. Operator Lab suits one attacker and one defender you want to use properly. Play and Learn is for calling drones and rotations during a live match.',
      ],
      [
        'How much does it cost?',
        'A Rainbow Six Siege lesson from Duoly costs {amount:learn}, whichever format you book. Play and Learn is billed per game, while Operator Lab and Map and Callouts are billed per hour with a Champion coach, so a second hour costs the same as the first.',
      ],
      [
        'Which coach tier comes with a Siege lesson?',
        'Play and Learn is one live Ranked match with a Champion coach, and the Operator Lab and Map and Callouts are hours with the same tier. Send your rank in the order chat so the lesson starts on the right map.',
      ],
      [
        'Can I work on just one site?',
        'Yes, and a narrow goal works better. Name Clubhouse basement or Oregon basement, then share the recording over screen share.',
      ],
    ],
  },
  'call-of-duty': {
    title: 'Call of Duty Coaching: Warzone and Loadouts | Duoly',
    h1: 'Call of Duty coaching for Warzone and your loadouts',
    lead: 'Book a Call of Duty coach for a live Warzone hour or an hour on loadouts and movement. Fix one habit at a time, from the drop to the final circle.',
    format:
      'Decide which half of Call of Duty the hour belongs to: Warzone, where rotations and the circle decide games, or multiplayer Ranked Play, where spawns and an objective do. A player who wins most gunfights and still finishes 20th has a rotation problem. Every lesson runs on your own Activision account over voice and screen share.',
    prices:
      'An hour of Play and Learn usually covers about 2 full battle royale games including queue time. A weapon list unchanged in 3 seasons belongs in the loadout hour.',
    steps: [
      'Pick the format for the problem: a live hour in Warzone or Ranked Play, or an hour on loadouts and movement.',
      'Pay once at checkout. Both hours cost the same, so choose by the problem.',
      'Meet your coach in the order chat and start the hour.',
    ],
    booking:
      'The order chat is where a lesson gets set up properly: send your platform, your input, your region and the mode the hour should cover. A line saying you keep dying on the rotation into the second circle on Resurgence saves ten minutes of guessing. Send your Activision ID as well, because a live hour is a real party invite. Keep your login private, since a coach from Duoly never needs a password and only needs a call on Discord.',
    sections: [
      {
        heading: 'Why does a lost Warzone game usually start before the fight?',
        paragraphs: [
          'A lost Warzone game is usually a rotation decision made 2 minutes earlier. Check the route. A squad crossing open ground while the circle closes arrives with no plates, no high ground and a third party already watching. Check the money, because a loadout bought late means the first real fight happens with a floor weapon. Buy stations, contracts and the circle are the 3 things a plan has to account for before anyone pushes.',
          'Your coach can pause after a wipe and ask 3 questions: where the circle was, what the squad had to spend and which building the plan was aiming at. An Iridescent coach from Duoly ties every answer to what was on your screen at the time over screen share. Multiplayer Ranked Play gets the same treatment on different terms: spawns, lanes and the objective clock.',
        ],
      },
      {
        heading: 'Example hour: what makes a rotation late?',
        paragraphs: [
          'A late rotation is a move starting after the circle has already decided who holds the ground. A squad finishes a contract, loots 3 bodies, then leaves with 20 seconds left. Mark the moment your coach says to go and compare with the moment the squad actually left. Note what happened in between, because looting one more crate is the usual answer.',
          'A take-home exercise is to call the next rotation out loud 3 times in the hour, before your coach does. Compare each call with the circle timer and with where the squad ended up. Pick one building or one ridge per game, commit early, then review whether the plan survived contact, reviewed over screen share.',
        ],
      },
    ],
    prepare:
      'Preparation for Call of Duty coaching is a short checklist, and ten minutes before the call is enough. Name your platform and your input first, because a controller player and a keyboard player move differently. Send your region too, since ping decides how a peek feels. Decide the mode before the hour starts, like Warzone battle royale, Resurgence or multiplayer Ranked Play. Bring the weapon list you actually use, attachments included, so the loadout hour starts from a real build. Have your Activision ID ready, because a live hour is a real party invite. Test voice and screen share, then hide private notifications. Never send login details to anyone, including a coach from Duoly.',
    faq: [
      [
        'Which Call of Duty lesson should I pick?',
        'Two lessons are open. Play and Learn is the live hour for rotations, plates and fight selection. Loadouts and Movement is the hour for builds, slide cancels and positioning.',
      ],
      [
        'How much does Call of Duty coaching cost?',
        'A Call of Duty lesson from Duoly is {amount:learn}, sold by the hour. Bundles and quantity discounts do not apply, so a second hour costs the same as the first.',
      ],
      [
        'Can we work on Warzone and multiplayer in one hour?',
        'You can, and a narrow goal works better. Name Resurgence rotations for the first hour and Ranked Play spawns for a second one.',
      ],
      [
        'Do I need a recording?',
        'No recording is needed, because both formats are live. Bring your current loadouts instead, plus a note of the minute your games usually fall apart, so the hour opens on the rotation.',
      ],
      [
        'Is coaching the same as booking a Warzone duo?',
        'No. A duo is shared playing time by the hour. Coaching is an hour with a stated learning goal and a review.',
      ],
    ],
  },
  'dota-2': {
    title: 'Dota 2 Coaching: Replay Review and Hero Lessons | Duoly',
    h1: 'Dota 2 coaching for your position and hero pool',
    lead: 'Book a Dota 2 coach for a live ranked game, an hour of replay review or an hour on one hero. Work on laning, farming patterns and item timings.',
    format:
      'Bring the position you actually queue, because position 1 and position 5 fail for completely different reasons across a 40-minute game. A mid player dying after the first rune usually needs lane equilibrium. Every lesson runs on your own Steam account over voice and screen share.',
    prices:
      'Play and Learn is sold per game, which buys one full ranked match beside your coach. A Dota 2 match runs about 40 minutes, so one live game is already a long lesson.',
    steps: [
      'Pick the format for the problem: a live ranked game, an hour of replay review or an hour on one hero.',
      'Pay once at checkout. Every format costs the same, so choose by the problem.',
      'Meet your coach in the order chat and start the lesson.',
    ],
    booking:
      'The order chat is where a lesson gets set up properly: send your region, your position and the match ID you want opened. A line saying the offlane keeps losing the first 10 minutes against a dual lane saves ten minutes of guessing. Send your Steam name as well, since a live game needs a party invite. Keep your login private, because a coach from Duoly never needs a password and only needs a call on Discord.',
    sections: [
      {
        heading: 'Why does lane equilibrium decide your first 10 minutes?',
        paragraphs: [
          'Lane equilibrium is where the creep waves meet, and equilibrium sets the price of every trade. Read the wave before pressing an ability. With the wave pushing toward the enemy tower, one trade costs vision, safety and the next few last hits. With the wave held near your own tower, the same trade is almost free. Pulling the small camp on time moves equilibrium back without touching the enemy laner at all.',
          'Each position brings different evidence: a carry brings last hit counts at 10 minutes, a mid player brings rune timings and an offlaner brings the moment a dual lane committed. A support review often turns into a ward map and a stack schedule. Name the patch, because Valve keeps moving gold and item costs every season.',
        ],
      },
      {
        heading: 'Example review: what makes an item timing late?',
        paragraphs: [
          'A late item timing is a purchase arriving after the window the item was meant to win. A Black King Bar bought at 25 minutes misses the fight starting at 22. Find the fight the item was for, then walk the replay backwards to the last minute the gold was reachable. Ask what the farm pattern was doing in the same window: a stacked camp cleared on time, or three minutes spent walking.',
          'A take-home exercise is to label your next 3 purchases: on time, early or late. Add the fight each one was meant for. Roshan respawns 8 to 11 minutes after dying, so the Aegis window is the clearest place to check whether a timing was real.',
        ],
      },
    ],
    prepare:
      'Preparation for Dota 2 coaching is one replay and one honest question about your position. For Replay Review, bring a recent match ID with the patch and the position you played. Pick a close game, like a loss still even at 25 minutes or a win which felt lucky. Valve keeps patching gold, experience and items every season, so name the patch you played. For Play and Learn, send your region and position so the live game starts on the right lane. Test voice and screen share, then hide private chat and notifications. Stay on your own Steam account and never send login details, including to a coach from Duoly. Write the one decision you want to make differently.',
    faq: [
      [
        'Which Dota 2 lesson should I pick?',
        'Three lessons are open. Replay Review suits laning, farm and map decisions. Hero and Position Coaching is an hour on one hero. A player who already knows which lane went wrong takes Replay Review.',
      ],
      [
        'How much does Dota 2 coaching cost?',
        'A Dota 2 lesson from Duoly costs {amount:learn}, whichever format you book. Play and Learn is billed per game, while the 2 hourly lessons are billed by the hour, so a second hour costs the same as the first.',
      ],
      [
        'What replay should I bring?',
        'Bring a close game with the match ID, the patch and the position noted. Mark a death on a rotation and an item you regret.',
      ],
      [
        'Can I focus on one position?',
        'Yes. Book Hero and Position Coaching, name the position and the matchups going wrong, then share the replay over screen share.',
      ],
      [
        'Is coaching the same as booking a Dota 2 duo?',
        'No. A duo is shared playing time priced per match. Coaching is one lesson with a stated goal and three things to fix afterwards.',
      ],
    ],
  },
  minecraft: {
    title: 'Minecraft PvP Coaching: Sword, Bedwars and UHC Lessons | Duoly',
    h1: 'Minecraft PvP coaching that starts with your mode',
    lead: 'Sword duels, Bedwars, UHC and crystal fights each reward different hands, and 1.8 combat plays differently from 1.9+. Book an hour with a top PvPer or a 1000 star Bedwars coach and spend all of it on the game you queue.',
    format:
      "Minecraft PvP coaching works once two facts are on the table: the mode you play and the combat version it runs on. MCTiers, the community tier list that serves as the game's unofficial PvP ranking, tests eight modes one by one: Vanilla, UHC, Pot, NethOP, SMP, Sword, Axe and Mace. Tiers are awarded per mode, so one player can hold a different tier in each. The version splits things again. Java 1.9 added an attack meter that refills after every swing, while 1.8 servers fight without it. Tell your coach both facts in the first minute, and the hour goes to your game.",
    prices:
      'A PvP Coaching hour runs on repetition: the same duel, replayed with one change each round. A Bedwars Coaching hour runs on real games, with a short review between them.',
    steps: [
      'Pick the hour that matches your mode: PvP Coaching for duels, Bedwars Coaching for bed modes.',
      'Pay once at checkout. You play on your own account the whole time.',
      'Send your mode, version and server in the order chat, then meet your coach on Discord.',
    ],
    booking:
      'The order chat sets the hour up, and one line does most of the work: "Java 1.8, Bedwars solos on Hypixel, I lose my bed to the first rush." Add your Minecraft name so your coach can party you or join a whitelisted world. Your login stays with you, because a coach only needs your name and a call.',
    sections: [
      {
        heading: 'What a PvP Coaching hour drills',
        paragraphs: [
          'Most lost duels go wrong a step before the first hit. Backing up in a straight line hands your opponent free hits, while a strafe that keeps a block edge behind you makes them whiff. Your coach replays the same fight and changes one thing per round: the strafe direction, the moment the rod comes out, the spot for the retreat block.',
          'PvP has precise words for these habits, so the drills can be precise too. An S-tap is a quick press of S right after your hit lands, which stops your forward movement. A W-tap restarts your sprint, so the next hit carries sprint knockback again. On 1.9+ kits, a swing thrown before the meter refills can deal as little as a fifth of its full damage, and timing wins more fights than clicking. Keep your own sensitivity and keybinds for the hour, so the habit you build is the one you use.',
        ],
      },
      {
        heading: 'Bedwars rushes that land',
        paragraphs: [
          'A Bedwars rush usually fails on timing. You bridge to the nearest island with a stack of wool, arrive alone and find the bed already buried in blocks. Count what you carried, decide whether the sword upgrade was worth the wait, and look at your own bed before you leave it.',
          'A Bedwars Coaching hour runs several rushes and changes one thing each time: when you leave, the bridge angle, the block you defend with. Each run is checked against what happened to your own bed.',
        ],
      },
      {
        heading: 'MCTiers is the closest thing to a rank',
        paragraphs: [
          'Minecraft has no official PvP rank. MCTiers fills the gap: players queue on its server, fight a tester with the official kit for one mode and get placed from Tier 1 at the top to Tier 5, each split into High and Low. A tier in your mode makes a clear target for a run of lessons. It also makes a fair question for a coach, so ask which tier they hold in the mode you want to learn.',
        ],
      },
      {
        heading: 'Practice between lessons',
        paragraphs: [
          'A lesson shows you what to change, and practice makes it stick. A 2014 meta-analysis found that deliberate practice explained about a quarter of the performance differences in games such as chess, and PvP is a fair candidate for the same rule. An eight week trial at the University of Innsbruck found that physical training left gaming scores unchanged, while hours played predicted aim-trainer results.',
          "MCTiers runs a practice and tier-test server for Java and Bedrock with free events. Hypixel's rules ban boosting and account sharing, so every drill belongs on your own account. Duoly is independent of Mojang and Microsoft.",
        ],
      },
    ],
    prepare:
      'Name your mode and combat version, like Sword on 1.9+ or Bedwars on 1.8. Name the server too: Hypixel, a practice server or your own world. Have your Minecraft name ready so your coach can party you or join your whitelist. Keep your usual sensitivity, keybinds and resource pack. Save a clip of one fight you lost. Test voice and screen share, then mute private notifications. Keep your login to yourself, coach included.',
    faq: [
      [
        'How do I get a Minecraft PvP coach?',
        'Pick PvP Coaching or Bedwars Coaching on this page, pay once and send your mode, version and server in the order chat. A top PvPer or a 1000 star Bedwars coach accepts the booking and meets you on Discord.',
      ],
      [
        'Is Minecraft PvP hard?',
        'It takes real practice, because each mode asks for its own skills and 1.8 and 1.9+ reward different timing. Pick one mode and one version, and your progress gets much easier to see.',
      ],
      [
        'Which is the best PvP method in Minecraft?',
        'The one that fits your mode and version. On 1.9+ kits, timing each swing to the attack meter matters most. On 1.8, combos, sprint resets and rod timing decide fights. Your coach picks what to drill after watching one of your fights.',
      ],
      [
        'Is there a Minecraft server to practice PvP?',
        'Yes. MCTiers runs one at playmctiers.com for Java and Bedrock, with tier tests and free events. Large networks such as Hypixel have PvP modes too, under their own rules.',
      ],
      [
        'How do you S-tap in Minecraft PvP?',
        'Tap S the moment your hit lands. The press stops your forward movement for an instant, which helps you hold spacing between hits. It is one of the first habits a PvP Coaching hour drills.',
      ],
      [
        'Does coaching work on Bedrock?',
        'Yes. Name Java or Bedrock when you book, because the two editions run separate combat systems.',
      ],
      [
        'Is coaching the same as booking a PvP duo?',
        'No. PvP Duo Pro is an hour of play with a top PvPer beside you. Coaching is an hour of drills aimed at one habit.',
      ],
    ],
    headings: {
      cover: 'Minecraft PvP is several games, so start with yours',
      book: 'Book a Minecraft PvP lesson in three steps',
      prepare: 'Bring these to your first hour',
      faq: 'Minecraft PvP coaching questions',
    },
    sourcesChecked: '1 December 2026',
    sources: [
      {
        label: 'MCTiers: the Minecraft PvP tier list, modes, tiers and server',
        href: 'https://mctiers.gg/',
      },
      {
        label:
          'Mojang: Experimental Combat Snapshot v5 (Java and Bedrock combat)',
        href: 'https://www.minecraft.net/en-us/article/experimental-java-edition-combat-snapshot-v5',
      },
      {
        label: 'Minecraft Wiki: Java Edition 1.9 (attack strength meter)',
        href: 'https://minecraft.wiki/w/Java_Edition_1.9',
      },
      {
        label:
          'Minecraft Wiki: PvP tutorial for Java Edition (S-tap and W-tap)',
        href: 'https://minecraft.wiki/w/Tutorial:PvP_(Java_Edition)',
      },
      {
        label: 'Hypixel Server Rules',
        href: 'https://support.hypixel.net/hc/en-us/articles/4427624493330-Hypixel-Server-Rules',
      },
      {
        label: 'Minecraft Usage Guidelines',
        href: 'https://www.minecraft.net/en-us/usage-guidelines',
      },
      {
        label:
          'Macnamara, Hambrick and Oswald (2014), deliberate practice meta-analysis',
        href: 'https://pubmed.ncbi.nlm.nih.gov/24986855/',
      },
      {
        label:
          'Wachholz, Gamper and Schnitzer (2025), physical training and esports performance',
        href: 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2024.1504205/full',
      },
    ],
  },
  'world-of-warcraft': {
    title: 'WoW Coaching: Class, Rotation and Mythic+ | Duoly',
    h1: 'World of Warcraft coaching for your class and keys',
    lead: 'Book a WoW coach for a live Mythic+ hour or an hour on your class and rotation. Work on talents, cooldowns, interrupts and the route that times a key.',
    format:
      'Decide where the problem sits: a key dying to one pull is a route and defensive problem, while a key timed with low damage is a rotation problem. A Restoration Druid names the spec first. Every lesson runs on your own Battle.net account over voice and screen share.',
    prices:
      'An hour of Play and Learn usually covers more than one key, depending on the key level and the route. Class and Rotation Coaching spends part of the hour on a target dummy, where a rotation can be measured without a timer running. Damage that is the weak link belongs in the class hour.',
    steps: [
      'Pick the format for the problem: a live hour of keys, or an hour on your class and rotation.',
      'Pay once at checkout. Both hours cost the same, so choose by the problem.',
      'Meet your coach in the order chat and start the hour.',
    ],
    booking:
      'The order chat is where a lesson gets set up properly: send your region, your realm, your class and spec, and the dungeon going wrong. A line saying the key dies on the second pull of one dungeon saves ten minutes of guessing. Send your BattleTag as well, because a live hour needs a real group invite. Keep your login private, since a coach from Duoly never needs a password and only needs a call on Discord.',
    sections: [
      {
        heading: 'Why does a key die to one pull?',
        paragraphs: [
          'A key usually dies because one pull was taken without the tools to survive the pull. Count the stops. A pack with 3 casters needs 3 interrupts or a stun, and a group holding only 2 loses a third of the health bar to the third cast. Count the defensives, because a personal cooldown spent on a safe pull leaves nothing for the dangerous one. Route knowledge is the cheapest fix, since skipping an unstoppable pack costs nothing at all.',
          'Your coach can pause after a wipe and ask 3 questions: which cast landed, whose kick was available and whether anyone had a defensive left. A 3,000 rated coach from Duoly ties every answer to what was on your bars at the time over screen share. Rated arena gets the same treatment on different terms: swaps, crowd control chains and cooldowns.',
        ],
      },
      {
        heading: 'Example hour: what makes a rotation lose damage?',
        paragraphs: [
          'A rotation loses damage in 3 places: a cooldown held too long, a filler pressed during a proc window and movement spent where standing still was safe. A cooldown saved for a boss dying before the cast is damage nobody ever had. Measure the opener on a target dummy, where nothing interrupts the sequence. Repeat the same opener in a real pull, where the sequence meets movement and interrupts.',
          'A take-home exercise is to run the opener 3 times and write down what changed between the dummy and the pull. Add the moment movement became unavoidable. Keep your own keybinds and addons, so the hour practices what you will press in your next key.',
        ],
      },
    ],
    prepare:
      'Preparation for World of Warcraft coaching is one spec and one honest question about your keys. Name your region and realm first, because EU, US, KR and TW keep separate realms and separate ladders. Send your class, spec and the talent build you actually play, so the hour starts from real bars. Have your BattleTag ready, since a live hour is a real group invite. Bring a keystone and a note of the dungeon going wrong, like the pull where the key dies and the pull you always skip. Test voice and screen share, then hide private chat and notifications. Never send login details to anyone, including a coach from Duoly. Write one line naming the habit you want changed.',
    faq: [
      [
        'Which WoW lesson should I pick?',
        'Two lessons are open. Play and Learn is the live hour for routes, pulls, interrupts and defensives. Class and Rotation Coaching is the hour for talents and cooldowns.',
      ],
      [
        'How much does WoW coaching cost?',
        'A World of Warcraft lesson from Duoly is {amount:learn}, sold by the hour. Bundles and quantity discounts do not apply, so a second hour costs the same as the first.',
      ],
      [
        'Can we work on rated arena instead of keys?',
        'Yes. Name arena in the order chat, and the hour covers swaps, crowd control chains and cooldown use.',
      ],
      [
        'Do I need a keystone for the live hour?',
        'Bring one if you want your own key timed. Otherwise the hour runs on the coach keystone, and the lesson stays the same.',
      ],
      [
        'Is coaching the same as booking a Mythic+ teammate?',
        'No. A teammate hour is shared playing time. Coaching is an hour with a stated learning goal and a review, like on interrupt order.',
      ],
    ],
  },
  deadlock: {
    title: 'Deadlock Coaching: Macro, Souls and Items | Duoly',
    h1: 'Deadlock coaching for macro, souls and item timings',
    lead: 'Book a Deadlock coach for a live ranked match or an hour on macro and souls. Work on farming patterns, soul economy, item timings and rotations.',
    format:
      'Decide where the problem sits: a player losing lane needs the live match, while a player winning lane and losing at 30 minutes needs the macro hour. A Phantom player farming well and never joining the Urn run books the macro hour. A Deadlock match runs about 35 minutes, so one live match is already a long lesson. Every lesson runs on your own Steam account over voice and screen share.',
    prices:
      'Play and Learn is sold per match, which buys one full ranked game beside your coach. A player who already knows which 10 minutes go wrong learns more from Macro and Souls than from another ranked queue.',
    steps: [
      'Pick the format for the problem: a live ranked match, or an hour on macro and souls.',
      'Pay once at checkout. Every format costs the same, so choose by the problem.',
      'Meet your coach in the order chat and start the lesson.',
    ],
    booking:
      'The order chat is where a lesson gets set up properly: send the broad area you play in, your hero pool and the part of a match going wrong. A line saying you farm well and never join the Urn run saves ten minutes of guessing. Send your Steam name as well, since a live match needs a party invite. Keep your login private, because a coach from Duoly never needs a password and only needs a call on Discord.',
    sections: [
      {
        heading: 'Why do souls decide more matches than fights do?',
        paragraphs: [
          'Souls are the Deadlock currency, won in small amounts all match. Understand the orb: shooting a soul orb confirms the souls for your team, and an enemy shooting the same orb denies them. A lane losing half the orbs is a losing lane even while the kill score looks even. Items come in 3 categories, Weapon, Vitality and Spirit, so the souls you keep decide which column a build can fill.',
          'Your coach can pause the match and ask 3 questions: how many orbs were secured in the last wave, what the enemy build threatens and which column your next item belongs in. Name one habit you want changed by the end of the lesson, like checking the shop before walking back to lane.',
        ],
      },
      {
        heading: 'Example lesson: what makes a Mid Boss attempt bad?',
        paragraphs: [
          'A bad Mid Boss attempt is one started without knowing where the enemy team is. A team walks into the pit with 2 members pushing a far lane and no vision of the approach. Find the moment the attempt started and walk backwards to the last information anyone had. Ask what the team gave up: a wave, a Walker, or farm about to come off a camp.',
          'A take-home exercise is to call 3 Mid Boss attempts in your next matches before the team commits, writing down what was known each time: enemy positions, the Urn state and your own cooldowns. An Ascendant coach adapts the exercise to your hero and lane, reviewed over screen share.',
        ],
      },
    ],
    prepare:
      'Preparation for Deadlock coaching is one hero pool and one honest question about the mid game. Name the broad area you play in first, because Deadlock matches on ping across Europe, North America, South America, Asia, Oceania and the Middle East. Send 2 heroes you play and 1 you want to learn, so the lesson covers builds you will actually use. Have your Steam name ready, since a live match needs a party invite. Bring one sentence about where matches turn, like the first Urn or the first Mid Boss attempt. Test voice and screen share, then hide private chat and notifications. Never send login details to anyone, including a coach from Duoly. Name the habit you want changed.',
    faq: [
      [
        'Which Deadlock lesson should I pick?',
        'Two lessons are open. Play and Learn is the live match for lane decisions, Urn runs and Mid Boss calls. Macro and Souls is the hour for farming and item timings.',
      ],
      [
        'How much does Deadlock coaching cost?',
        'A Deadlock lesson from Duoly costs {amount:learn}, whichever format you book. Play and Learn is billed per match, while Macro and Souls is billed by the hour, so a second hour costs the same as the first.',
      ],
      [
        'How long is a live Deadlock lesson?',
        'One full ranked match, running about 35 minutes, plus the short review your coach gives afterwards in the order chat, where the habit to carry into your next match is written down.',
      ],
      [
        'Can I focus on one hero?',
        'Yes, and a narrow goal works better. Name the hero and the lane matchup going wrong, then share the match over screen share.',
      ],
      [
        'Is coaching the same as booking a Deadlock duo?',
        'No. A duo is shared playing time priced per match. Coaching is one lesson with a stated goal and a habit to take into your next match.',
      ],
    ],
  },
};
