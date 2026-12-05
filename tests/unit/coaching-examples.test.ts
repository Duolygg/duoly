import { describe, expect, it } from 'vitest';
import { lessons } from '../../src/content/coaching';
import { sessionExamples } from '../../src/content/coaching-examples';
import {
  compareOthers,
  exampleOffers,
  sessionLead,
  withPrices,
} from '../../src/server/seo/coaching-examples';
import { seoOffers } from '../../src/server/seo/offers';
import { calculateQuote } from '../../src/server/pricing';
import { gameBySlug } from '../../src/site/games';

const currencies = ['EUR', 'USD'] as const;

describe('coaching example pricing', () => {
  for (const game of [
    'lol',
    'val',
    'mr',
    'rl',
    'fn',
    'tft',
    'apex',
    'cs2',
    'ow',
    'r6',
  ]) {
    for (const customerCurrency of currencies) {
      it(`${game} ${customerCurrency}: every training service has an example with the helper price and unit`, () => {
        const context = { customerCurrency, eurToUsd: 1.17 };
        const offers = seoOffers(game, 'training', context);
        const examples = exampleOffers(game, offers);
        expect(examples.map((example) => example.offer.id)).toEqual(
          offers.map((offer) => offer.id),
        );
        for (const { offer, example } of examples) {
          const quote = calculateQuote(offer.selection, context);
          expect(offer.unit).toBe(quote.unit);
          expect(offer.amountMinor).toBe(quote.customer.amountMinor);
          expect(example.steps).toHaveLength(4);
          expect(example.takeaways).toHaveLength(3);
          expect(sessionExamples[game]?.[offer.id]).toBe(example);
          // Every lesson is sold per game (2026-12-05), so no plan is timed
          // in clock minutes: each one opens with what happens before it.
          expect(offer.unit).toBe('game');
          expect(example.steps[0]?.at).toBe('Before');
          for (const step of example.steps)
            expect(step.at).not.toMatch(/\bmin\b/);
          // The price lives in the price grid once; the example lead names
          // the format and a goal and does not restate it (1 December 2026).
          const price = `${quote.customer.currency} ${quote.customer.amountMinor / 100}`;
          expect(sessionLead('Game', offer, example.goal)).not.toContain(price);
          for (const other of offers.filter((item) => item.id !== offer.id))
            expect(compareOthers(offers, offer.id)).toContain(other.title);
        }
      });
    }
  }
});

describe('coaching page copy prices', () => {
  for (const [slug, lesson] of Object.entries(lessons)) {
    const game = gameBySlug(slug)!;
    for (const customerCurrency of currencies) {
      it(`${slug} ${customerCurrency}: every price placeholder resolves to the helper price`, () => {
        const offers = seoOffers(game.id, 'training', {
          customerCurrency,
          eurToUsd: 1.17,
        });
        const copy = [
          lesson.format,
          lesson.prices,
          lesson.booking,
          lesson.prepare,
          ...lesson.steps,
          ...lesson.sections.flatMap((section) => section.paragraphs),
          ...lesson.faq.flat(),
        ];
        for (const text of copy) {
          const filled = withPrices(text, offers);
          expect(filled).not.toMatch(/\{price:|\{amount:/);
          for (const [, id] of text.matchAll(/\{price:([a-z0-9]+)\}/g)) {
            const offer = offers.find((item) => item.id === id)!;
            const quote = calculateQuote(offer.selection, {
              customerCurrency,
              eurToUsd: 1.17,
            });
            expect(filled).toContain(
              `${quote.customer.currency} ${quote.customer.amountMinor / 100} per ${quote.unit}`,
            );
          }
          for (const [, id] of text.matchAll(/\{amount:([a-z0-9]+)\}/g)) {
            const offer = offers.find((item) => item.id === id)!;
            const quote = calculateQuote(offer.selection, {
              customerCurrency,
              eurToUsd: 1.17,
            });
            expect(filled).toContain(
              `${quote.customer.currency} ${quote.customer.amountMinor / 100}`,
            );
          }
        }
        // Every price in the rendered copy must come from a resolved token.
        const rendered = copy.map((text) => withPrices(text, offers)).join(' ');
        const helperPrices = new Set(
          offers.flatMap((offer) => {
            const quote = calculateQuote(offer.selection, {
              customerCurrency,
              eurToUsd: 1.17,
            });
            return [`${quote.customer.amountMinor / 100}`];
          }),
        );
        for (const [, amount] of rendered.matchAll(
          /(?:EUR|USD|[€$])\s?(\d+(?:\.\d+)?)/g,
        ))
          expect(helperPrices).toContain(amount);
        expect(lesson.booking).not.toMatch(/0%|Step 1 is to/);
      });
    }
  }

  it('throws on a placeholder for a service the game does not sell', () => {
    const offers = seoOffers('mr', 'training', {
      customerCurrency: 'EUR',
      eurToUsd: 1.17,
    });
    expect(() => withPrices('{price:vod}', offers)).toThrow();
  });

  it('keeps example and page copy free of long dashes and ampersands', () => {
    const text = JSON.stringify([sessionExamples, lessons]);
    expect(text).not.toMatch(/[\u2013\u2014]| & /);
  });
});
