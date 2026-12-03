import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { PublicTeammateCard } from '../../src/contracts/teammate-profile';
import * as copy from '../../src/content/e-girls';
import {
  EGIRLS_H1,
  EGIRLS_PATH,
  EGIRLS_TITLE,
  FEATURED_EGIRLS,
  egirlDescription,
} from '../../src/content/e-girls';
import {
  EGIRL_CONTEXT,
  egirlCards,
  egirlFacts,
  egirlOptions,
  egirlPriced,
  egirlSchemas,
  hangCards,
  otherGames,
  playCards,
} from '../../src/server/seo/e-girls';
import { seoOffers } from '../../src/server/seo/offers';
import { FREE_REROLLS, REROLL_MINUTES } from '../../src/server/seo/booking';
import { AUTO_CANCEL_MINUTES } from '../../src/server/seo/fees';
import { fixtureCards } from '../../src/server/teammates/profile-fixtures';
import {
  CONTENT_DATES,
  INDEXABLE_PATHS,
  serializeJsonLd,
} from '../../src/site/seo';

const SITE = new URL('https://duoly.gg');
const facts = egirlFacts(AUTO_CANCEL_MINUTES, FREE_REROLLS, REROLL_MINUTES);
const page = readFileSync('src/pages/e-girls.astro', 'utf8');
const fixtures = fixtureCards({ limit: 100 });

const card = (slug: string, gamerGirl: boolean): PublicTeammateCard =>
  ({
    slug,
    name: slug,
    avatar: '/avatars/a.svg',
    accent: 'violet',
    game: 'social',
    games: ['social'],
    languages: ['English'],
    vibeTags: [],
    online: false,
    gamerGirl,
    tier: 'Verified',
    quote: null,
    rating: null,
  }) as unknown as PublicTeammateCard;

/** Every visible string the copy module can produce, with the real facts filled in. */
function allCopy(): string[] {
  const out: string[] = [];
  const walk = (value: unknown): void => {
    if (typeof value === 'string') out.push(value);
    else if (typeof value === 'function') walk(value(facts));
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object')
      Object.values(value).forEach(walk);
  };
  for (const [name, value] of Object.entries(copy)) {
    if (name === 'FEATURED_EGIRLS' || name === 'EGIRLS_PATH') continue;
    walk(value);
  }
  return out;
}

