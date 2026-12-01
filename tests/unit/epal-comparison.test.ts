import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { calculateQuote } from '../../src/server/pricing';
import { parseBookingPreferences } from '../../src/contracts/booking-link';
import {
  CHECKED,
  CHECKED_LABEL,
  NOT_STATED,
  PLATFORMS,
  comparisonExample,
  comparisonRows,
  comparisonSelection,
  faq,
  sources,
} from '../../src/content/epal-comparison';

const eur = (minor: number) =>
  new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(
    minor / 100,
  );
const page = () => readFileSync('src/pages/compare/e-pal.astro', 'utf8');

describe('E-Pal alternatives and E-Pal vs Duoly', () => {
  it('shows the price the checkout calculator charges, once', () => {
    const quote = calculateQuote(comparisonSelection, {
      eurToUsd: 1,
      customerCurrency: 'EUR',
    });
    expect(comparisonExample.amountMinor).toBe(quote.customer.amountMinor);
    expect(comparisonExample.price).toBe(eur(quote.customer.amountMinor));
    // One League of Legends Duo Pro game at Gold.
    expect(comparisonExample.price).toBe('€5.99');
    const sample = comparisonRows.find((row) => row.label === 'Sample price')!;
    expect(sample.cells.duoly.text).toContain(comparisonExample.price);
    // Typed money nowhere else: the page and the other rows name no euro
    // figure, so the table cell is the one place it appears.
    expect(page()).not.toMatch(/€\s?\d/);
    const others = JSON.stringify([
      comparisonRows.filter((row) => row !== sample),
      faq,
    ]);
    expect(others).not.toMatch(/€\s?\d/);
  });

  it('books the exact example it prices', () => {
    const url = new URL(comparisonExample.href, 'https://duoly.gg');
    expect(url.searchParams.get('game')).toBe(comparisonSelection.gameId);
    expect(url.searchParams.get('service')).toBe(comparisonSelection.serviceId);
    expect(url.searchParams.get('region')).toBe(comparisonSelection.server);
    const parsed = parseBookingPreferences(
      url.searchParams,
      comparisonSelection.gameId,
      comparisonSelection.serviceId,
    );
    expect(parsed.invalid).toEqual([]);
    expect(parsed.values).toMatchObject({
      rank: comparisonSelection.rank,
      qty: comparisonSelection.units,
    });
  });

  it('fills every cell and sources every stated rival fact', () => {
    expect(PLATFORMS.map((platform) => platform.id)).toEqual([
      'duoly',
      'epal',
      'tapin',
      'buddie',
      'metafy',
    ]);
    for (const row of comparisonRows)
      for (const { id } of PLATFORMS) {
        const cell = row.cells[id];
        expect(cell.text, `${row.label} / ${id}`).not.toBe('');
        // A fact names its page; only "not stated publicly" has none to name.
        if (cell.text === NOT_STATED) expect(cell.src).toBeUndefined();
        else {
          expect(cell.src, `${row.label} / ${id}`).toBeDefined();
          const source = sources[cell.src!]!;
          expect(source.platform, `${row.label} / ${id}`).toBe(id);
        }
      }
  });

  it('credits rivals where they are stronger', () => {
    const pick = comparisonRows.find(
      (row) => row.label === 'Pick a specific person',
    )!;
    expect(pick.cells.duoly.text).toMatch(/^No/);
    expect(pick.cells.epal.text).toMatch(/^Yes/);
    const ratings = comparisonRows.find(
      (row) => row.label === 'Ratings visible before you pay',
    )!;
    expect(ratings.cells.duoly.text).toBe('No');
    for (const id of ['epal', 'tapin', 'buddie', 'metafy'] as const)
      expect(ratings.cells[id].text).toMatch(/^Yes/);
  });

  it('keeps dated first-party sources', () => {
    expect(CHECKED).toBe('2026-12-01');
    expect(CHECKED_LABEL).toBe('1 December 2026');
    const hosts = {
      epal: /(^|\.)epal\.gg$/,
      tapin: /(^|\.)tapin\.gg$/,
      buddie: /(^|\.)buddie\.gg$/,
      metafy: /(^|\.)metafy\.(gg|notion\.site)$/,
    } as const;
    for (const source of sources) {
      if (source.platform === 'duoly') {
        expect(source.url).toMatch(/^\/[a-z-]+$/);
        continue;
      }
      expect(new URL(source.url).hostname).toMatch(hosts[source.platform]);
    }
  });

  it('answers the questions people search about E-Pal', () => {
    const questions = faq.map(([question]) => question);
    for (const asked of [
      'What is E-Pal?',
      'Is E-Pal legit?',
      'Is E-Pal safe?',
      'Is E-Pal worth it?',
    ])
      expect(questions).toContain(asked);
    // The page's FAQPage JSON-LD maps the same array the Faq component shows.
    expect(page()).toContain('<Faq items={faq}');
    expect(page()).toContain('faqSchema(faq, path, Astro.site!)');
  });

  it('follows the copy rules and shows no ratings markup or rival imagery', () => {
    const copy = page() + JSON.stringify([comparisonRows, faq]);
    expect(copy).not.toMatch(/[\u2013\u2014]| & /);
    expect(copy).not.toMatch(/\bnot [^.!?\n]+, but /i);
    expect(copy).not.toMatch(/\b(?:rent|delve|unlock|elevate|seamless)\b/i);
    expect(page()).toContain('Last checked <time datetime={CHECKED}>');
    expect(page()).not.toMatch(/AggregateRating|'Review'|ratingValue/);
    expect(page()).not.toMatch(
      /(?:epal|tapin|buddie|metafy)\.gg[^'"\s]*\.(png|svg|jpe?g|webp)/i,
    );
    // Valorant has no registered player, so the page links no Valorant page.
    expect(page()).not.toContain('/games/valorant');
  });
});
