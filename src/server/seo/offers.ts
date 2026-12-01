import { servicesFor } from '../../design-reference/lib/catalog.js';
import { ranksOf } from '../../design-reference/lib/ranks.js';
import { serversFor } from '../../design-reference/lib/servers.js';
import { calculateQuote } from '../pricing';
import { organizationSchema } from '../../site/seo';
import { seatRule } from '../../contracts/seats';
import {
  BUNDLE_UNITS,
  QUANTITY_DISCOUNT_PERCENT,
  type QuoteContext,
} from '../../contracts/pricing';

/**
 * The selection a price example uses, without the customer's own choices. Teams
 * services are priced per seat, so a listed price only means something together
 * with the seats it covers (src/contracts/seats.ts). Minecraft has no regions:
 * the quote needs a server name and an edition instead (lib/servers.js).
 */
export function offerSelection(gameId: string, serviceId: string) {
  const seats = seatRule(gameId, serviceId).default;
  return {
    server:
      gameId === 'mc'
        ? 'Hypixel'
        : ((serversFor(gameId) as string[][])[0]![0] as string),
    ...(gameId === 'mc' ? { edition: 'Java' as const } : {}),
    ...(seats > 1 ? { seats } : {}),
  };
}

export const cleanCopy = (text: string) =>
  text
    .replaceAll('&', 'and')
    .replace(/[–—]/g, ' to ')
    .replace(/practis/g, 'practic');
// Same money format as the homepage and checkout: €10.99 or $10.99.
export const formatPrice = (amountMinor: number, currency: string) =>
  (currency === 'USD' ? '$' : '€') + (amountMinor / 100).toFixed(2);
// The hero price line: a plain price when every service costs the same per unit, otherwise the lowest one.
export function priceSummary(offers: ReturnType<typeof seoOffers>) {
  const first = [...offers].sort((a, b) => a.amountMinor - b.amountMinor)[0]!;
  const same = offers.every(
    (offer) =>
      offer.amountMinor === first.amountMinor && offer.unit === first.unit,
  );
  const cheapestByUnit = [...new Set(offers.map((offer) => offer.unit))].map(
    (unit) =>
      offers
        .filter((offer) => offer.unit === unit)
        .sort((a, b) => a.amountMinor - b.amountMinor)[0]!,
  );
  const sameUnitPrice = cheapestByUnit.every(
    (offer) => offer.amountMinor === first.amountMinor,
  );
  const prices = sameUnitPrice
    ? `${first.display} ${cheapestByUnit.map((offer) => `per ${offer.unit}`).join(' or ')}`
    : cheapestByUnit
        .map((offer) => `${offer.display} per ${offer.unit}`)
        .join(' or ');
  return `${same ? '' : 'From '}${prices}`;
}
// Flat-price service introductions must group by both price and billing unit.
export function activityPriceSummary(
  offers: ReturnType<typeof seoOffers>,
  coach = false,
) {
  const groups = new Map<string, typeof offers>();
  for (const offer of offers) {
    const key = `${offer.currency}:${offer.amountMinor}:${offer.unit}`;
    groups.set(key, [...(groups.get(key) ?? []), offer]);
  }
  const list = new Intl.ListFormat('en', {
    style: 'long',
    type: 'conjunction',
  });
  const prices = [...groups.values()].map((group) => {
    const names = [...new Set(group.map((offer) => offer.title))];
    return `${list.format(names)} ${names.length === 1 ? 'is' : 'are'} ${group[0]!.display} per ${group[0]!.unit}`;
  });
  const providers = [...new Set(offers.map((offer) => offer.provider))];
  const provider = providers[0]!;
  const withProvider =
    providers.length === 1
      ? ` with ${coach ? `${provider} coaches` : `${provider.replace(/^Verified/, 'verified')}s`}`
      : '';
  return `${prices.join('; ')}${withProvider}.`;
}
// Short coaching hero facts: coach ranks and how lessons are sold.
export function coachingFacts(offers: ReturnType<typeof seoOffers>) {
  const units = new Set(offers.map((offer) => offer.unit));
  return [
    'Play on your own account',
    units.size > 1
      ? 'Per game or by the hour'
      : units.has('hour')
        ? '1 hour lessons'
        : 'Priced per game',
    'Voice and screen share on Discord',
  ];
}
export function seoOffers(
  gameId: string,
  category: 'training' | 'gg' | 'teammate' | 'other',
  context: QuoteContext,
) {
  const modes = servicesFor(gameId).modes as {
    id: string;
    cat: string;
    title: string;
    tier: string;
    desc: string;
  }[];
  return modes
    .filter((mode) =>
      category === 'teammate'
        ? ['duo', 'social'].includes(mode.cat) && mode.id !== 'skirm'
        : mode.cat === category,
    )
    .flatMap((mode) => {
      const ranks = ranksOf(gameId, mode.id) as string[];
      return (ranks.length ? ranks : [undefined]).map((rank) => {
        const selection = {
          gameId,
          serviceId: mode.id,
          units: 1,
          ...offerSelection(gameId, mode.id),
          ...(rank ? { rank } : {}),
        };
        const quote = calculateQuote(selection, {
          ...context,
          firstCoachingSessionEligible: false,
        });
        return {
          id: mode.id,
          title: cleanCopy(mode.title),
          tier: cleanCopy(mode.tier),
          desc: cleanCopy(mode.desc),
          cat: mode.cat,
          rank: rank ? cleanCopy(rank) : '',
          /** Hired teammates the listed price covers; 1 for every duo service. */
          seats: quote.seats,
          provider: cleanCopy(mode.tier.split(' · ')[0]!).replace(
            / coach$/,
            '',
          ),
          unit: quote.unit,
          currency: quote.customer.currency,
          amountMinor: quote.customer.amountMinor,
          price: (quote.customer.amountMinor / 100).toFixed(2),
          display: formatPrice(
            quote.customer.amountMinor,
            quote.customer.currency,
          ),
          selection,
        };
      });
    });
}
/**
 * What a longer order of each service costs, quoted by the same calculator
 * checkout charges with. The game's main service sells the Bundles tab packs
 * (3, 5 and 10 units); every other service has the quantity picker, where 5
 * units is the one discounted step (src/contracts/pricing.ts). Only unranked
 * services are covered: a ranked service has no single total to show.
 */