describe('/e-girls metadata', () => {
  it('is indexable, self-canonical and dated', () => {
    expect(EGIRLS_PATH).toBe('/e-girls');
    expect(INDEXABLE_PATHS).toContain('/e-girls');
    // SiteLayout derives the canonical from the request path on the live origin.
    expect(page).toMatch(/<SiteLayout\b(?![^>]*\bcanonical=)/);
    expect(page).toContain('indexing="index, follow"');
    expect(CONTENT_DATES['/e-girls']).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('keeps the owner title within 60 characters and the brief H1', () => {
    expect(EGIRLS_TITLE).toBe(
      'Play with E-Girls: Verified Gamer Girls on Voice | Duoly',
    );
    expect(EGIRLS_TITLE.length).toBeLessThanOrEqual(60);
    expect(EGIRLS_H1).toBe('Play with an e-girl');
  });

  it('writes a description around 150 characters with the real from-price', () => {
    const description = egirlDescription(facts);
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(description).toContain('18+');
    expect(description).toContain('Discord voice');
    expect(description).toContain(facts.gameFrom);
    expect(description).toContain(facts.socialFrom);
    expect(description).toMatch(/per game/);
    expect(description).toMatch(/per hour/);
  });
});

describe('/e-girls structured data', () => {
  const girls = egirlCards(fixtures);
  const [collection, service, faq] = egirlSchemas({
    girls,
    indexable: girls.map((girl) => girl.slug),
    description: egirlDescription(facts),
    faq: copy.egirlFaq(facts),
    site: SITE,
  });

  it('serializes to JSON-LD that parses back to the same objects', () => {
    for (const schema of [collection, service, faq])
      expect(JSON.parse(serializeJsonLd(schema))).toEqual(
        JSON.parse(JSON.stringify(schema)),
      );
    expect(collection['@type']).toBe('CollectionPage');
    expect(collection.url).toBe('https://duoly.gg/e-girls');
    expect(collection.dateModified).toBe(CONTENT_DATES['/e-girls']);
    expect(service['@type']).toBe('Service');
    expect(faq['@type']).toBe('FAQPage');
  });

  it('lists only Gamer Girl profiles, in grid order', () => {
    const list = (
      collection as {
        mainEntity?: { itemListElement: { url: string }[] };
      }
    ).mainEntity!.itemListElement.map((item) => item.url);
    expect(list).toEqual(
      girls.map((girl) => `https://duoly.gg/teammates/${girl.slug}`),
    );
  });

  it('omits profiles that fail the quality rule from the list', () => {
    const [none] = egirlSchemas({
      girls,
      indexable: [],
      description: 'x',
      faq: [],
      site: SITE,
    });
    expect('mainEntity' in none).toBe(false);
  });

  it('offers exactly the engine prices the page renders', () => {
    expect(service.offers.map((offer) => offer.price)).toEqual(
      egirlPriced().map((card) => card.offer.price),
    );
  });
});

describe('/e-girls grid', () => {
  it('shows Gamer Girls only', () => {
    const girls = egirlCards(fixtures);
    expect(girls.length).toBeGreaterThan(0);
    expect(girls.every((girl) => girl.gamerGirl === true)).toBe(true);
    expect(girls.length).toBe(
      fixtures.filter((c) => c.gamerGirl === true).length,
    );
  });

  it('puts the featured slugs first, in the owner order, then the rest as loaded', () => {
    const cards = [
      card('zara', true),
      card('blubi', true),
      card('teammate-boy', false),
      card('valerie', true),
      card('anna', true),
      card('maelle', true),
      card('itskeikooo', false),
    ];
    expect(egirlCards(cards).map((c) => c.slug)).toEqual([
      'valerie',
      'maelle',
      'blubi',
      'zara',
      'anna',
    ]);
  });

  it('skips missing featured profiles and duplicates', () => {
    const cards = [card('charmy-2', true), card('charmy-2', true)];
    expect(egirlCards(cards).map((c) => c.slug)).toEqual(['charmy-2']);
  });

  it('keeps the featured list the owner gave', () => {
    expect(FEATURED_EGIRLS).toEqual([
      'valerie',
      'maelle',
      'charmy-2',
      'itskeikooo',
      'blubi',
    ]);
  });
});

describe('/e-girls prices come from the engine', () => {
  const engine = (gameId: string, id: string) =>
    [
      ...seoOffers(gameId, 'gg', EGIRL_CONTEXT),
      ...seoOffers(gameId, 'teammate', EGIRL_CONTEXT),
    ]
      .filter((offer) => offer.id === id)
      .sort((a, b) => a.amountMinor - b.amountMinor)[0]!;

  it('quotes every price card at the engine price', () => {
    for (const { gameId, offer } of [
      ...playCards(),
      ...otherGames().flatMap((entry) => entry.cards),
    ]) {
      const quote = engine(gameId, offer.id);
      expect(offer.amountMinor).toBe(quote.amountMinor);
      expect(offer.display).toBe(quote.display);
    }
    expect(hangCards().map((c) => c.offer.amountMinor)).toEqual(
      seoOffers('social', 'gg', EGIRL_CONTEXT).map((o) => o.amountMinor),
    );
  });

  it('builds the copy figures from those prices', () => {
    const all = egirlPriced().map((c) => c.offer);
    const games = all.filter((o) => o.unit === 'game');
    const cheapestGame = Math.min(...games.map((o) => o.amountMinor));
    expect(facts.gameFrom).toBe(
      games.find((o) => o.amountMinor === cheapestGame)!.display,
    );
    expect(facts.socialFrom).toBe(
      seoOffers('social', 'gg', EGIRL_CONTEXT)
        .map((o) => o.display)
        .sort()[0],
    );
    expect(facts.lolDuo).toBe(engine('lol', 'gg1').display);
    expect(facts.lolRanked).toBe(engine('lol', 'gg2').display);
  });

  it('types no price into the page or its copy', () => {
    const source =
      page +
      readFileSync('src/content/e-girls.ts', 'utf8').replace(
        /\$\{[^}]*\}/g,
        '',
      );
    expect(source).not.toMatch(/[€$£]\s?\d/);
  });
});

describe('/e-girls copy rules', () => {
  const text = allCopy();
  const prose = text.join('\n');

  it('never says rent or hire, nor anything dating-like', () => {
    expect(prose).not.toMatch(/\b(rent|rental|renting|hire|hiring|hired)\b/i);
    expect(prose).not.toMatch(/\b(girlfriend|date|dating|romance)\b/i);
    expect(page).not.toMatch(/>[^<]*\b(rent|hire)\b[^<]*</i);
  });

  it('uses the house punctuation and no hidden machinery', () => {
    expect(prose).not.toMatch(/[\u2013\u2014]|&(?!\w+;)/);
    expect(prose).not.toMatch(/\bnot\b[^.]*,\s*but\b/i);
    expect(prose).not.toMatch(
      /pricing engine|generated from|repository|database|fixture/i,
    );
    expect(prose.match(/using Discord/g)?.length ?? 0).toBeLessThanOrEqual(1);
  });

  it('repeats no sentence of eight words or more', () => {
    const sentences = prose
      .replace(/\*\*|\[|\]\([^)]*\)/g, '')
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.split(/\s+/).length >= 8);
    const seen = new Set<string>();
    const repeats = sentences.filter((s) =>
      seen.has(s) ? true : (seen.add(s), false),
    );
    expect(repeats).toEqual([]);
  });
});

describe('egirlOptions', () => {
  const link = (gameId: string, pick: { service?: string; tab?: string }) =>
    `/?game=${gameId}&${pick.service ? `service=${pick.service}` : `tab=${pick.tab}`}`;

  it('gives every approved game its own bookable services, Social last', () => {
    const groups = egirlOptions(
      { game: 'social', games: ['social', 'val'] },
      link,
    );
    expect(groups.map((g) => g.gameId)).toEqual(['val', 'social']);
    const val = groups[0]!;
    expect(val.options.map((o) => o.id)).toEqual(['gg1', 'gg2']);
    for (const o of val.options) {
      expect(o.href).toBe(`/?game=val&service=${o.id}`);
      expect(o.price).toMatch(/^€\d/);
      expect(o.note.length).toBeGreaterThan(0);
    }
    const social = groups[1]!;
    expect(social.social).toBe(true);
    expect(social.options.map((o) => o.id)).toEqual(['chat', 'watch', 'sleep']);
    expect(social.more).toBe('/?game=social&tab=gg');
  });

  it('prices each button with the same engine as checkout', () => {
    const [val] = egirlOptions({ game: 'val', games: [] }, link);
    const offers = seoOffers('val', 'gg', EGIRL_CONTEXT);
    for (const o of val!.options) {
      const engine = offers
        .filter((offer) => offer.id === o.id)
        .sort((a, b) => a.amountMinor - b.amountMinor)[0];
      expect(engine?.display).toBe(o.price);
    }
  });
});
