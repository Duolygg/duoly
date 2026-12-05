import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { calculateQuote } from '../../src/server/pricing';
import { formatPrice } from '../../src/server/seo/offers';
import { parseBookingPreferences } from '../../src/contracts/booking-link';
import { COACHING_PRICE } from '../../src/server/seo/teammate-facts';
import { renderLlms } from '../../src/server/seo/llms';
import { COMPARE_PATHS, INDEXABLE_PATHS } from '../../src/site/seo';
import { CONTENT_SOURCES, CONTENT_UPDATED } from '../../src/site/content-dates';
import {
  MARK_WORDS,
  type CompareRow,
  type CompareSource,
} from '../../src/content/compare-marks';
import {
  TAPIN_CHECKED,
  tapinExample,
  tapinFaq,
  tapinPairs,
  tapinRows,
  tapinSelection,
  tapinSources,
} from '../../src/content/tapin-comparison';
import {
  FIVERR_CHECKED,
  fiverrBuyerTotal,
  fiverrExample,
  fiverrExampleGig,
  fiverrFaq,
  fiverrRows,
  fiverrSources,
} from '../../src/content/fiverr-comparison';

const EUR = { eurToUsd: 1, customerCurrency: 'EUR' as const };
const source = (file: string) => readFileSync(file, 'utf8');

const PAGES: [string, string, string][] = [
  [
    '/compare/tapin',
    'src/pages/compare/tapin.astro',
    'src/content/tapin-comparison.ts',
  ],
  [
    '/compare/fiverr',
    'src/pages/compare/fiverr.astro',
    'src/content/fiverr-comparison.ts',
  ],
];

describe('the Tapin and Fiverr comparisons', () => {
  it('prices the Duoly examples through the checkout engine', () => {
    const duo = calculateQuote(tapinSelection as never, EUR);
    expect(tapinExample.amountMinor).toBe(duo.customer.amountMinor);
    expect(tapinExample.price).toBe(
      formatPrice(duo.customer.amountMinor, 'EUR'),
    );
    // The lesson example is the flat coaching game every coached game shares.
    expect(fiverrExample.price).toBe(COACHING_PRICE);
    expect(fiverrExample.unit).toBe('game');
    // Every Duoly cell in the League of Legends price pairs is engine output.
    for (const pair of tapinPairs) {
      expect(pair.duolyPrice).toMatch(/^€\d+\.\d{2} per (game|hour)$/);
      expect(pair.tapinPrice).toMatch(/^USD \d+\.\d{2} per /);
    }
  });

  it('books the exact Duoly examples the pages price', () => {
    for (const [href, gameId, serviceId] of [
      [tapinExample.href, 'lol', 'duo2'],
      [fiverrExample.href, 'lol', 'vod'],
    ] as const) {
      const url = new URL(href, 'https://duoly.gg');
      expect(url.pathname).toBe('/');
      expect(url.hash).toBe('#modes-h');
      expect(url.searchParams.get('game')).toBe(gameId);
      expect(url.searchParams.get('service')).toBe(serviceId);
      expect(
        parseBookingPreferences(url.searchParams, gameId, serviceId).invalid,
      ).toEqual([]);
    }
  });

  it('applies the published Fiverr buyer fee correctly', () => {
    // 5.5% plus the USD 3.50 small order fee under USD 200.
    expect(fiverrBuyerTotal(15)).toBe(19.33);
    expect(fiverrBuyerTotal(200)).toBe(211);
    expect(fiverrExampleGig.total).toBe('USD 19.33');
  });

  it('keeps every rival cell attached to a dated first-party source', () => {
    for (const [rows, sources, checked, host] of [
      [tapinRows, tapinSources, TAPIN_CHECKED, /(^|\.)tapin\.gg$/],
      [fiverrRows, fiverrSources, FIVERR_CHECKED, /(^|\.)fiverr\.com$/],
    ] as [CompareRow[], CompareSource[], string, RegExp][]) {
      expect(checked).toBe('2026-12-02');
      expect(rows.length).toBeGreaterThanOrEqual(10);
      for (const row of rows) {
        expect(
          sources.some((item) => item.url === row.rivalSource),
          row.label,
        ).toBe(true);
        expect(Object.keys(MARK_WORDS)).toContain(row.duoly);
        expect(Object.keys(MARK_WORDS)).toContain(row.rival);
      }
      for (const item of sources) {
        expect(new URL(item.url).hostname).toMatch(host);
        expect(item.accessed).toBe(checked);
      }
      // Fair to the rival: it is marked ahead where Duoly has nothing today.
      expect(
        rows.filter((row) => row.duoly === 'no' && row.rival === 'yes').length,
      ).toBeGreaterThanOrEqual(3);
      for (const row of rows.filter((row) => row.rival === 'unknown'))
        expect(row.rivalNote).toMatch(/not stated|no .* is stated/i);
    }
  });

  it('says plainly where the rival wins', () => {
    expect(source('src/pages/compare/tapin.astro')).toMatch(
      /Tapin wins on list price/,
    );
    expect(source('src/pages/compare/fiverr.astro')).toMatch(
      /Fiverr is the better choice/,
    );
  });

  it('claims nothing Duoly cannot defend about itself', () => {
    const duolyNotes = [...tapinRows, ...fiverrRows].map(
      (row) => row.duolyNote,
    );
    const reviewNote = duolyNotes.filter((note) => /review volume/.test(note));
    for (const note of reviewNote) expect(note).toContain('Duoly is new');
    for (const [, page, content] of PAGES) {
      const text = source(page) + source(content);
      // No hand-typed euro price, no Duoly rating, no Valorant offer.
      expect(text).not.toMatch(/€\d/);
      expect(text).not.toMatch(/AggregateRating|ratingValue/);
      expect(text).not.toMatch(/Valorant/);
    }
  });

  it('follows the customer copy rules', () => {
    for (const [path, page, content] of PAGES) {
      const copy = source(page) + source(content);
      expect(copy, path).not.toMatch(/[–—]/);
      expect(copy, path).not.toMatch(/ & |&amp;/);
      expect(copy, path).not.toMatch(/\bnot [^.!?\n]+, but /i);
      expect(copy, path).not.toMatch(
        /\b(delve|unlock|elevate|seamless|game-changer|whether you are)\b/i,
      );
      expect(
        (copy.match(/using Discord/gi) ?? []).length,
        path,
      ).toBeLessThanOrEqual(1);
      expect(
        (copy.match(/for example/gi) ?? []).length,
        path,
      ).toBeLessThanOrEqual(1);
    }
  });

  it('keeps the FAQ markup equal to the visible questions', () => {
    for (const [faq, page] of [
      [tapinFaq, 'src/pages/compare/tapin.astro'],
      [fiverrFaq, 'src/pages/compare/fiverr.astro'],
    ] as const) {
      expect(faq.length).toBeGreaterThanOrEqual(5);
      const text = source(page);
      expect(text).toMatch(/<Faq [^>]*items=\{(tapinFaq|fiverrFaq)\}/);
      expect(text).toMatch(/faqSchema\((tapinFaq|fiverrFaq),/);
    }
  });

  it('registers both pages for the sitemap, dates and llms.txt', () => {
    const llms = renderLlms();
    for (const [path] of PAGES) {
      expect(COMPARE_PATHS).toContain(path);
      expect(INDEXABLE_PATHS).toContain(path);
      expect(CONTENT_UPDATED[path]).toBe('2026-12-05');
      expect(CONTENT_SOURCES[path]).toBeDefined();
      expect(llms).toContain(path);
    }
  });
});
