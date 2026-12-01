import { BUNDLE_UNITS, quantityDiscountPercent } from '../../contracts/pricing';
import { servicesFor } from '../../design-reference/lib/catalog.js';
import { SITE_GAMES } from '../../site/games';
import { cleanCopy, type seoOffers } from './offers';

type Offers = ReturnType<typeof seoOffers>;

export function prosePrice(offer: Offers[number]) {
  return `${offer.currency === 'EUR' ? 'EUR' : 'USD'} ${Number(offer.price)} per ${offer.unit}`;
}

export function offerList(offers: Offers) {
  return new Intl.ListFormat('en', { type: 'conjunction' }).format(
    [...new Set(offers.map((offer) => offer.id))].map((id) => {
      const offer = offers
        .filter((item) => item.id === id)
        .sort((a, b) => a.amountMinor - b.amountMinor)[0]!;
      return `${offer.title} ${offer.rank ? 'starting at' : 'at'} ${prosePrice(offer)}${offer.rank ? ` for ${offer.rank} customers` : ''}`;
    }),
  );
}

/**
 * The game's main service by name: the one its Bundles tab is built from.
 *
 * Copy used to say "the main service", which is the catalog's word for it and
 * not a thing a reader can point at. The name comes from the catalog, so the
 * sentence and the Bundles tab always agree.
 */
export function mainServiceTitle(gameId: string) {
  const { main, modes } = servicesFor(gameId) as {
    main: string;
    modes: { id: string; title: string }[];
  };
  const mode = modes.find((item) => item.id === main);
  return mode ? cleanCopy(mode.title) : '';
}

/**
 * The discount ladder, in full, from the engine that charges it.
 *
 * The bundle row used to name only what it changed against the quantity row (3
 * units and 10), because a bundle of 5 carries the same percentage as an
 * ordinary order of 5 (src/contracts/pricing.ts). Leaving 5 out of the bundle
 * ladder read as an omission beside the price cards, which show all three
 * bundle chips, so the row states its whole ladder and repeats the 20%.
 *
 * The quantity sentence names who it is about. "Book 1 to 5 games, and 5 take
 * 20% off" sat directly beside a bundle ladder of 3, 5 and 10 on the same
 * grid, so a reader had two ranges for one picker. Only the main service sells
 * bundles, so the picker sentence covers everything else and the bundle
 * sentence names the service it belongs to.
 */
export function quantityAnswer(offers: Offers) {
  const offer = offers[0]!;
  const unit = offer.unit === 'hour' ? 'hours' : 'games';
  const bundle = BUNDLE_UNITS.map(
    (units, index) =>
      `${quantityDiscountPercent(units, { bundle: true })}% off ${units}${index === 0 ? ` ${unit}` : ''}`,
  );
  const main = mainServiceTitle(offer.selection.gameId);
  const ladder = `${bundle.slice(0, -1).join(', ')} and ${bundle.at(-1)}`;
  if (offer.cat === 'training')
    return 'Quantity discounts and bundles do not apply to coaching.';
  return main
    ? `Teammate services without bundles book 1 to 5 ${unit}, and 5 ${unit} take ${quantityDiscountPercent(5)}% off. ${main} offers bundles: ${ladder}.`
    : `Book 1 to 5 ${unit}, where 5 ${unit} take ${quantityDiscountPercent(5)}% off. Bundles take ${ladder}.`;
}

/**
 * The bundle ladder written per bundle rather than per discount: "3 games save
 * 10%, 5 save 20% and 10 save 25%". Same figures as `quantityAnswer`, from the
 * same helper, in the shape a closing summary wants.
 */
export function savingLadder(offers: Offers) {
  const unit = offers[0]!.unit === 'hour' ? 'hours' : 'games';
  const saves = BUNDLE_UNITS.map(
    (units, index) =>
      `${units}${index === 0 ? ` ${unit}` : ''} save ${quantityDiscountPercent(units, { bundle: true })}%`,
  );
  return `${saves.slice(0, -1).join(', ')} and ${saves.at(-1)}`;
}

