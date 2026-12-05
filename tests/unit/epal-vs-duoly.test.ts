import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { calculateQuote } from '../../src/server/pricing';
import { formatPrice } from '../../src/server/seo/offers';
import { parseBookingPreferences } from '../../src/contracts/booking-link';
import { renderLlms } from '../../src/server/seo/llms';
import { COMPARE_PATHS, INDEXABLE_PATHS } from '../../src/site/seo';
import { CONTENT_SOURCES, CONTENT_UPDATED } from '../../src/site/content-dates';
import { MARK_WORDS } from '../../src/content/compare-marks';
import { CHECKED } from '../../src/content/epal-comparison';
import {
  EPAL_VS_CHECKED,
  EPAL_VS_PATH,
  epalVsExample,
  epalVsFaq,
  epalVsPairs,
  epalVsRows,
  epalVsSelection,
  epalVsSources,
} from '../../src/content/epal-vs-duoly';

const EUR = { eurToUsd: 1, customerCurrency: 'EUR' as const };
const PAGE = 'src/pages/compare/duoly-vs-e-pal.astro';
const CONTENT = 'src/content/epal-vs-duoly.ts';
const source = (file: string) => readFileSync(file, 'utf8');

describe('the Duoly vs E-Pal comparison', () => {
  it('prices the Duoly example through the checkout engine', () => {
    const duo = calculateQuote(epalVsSelection as never, EUR);
    expect(epalVsExample.amountMinor).toBe(duo.customer.amountMinor);
    expect(epalVsExample.price).toBe(
      formatPrice(duo.customer.amountMinor, 'EUR'),
    );
    for (const pair of epalVsPairs)
      expect(pair.duolyPrice).toMatch(/^€\d+\.\d{2} per (game|hour)$/);
  });

  it('books the exact Duoly example the page prices', () => {
    const url = new URL(epalVsExample.href, 'https://duoly.gg');
    expect(url.pathname).toBe('/');
    expect(url.hash).toBe('#modes-h');
    expect(url.searchParams.get('game')).toBe('lol');
    expect(url.searchParams.get('service')).toBe('duo2');
    expect(
      parseBookingPreferences(url.searchParams, 'lol', 'duo2').invalid,
    ).toEqual([]);
  });

  it('keeps every E-Pal cell attached to a dated first-party source', () => {
    // The same reading of E-Pal's pages as the alternatives list.
    expect(EPAL_VS_CHECKED).toBe(CHECKED);
    expect(epalVsRows.length).toBeGreaterThanOrEqual(10);
    for (const row of epalVsRows) {
      expect(
        epalVsSources.some((item) => item.url === row.rivalSource),
        row.label,
      ).toBe(true);
      expect(Object.keys(MARK_WORDS)).toContain(row.duoly);
      expect(Object.keys(MARK_WORDS)).toContain(row.rival);
    }
    for (const item of epalVsSources) {
      expect(new URL(item.url).hostname).toMatch(/(^|\.)epal\.gg$/);
      expect(item.accessed).toBe(EPAL_VS_CHECKED);
    }
    // Fair to the rival: it is marked ahead where Duoly has nothing today.
    expect(
      epalVsRows.filter((row) => row.duoly === 'no' && row.rival === 'yes')
        .length,
    ).toBeGreaterThanOrEqual(3);
    for (const row of epalVsRows.filter((row) => row.rival === 'unknown'))
      expect(row.rivalNote).toMatch(/not stated|no .* is stated/i);
  });

  it('says plainly where E-Pal wins', () => {
    expect(source(PAGE)).toMatch(/E-Pal wins on choice/);
    expect(source(PAGE)).toMatch(/E-Pal has the edge/);
  });

  it('claims nothing Duoly cannot defend about itself', () => {
    for (const note of epalVsRows
      .map((row) => row.duolyNote)
      .filter((note) => /review volume/.test(note)))
      expect(note).toContain('Duoly is new');
    const text = source(PAGE) + source(CONTENT);
    // No hand-typed euro price and no Duoly rating.
    expect(text).not.toMatch(/€\d/);
    expect(text).not.toMatch(/AggregateRating|ratingValue/);
  });

  it('follows the customer copy rules', () => {
    const copy = source(PAGE) + source(CONTENT);
    expect(copy).not.toMatch(/[–—]/);
    expect(copy).not.toMatch(/ & |&amp;/);
    expect(copy).not.toMatch(/\bnot [^.!?\n]+, but /i);
    expect(copy).not.toMatch(
      /\b(delve|unlock|elevate|seamless|game-changer|whether you are)\b/i,
    );
    expect((copy.match(/for example/gi) ?? []).length).toBeLessThanOrEqual(1);
  });

  it('keeps the FAQ markup equal to the visible questions', () => {
    expect(epalVsFaq.length).toBeGreaterThanOrEqual(5);
    const text = source(PAGE);
    expect(text).toMatch(/<Faq [^>]*items=\{epalVsFaq\}/);
    expect(text).toMatch(/faqSchema\(epalVsFaq,/);
  });

  it('registers the page for the sitemap, dates and llms.txt', () => {
    expect(EPAL_VS_PATH).toBe('/compare/duoly-vs-e-pal');
    expect(COMPARE_PATHS).toContain(EPAL_VS_PATH);
    expect(INDEXABLE_PATHS).toContain(EPAL_VS_PATH);
    expect(CONTENT_UPDATED[EPAL_VS_PATH]).toBe('2026-12-05');
    expect(CONTENT_SOURCES[EPAL_VS_PATH]).toContain(PAGE);
    expect(renderLlms()).toContain(EPAL_VS_PATH);
  });

  it('is linked from the alternatives list and the other comparisons', () => {
    for (const file of [
      'src/pages/compare/e-pal.astro',
      'src/pages/compare/tapin.astro',
      'src/pages/compare/fiverr.astro',
      'src/pages/blog/index.astro',
    ])
      expect(source(file), file).toContain(`"${EPAL_VS_PATH}"`);
  });
});
