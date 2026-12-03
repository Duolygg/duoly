/**
 * The data behind /e-girls: which public profiles the grid shows, in which
 * order, and every price the page quotes.
 *
 * Prices come from seoOffers, the same quote checkout charges with, so the
 * page cannot show a number a customer would not pay. The structured data is
 * built from the exact list of priced elements the page renders
 * (`egirlPriced`), which is what scripts/seo-built.test.mjs holds a Service
 * node to.
 */
import type { PublicTeammateCard } from '../../contracts/teammate-profile';
import { servicesFor } from '../../design-reference/lib/catalog.js';
import { SITE_GAMES } from '../../site/games';
import { gameHasSupply } from '../../site/supply';
import { CONTENT_DATES, organizationSchema } from '../../site/seo';
import { plain } from '../../components/seo/rich';
import {
  EGIRLS_PATH,
  EGIRLS_TITLE,
  FEATURED_EGIRLS,
} from '../../content/e-girls';
import { ALT_METHODS, CARD_WALLETS } from './booking';
import { faqSchema, seoOffers, serviceSchema } from './offers';

/** Every price on the page is quoted in euro, like the profiles and the directory. */
export const EGIRL_CONTEXT = {
  customerCurrency: 'EUR' as const,
  eurToUsd: 1,
};

/**
 * Gamer Girl cards only, the curated profiles first in the owner's order, then
 * everybody else in the order the directory returned them.
 */
export function egirlCards(
  cards: PublicTeammateCard[],
  featured: readonly string[] = FEATURED_EGIRLS,
): PublicTeammateCard[] {
  const girls = cards.filter((card) => card.gamerGirl === true);
  const seen = new Set<string>();
  const unique = girls.filter((card) =>
    seen.has(card.slug) ? false : (seen.add(card.slug), true),
  );
  const lead = featured.flatMap(
    (slug) => unique.find((card) => card.slug === slug) ?? [],
  );
  const rest = unique.filter((card) => !featured.includes(card.slug));
  return [...lead, ...rest];
}

type Offer = ReturnType<typeof seoOffers>[number];

/** The catalog's US-English fixes for display, beside offers.ts cleanCopy. */
const us = (text: string) =>
  text.replace(/judgement/g, 'judgment').replace(/\bPractis/g, 'Practic');
const display = (offer: Offer): Offer => ({
  ...offer,
  desc: us(offer.desc),
  tier: us(offer.tier),
});

/** One card per service: a ranked service shows its cheapest rank as "From". */
export interface EgirlPriceCard {
  gameId: string;
  offer: Offer;
  /** True when the price follows the customer's rank. */
  ranked: boolean;
}

/** The Gamer Girl services a game sells, in the order the page lists them. */
const PLAY_SERVICES = ['gg1', 'gg2', 'gg1v1', 'ggbuddy', 'gghype'] as const;
export const LEAD_GAME = 'lol';

function cheapestPerService(gameId: string, ids: readonly string[]) {
  const offers = [
    ...seoOffers(gameId, 'gg', EGIRL_CONTEXT),
    ...seoOffers(gameId, 'teammate', EGIRL_CONTEXT),
  ];
  return ids.flatMap((id) => {
    const rows = offers
      .filter((offer) => offer.id === id)
      .sort((a, b) => a.amountMinor - b.amountMinor);
    const first = rows[0];
    return first
      ? [
          {
            gameId,
            offer: display(first),
            ranked: rows.some((row) => row.rank),
          },
        ]
      : [];
  });
}

/** League of Legends: every Gamer Girl service the catalog sells there. */
export const playCards = (): EgirlPriceCard[] =>
  cheapestPerService(LEAD_GAME, PLAY_SERVICES);

/**
 * The other games where Gamer Girl Duo is sold and a registered player covers
 * the game, with Gamer Girl Duo and the cheapest Gamer Girl Ranked.
 */
export const otherGames = () =>
  SITE_GAMES.filter(
    (game) =>
      game.id !== LEAD_GAME &&
      game.id !== 'social' &&
      gameHasSupply(game.slug) &&
      (servicesFor(game.id).modes as { id: string }[]).some(
        (mode) => mode.id === 'gg1',
      ),
  ).map((game) => ({
    game,
    cards: cheapestPerService(game.id, ['gg1', 'gg2']),
  }));

/** Social: every activity, all sold by the hour. */
export const hangCards = (): EgirlPriceCard[] =>
  seoOffers('social', 'gg', EGIRL_CONTEXT).map((offer) => ({
    gameId: 'social',
    offer: display(offer),
    ranked: false,
  }));

/** Every priced element on the page, in page order. */
export function egirlPriced() {
  return [
    ...playCards(),
    ...otherGames().flatMap((entry) => entry.cards),
    ...hangCards(),
  ];
}

const cheapest = (cards: EgirlPriceCard[], unit?: string) =>
  cards
    .map((card) => card.offer)
    .filter((offer) => !unit || offer.unit === unit)
    .sort((a, b) => a.amountMinor - b.amountMinor)[0]!;

/** The figures the copy in src/content/e-girls.ts is written around. */
export function egirlFacts(
  autoCancelMinutes: number,
  rerolls: number,
  rerollMinutes: number,
) {
  const play = playCards();
  const games = [...play, ...otherGames().flatMap((entry) => entry.cards)];
  const hang = hangCards();
  const floor = cheapest(games, 'game');
  const ranked = play.find((card) => card.offer.id === 'gg2')!.offer;
  return {
    gameFrom: floor.display,
    gameFromName: SITE_GAMES.find((game) => game.id === floor.selection.gameId)!
      .name,
    socialFrom: cheapest(hang).display,
    lolDuo: play.find((card) => card.offer.id === 'gg1')!.offer.display,
    lolRanked: ranked.display,
    rankedTier: ranked.tier.split(' · ')[1] ?? ranked.tier,
    rerolls,
    rerollMinutes,
    autoCancelMinutes,
    otherGames: otherGames().map((entry) => entry.game.name),
    methods: `card, ${[...CARD_WALLETS, ...ALT_METHODS].join(', ')}`,
  };
}

/**
 * The page's three JSON-LD blocks: the collection of shown profiles that pass
 * the profile quality rule (`indexable`), the Service with every priced
 * element in page order, and the visible questions word for word.
 */
export function egirlSchemas(input: {
  girls: PublicTeammateCard[];
  indexable: string[];
  description: string;
  faq: [string, string][];
  site: URL;
}) {
  const { site } = input;
  const indexed = new Set(input.indexable);
  const listed = input.girls.filter((girl) => indexed.has(girl.slug));
  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: EGIRLS_TITLE.replace(/ \| Duoly$/, ''),
    url: new URL(EGIRLS_PATH, site).href,
    description: input.description,
    dateModified: CONTENT_DATES[EGIRLS_PATH],
    isPartOf: { '@id': new URL('/#website', site).href },
    publisher: organizationSchema(site),
    ...(listed.length
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: listed.length,
            itemListElement: listed.map((girl, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: new URL(`/teammates/${encodeURIComponent(girl.slug)}`, site)
                .href,
            })),
          },
        }
      : {}),
  };
  const service = serviceSchema(
    'Gamer Girl sessions on Duoly',
    EGIRLS_PATH,
    egirlPriced().map((card) => card.offer),
    site,
  );
  const faq = faqSchema(
    input.faq.map(([question, answer]) => [question, plain(answer)]),
    EGIRLS_PATH,
    site,
  );
  return [collection, service, faq] as const;
}