export function multiUnitTotals(
  offers: ReturnType<typeof seoOffers>,
  context: QuoteContext,
) {
  const totals: Record<
    string,
    { units: number; percent: number; display: string }[]
  > = {};
  for (const offer of offers) {
    if (offer.rank || totals[offer.id]) continue;
    const { main } = servicesFor(offer.selection.gameId) as { main?: string };
    const bundle = offer.id === main;
    const units = bundle
      ? [...BUNDLE_UNITS]
      : Object.keys(QUANTITY_DISCOUNT_PERCENT).map(Number);
    totals[offer.id] = units
      .map((count) => {
        const quote = calculateQuote(
          {
            ...offer.selection,
            units: count,
            ...(bundle ? { bundle: true } : {}),
          },
          { ...context, firstCoachingSessionEligible: false },
        );
        return {
          units: count,
          percent: quote.quantityDiscountPercent,
          display: formatPrice(
            quote.customer.amountMinor,
            quote.customer.currency,
          ),
        };
      })
      .filter((step) => step.percent > 0);
  }
  return totals;
}
export function serviceSchema(
  name: string,
  path: string,
  offers: ReturnType<typeof seoOffers>,
  site: URL,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    url: new URL(path, site).href,
    provider: organizationSchema(site),
    offers: offers.map((offer) => ({
      '@type': 'Offer',
      name: `${offer.title}${offer.seats > 1 ? ` for ${offer.seats} teammates` : ''}${offer.rank ? `, ${offer.rank}` : ''}, per ${offer.unit}`,
      price: offer.price,
      priceCurrency: offer.currency,
      url: new URL('/#games', site).href,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: offer.price,
        priceCurrency: offer.currency,
        unitText: offer.unit,
      },
    })),
  };
}

export function faqSchema(items: [string, string][], path: string, site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
      url: new URL(path, site).href,
    })),
  };
}