export function pricesAnswer(gameId: string, offers: Offers, coach: boolean) {
  const name = SITE_GAMES.find((game) => game.id === gameId)?.name ?? gameId;
  if (coach && !offers.some((offer) => offer.id === 'learn'))
    return `${offers[0]!.title} gives you an hour to work through your recording and compare the decisions before you spent your gold. Bring the full game so the review can follow your econ, rolling and comp pivots.`;
  if (coach)
    return offers.every((offer) => offer.unit === 'hour')
      ? `Your ${name} lesson is booked by the hour, including time spent reviewing decisions and answering questions. For live play, the number of matches depends on game length and how much you stop to discuss.`
      : `Choose the ${name} lesson for the problem you want to work on. Play and Learn is priced per game; the focused lessons are hourly, with time to pause, ask questions and practice.`;
  // The note directly under the same grid states the discount ladder in full,
  // so an intro that also stated it printed the sentence twice inside one
  // section. The intro says what to choose; the note says what it costs.
  return offers.some((offer) => offer.rank)
    ? `Choose your mode, then check the ranked price for your rank. The quantity discount applies to casual games too.`
    : `Choose the session and how much time you want to book. Agree on voice and a start time in the order chat.`;
}

/**
 * The closing paragraph of a coaching page: what to bring to the first lesson,
 * in this game's own terms. One sentence per game, written once; the booking
 * mechanics live in the steps and the price lives in the price grid.
 */
export function closingAnswer(gameName: string) {
  const bring: Record<string, string> = {
    Valorant:
      'Bring the agent you actually queue and the round you keep losing. A B site retake that never trades is a perfect first clip.',
    'League of Legends':
      'Bring one matchup and one wave you misplayed. A recall that handed over two plates tells a coach more than a full scoreboard.',
    'Rocket League':
      'Bring one Doubles replay and the rebound you keep chasing. Your coach works out the recovery with you.',
    Fortnite:
      'Bring the mode you play and one fight you lost. A box fight that ended on a fast edit is enough to build a drill around.',
    'Teamfight Tactics':
      'Bring one full game and mark the two stages where you spent gold, such as a roll down at stage 3.',
    'Apex Legends':
      'Bring one rotation and the fight it led into. A crossing that pulled in a third squad shows exactly where the plan broke.',
    'Marvel Rivals':
      'Bring your hero and one team fight. An ultimate nobody followed is the clearest clip you can send.',
    'Counter-Strike 2':
      'Bring one demo and two round numbers. An execute nobody followed up is a strong place to start.',
    'Overwatch 2':
      'Bring your role and one team fight. An engage your team never joined shows the cooldown story in seconds.',
    'Rainbow Six Siege':
      'Bring one map and one site. A retake that arrived a few seconds late is the round worth rewinding.',
    'Call of Duty':
      'Bring your mode and one rotation. A move that started after the circle closed is the clip to send.',
    'Dota 2':
      'Bring your position and one item timing. A Black King Bar bought after the fight it was meant for makes a sharp first replay.',
    Minecraft:
      'Bring your mode, your combat version and one lost fight. That is enough to build an hour of drills around.',
    'World of Warcraft':
      'Bring your spec and one pull that went wrong. A cast nobody had a kick for is where a Mythic+ review starts.',
    Deadlock:
      'Bring your hero and one mid game moment. A Mid Boss attempt without vision is a good first clip.',
  };
  return `${bring[gameName] ?? 'Bring one situation from your own games.'} You stay on your own account the whole time.`;
}

/**
 * Second closing paragraph: how a booking finishes. Two short sentences that
 * appear once per page; prices stay in the price grid.
 */
export function closingDetail(offers: Offers) {
  const coach = offers[0]!.cat === 'training';
  return coach
    ? 'You pay once on duoly.gg, then meet your coach in the order chat to set the time. Cancellation and refund rules are in the terms.'
    : 'You pay once on duoly.gg, then agree a start time with your teammate in the order chat. Cancellation and refund rules are in the terms.';
}

/**
 * The line under every price grid: what one price buys and what moves it.
 * Stated once per grid, with no payment or voice chat boilerplate; the booking
 * steps carry those.
 */
export function priceNote(offers: Offers, coach = false) {
  const ranked = offers.some((offer) => offer.rank);
  const unit = offers[0]!.unit === 'hour' ? 'hour' : 'game';
  if (coach) {
    const units = new Set(offers.map((offer) => offer.unit));
    const covers = units.size > 1 ? 'one game or one hour' : `one ${unit}`;
    return `Each price covers ${covers} with your coach. Your rank does not change it, and coaching has no bundle discount.`;
  }
  if (offers[0]!.cat === 'other')
    return `Each price covers one ${unit} for the whole group. ${ranked ? 'Ranked group prices follow your own rank.' : 'Every rank pays the same.'}`;
  return `Each price covers one ${unit}. ${ranked ? 'Your own rank sets the ranked price.' : 'Every rank pays the same.'} ${quantityAnswer(offers)}`;
}
