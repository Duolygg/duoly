import { sessionExamples } from '../../content/coaching-examples';
import type { seoOffers } from './offers';
import { prosePrice } from './citable-answers';

type Offers = ReturnType<typeof seoOffers>;

export function exampleOffers(gameId: string, offers: Offers) {
  return offers.flatMap((offer) => {
    const example = sessionExamples[gameId]?.[offer.id];
    return example ? [{ offer, example }] : [];
  });
}

const priceOf = (offers: Offers, id: string) => {
  const offer = offers.find((item) => item.id === id);
  if (!offer) throw new Error(`No coaching price for ${id}`);
  return prosePrice(offer);
};

const amountOf = (offers: Offers, id: string) => {
  const offer = offers.find((item) => item.id === id);
  if (!offer) throw new Error(`No coaching price for ${id}`);
  return `${offer.currency === 'EUR' ? 'EUR' : 'USD'} ${Number(offer.price)}`;
};

// Copy writes {price:vod} for "EUR 12.99 per hour" and {amount:vod} for "EUR 12.99";
// the page fills in the checkout price and unit for the visitor's currency.
export const withPrices = (text: string, offers: Offers) =>
  text
    .replace(/\{price:([a-z0-9]+)\}/g, (_, id: string) => priceOf(offers, id))
    .replace(/\{amount:([a-z0-9]+)\}/g, (_, id: string) =>
      amountOf(offers, id),
    );

/** "an Apex Legends lesson", "a Valorant lesson". Exported so headings agree with the prose. */
export const article = (word: string) => (/^[AEIOU]/i.test(word) ? 'an' : 'a');

/**
 * First sentence of an example session: what the service is, who coaches it
 * and a realistic goal. The price lives in the price grid, so it is not
 * repeated here.
 */
export function sessionLead(
  gameName: string,
  offer: Offers[number],
  goal: string,
) {
  const coach = `${article(offer.provider)} ${offer.provider} coach`;
  const what =
    offer.id === 'learn'
      ? offer.unit === 'game'
        ? `one live ${gameName} game with ${coach}`
        : `a live 1-hour ${gameName} session with ${coach}`
      : `a 1-hour ${gameName} lesson with ${coach}`;
  return `${offer.title} is ${what} over voice and screen share. A realistic goal for one session is to ${goal.charAt(0).toLowerCase()}${goal.slice(1)}.`;
}

// Point to alternatives without repeating the price cards.
export function compareOthers(offers: Offers, id: string) {
  const rest = offers.filter((offer) => offer.id !== id);
  if (!rest.length)
    return 'Bring the recording that best shows the decision you want to unpack, and name the goal in the order chat before the session starts.';
  const names = [
    ...new Map(rest.map((offer) => [offer.id, offer.title])).values(),
  ];
  // The price grid above already names every price, so the card names only
  // the alternatives.
  const list = new Intl.ListFormat('en', { type: 'conjunction' }).format(names);
  return `${list} ${names.length > 1 ? 'cover' : 'covers'} a different focus. Name your goal in the order chat before the session starts.`;
}
