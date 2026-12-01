import { describe, expect, it } from 'vitest';
import {
  EPAL_CARDS_SHOWN,
  EPAL_TWO_FIGURE_CARDS,
  FIRST_PUBLISHED,
  OBSERVATIONS,
  PLATFORMS,
  SNAPSHOT_PAGES,
  SURVEY_CHECKED,
  SURVEY_FX,
  TERMS_CHECKED,
} from '../../src/content/price-report-2026';
import {
  PREVIOUS_FX,
  PREVIOUS_OBSERVATIONS,
} from '../../src/content/price-report-2026-11-10';
import {
  ALL_ROWS,
  BLOCKED_PLATFORMS,
  COMPETITOR_COUNT,
  CSV_HEADER,
  DUOLY,
  DUOLY_ROWS,
  FREE_PLATFORMS,
  HOURLY_BANDS,
  HOURLY_BY_SOURCE,
  HOURLY_COACHING,
  HOURLY_MEDIAN_AT_PREVIOUS_FX,
  METAFY_SAMPLE,
  OBSERVATION_COUNT,
  PREVIOUS_EDITION,
  SESSION_COACHING,
  TABLE,
  TEAMMATE_PER_GAME,
  TEAMMATE_TIME,
  VERIFIED_PLATFORM_NAMES,
  VERIFIED_PLATFORMS,
  eurMinorOf,
  medianMinor,
  renderReportCsv,
} from '../../src/server/seo/price-report';
import {
  GET,
  prerender,
} from '../../src/pages/reports/gaming-coaching-and-teammate-prices-2026.csv';
import { calculateQuote } from '../../src/server/pricing';
import { formatPrice } from '../../src/server/seo/offers';
import { INDEXABLE_PATHS, REPORT_PATH } from '../../src/site/seo';
import { CONTENT_SOURCES } from '../../src/site/content-dates';

/** One field at a time, so a quoted comma in a note cannot hide a broken row. */
function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i]!;
    if (quoted) {
      if (char === '"' && line[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === ',') {
      fields.push(field);
      field = '';
    } else field += char;
  }
  fields.push(field);
  return fields;
}

describe('the 2026 price survey data', () => {
  it('records one first-party, dated, single-unit figure per row', () => {
    expect(OBSERVATIONS.length).toBe(OBSERVATION_COUNT);
    expect(OBSERVATION_COUNT).toBe(99);
    for (const row of OBSERVATIONS) {
      expect(row.checked).toBe(SURVEY_CHECKED);
      expect(row.capturedAt.startsWith(`${SURVEY_CHECKED}T`)).toBe(true);
      expect(row.capturedAt).toMatch(/Z$/);
      expect(SNAPSHOT_PAGES).toContain(row.source);
      expect(row.source).toMatch(/^https:\/\//);
      // The source has to be the platform's own domain or its help centre, so a
      // roundup or a competitor's comparison can never become a price row.
      expect(row.source).not.toMatch(/reddit|similarweb|cbinsights|slashdot/i);
      expect(row.amount).toBeGreaterThan(0);
      expect(Math.round(row.amount * 100)).toBeCloseTo(row.amount * 100, 6);
      expect(['USD', 'Buff']).toContain(row.currency);
      expect([
        'hour',
        '2 hours',
        '90 minutes',
        '45 minutes',
        '30 minutes',
        '15 minutes',
        '3 sessions',
        '4 hours (4 sessions)',
        'session',
        'game',
      ]).toContain(row.unit);
      // A row with no printed duration is a session, never an hour.
      if (row.unitShown === '') expect(row.unit).toBe('session');
    }
  });

  it('attributes every row to one seller and one card', () => {
    const ids = OBSERVATIONS.map((row) => row.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const row of OBSERVATIONS) {
      expect(row.id).toMatch(/^DUOLY-2026-12-01-DEFAULT-\d{3}$/);
      expect(row.seller.trim()).toBe(row.seller);
      expect(row.seller.length).toBeGreaterThan(0);
      // A profile or product URL, or a Metafy product UUID.
      expect(row.sellerRef).toMatch(
        /^(https:\/\/|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$)/,
      );
      expect(row.displayedPrice).toContain(
        row.currency === 'Buff'
          ? `${row.amount.toFixed(2)} Buff`
          : String(row.amount),
      );
    }
    // One row per seller and product: no card counted twice.
    const cards = OBSERVATIONS.map(
      (row) => `${row.sellerRef}|${row.productTitle ?? row.service}`,
    );
    expect(new Set(cards).size).toBe(cards.length);
    // A seller that names the platform is a fixed platform package.
    for (const row of OBSERVATIONS.filter(
      (entry) => entry.seller === entry.platform,
    ))
      expect(row.productTitle).toBeTruthy();
  });

  it('applies the Metafy default-visible and E-Pal discount badge rules', () => {
    expect(METAFY_SAMPLE.count).toBe(15);
    expect(METAFY_SAMPLE.sellers).toBe(9);
    const epal = OBSERVATIONS.filter((row) => row.platform === 'E-Pal');
    expect(epal.length + EPAL_TWO_FIGURE_CARDS).toBe(EPAL_CARDS_SHOWN);
    expect(EPAL_TWO_FIGURE_CARDS).toBe(7);
    expect(TEAMMATE_TIME.map((entry) => entry.label)).toEqual([
      '5.00 Buff per 15 minutes',
    ]);
  });

  it('keeps Duoly prices out of the survey file and in the pricing engine', () => {
    expect(OBSERVATIONS.some((row) => row.platform === 'Duoly')).toBe(false);
    // The flat coaching hour, re-derived from the engine rather than read back.
    const hour = calculateQuote(
      { gameId: 'val', serviceId: 'vod', units: 1, server: 'EU' },
      { customerCurrency: 'EUR', eurToUsd: 1 },
    );
    expect(DUOLY.coachingHour).toBe(
      formatPrice(hour.customer.amountMinor, 'EUR'),
    );
    expect(DUOLY.coachingHourEurMinor).toBe(hour.customer.amountMinor);
    const cheapest = calculateQuote(
      { gameId: 'val', serviceId: 'skirm', units: 1, server: 'EU' },
      { customerCurrency: 'EUR', eurToUsd: 1 },
    );
    expect(DUOLY.teammateFrom).toBe(
      formatPrice(cheapest.customer.amountMinor, 'EUR'),
    );
    for (const row of DUOLY_ROWS) {
      expect(row.currency).toBe('EUR');
      expect(row.eurMinor).toBe(Math.round(row.amount * 100));
      expect(row.source).toBe('https://duoly.gg/pricing');
    }
  });

  it('converts to euro with the one recorded ECB reference rate', () => {
    // The ECB daily reference rate of the snapshot day.
    expect(SURVEY_FX.usdPerEur).toBe(1.0907);
    expect(SURVEY_FX.published).toBe(SURVEY_CHECKED);
    expect(eurMinorOf({ currency: 'USD', amount: 25 })).toBe(
      Math.round((25 / SURVEY_FX.usdPerEur) * 100),
    );
    // One Buff is one US dollar on E-Pal's own wallet page, so both convert alike.
    expect(eurMinorOf({ currency: 'Buff', amount: 3.67 })).toBe(
      eurMinorOf({ currency: 'USD', amount: 3.67 }),
    );
    expect(eurMinorOf({ currency: 'EUR', amount: 12.99 })).toBe(1299);
  });

  it('publishes headline medians equal to the ones computed from the rows', () => {
    // An independent recomputation straight from OBSERVATIONS: sort the cents,
    // take the middle (or the half-up mean of the two middles) and format.
    const independentMedian = (type: string, unit: string) => {
      const cents = OBSERVATIONS.filter(
        (row) => row.type === type && row.unit === unit,
      )
        .map((row) => Math.round(row.amount * 100))
        .sort((x, y) => x - y);
      const middle = cents.length / 2;
      const value = Number.isInteger(middle)
        ? Math.round((cents[middle - 1]! + cents[middle]!) / 2)
        : cents[Math.floor(middle)]!;
      return { count: cents.length, value };
    };
    const hour = independentMedian('coaching', 'hour');
    const session = independentMedian('coaching', 'session');
    const game = independentMedian('teammate', 'game');
    expect(HOURLY_COACHING.count).toBe(hour.count);
    expect(HOURLY_COACHING.median).toBe(`USD ${(hour.value / 100).toFixed(2)}`);
    expect(HOURLY_COACHING.medianEur).toBe(
      formatPrice(Math.round(hour.value / SURVEY_FX.usdPerEur), 'EUR'),
    );
    expect(SESSION_COACHING.count).toBe(session.count);
    expect(SESSION_COACHING.median).toBe(
      `USD ${(session.value / 100).toFixed(2)}`,
    );
    expect(TEAMMATE_PER_GAME.count).toBe(game.count);
    expect(TEAMMATE_PER_GAME.median).toBe(
      `Buff ${(game.value / 100).toFixed(2)}`,
    );
    expect(TEAMMATE_PER_GAME.medianEur).toBe(
      formatPrice(Math.round(game.value / SURVEY_FX.usdPerEur), 'EUR'),
    );
    // Half up on an exact half cent, the case binary floats get wrong.
    expect(medianMinor([367, 400])).toBe(384);
  });

  it('publishes the medians and ranges the snapshot actually found', () => {
    // Cross-checked by hand against the research CSV with Python decimals.
    expect(HOURLY_COACHING).toMatchObject({
      count: 72,
      currency: 'USD',
      median: 'USD 25.00',
      low: 'USD 10.00',
      high: 'USD 175.00',
      medianEur: '€22.92',
      lowEur: '€9.17',
      highEur: '€160.45',
      platforms: ['Metafy', 'WeCoach'],
    });
    expect(SESSION_COACHING).toMatchObject({
      count: 8,
      median: 'USD 32.50',
      low: 'USD 5.00',
      high: 'USD 59.99',
    });
    expect(TEAMMATE_PER_GAME).toMatchObject({
      count: 12,
      currency: 'Buff',
      median: 'Buff 3.00',
      medianEur: '€2.75',
      low: 'Buff 2.00',
      high: 'Buff 9.00',
      platforms: ['E-Pal'],
    });
    expect(HOURLY_BANDS.map((band) => band.percent)).toEqual([
      15, 39, 21, 8, 17,
    ]);
    // Every hourly rate falls in exactly one band, and the bands cover them all.
    expect(HOURLY_BANDS.reduce((total, band) => total + band.count, 0)).toBe(
      HOURLY_COACHING.count,
    );
    expect(
      HOURLY_BY_SOURCE.reduce((total, entry) => total + entry.spread.count, 0),
    ).toBe(HOURLY_COACHING.count);
  });

  it('restates the first edition from its own rows at its own rate', () => {
    expect(PREVIOUS_OBSERVATIONS).toHaveLength(97);
    expect(PREVIOUS_FX).toMatchObject({
      usdPerEur: 1.1193,
      published: '2026-11-09',
    });
    // The figures the 10 November 2026 edition published.
    expect(PREVIOUS_EDITION.hourly).toMatchObject({
      count: 69,
      median: 'USD 25.00',
      medianEur: '€22.34',
    });
    expect(PREVIOUS_EDITION.session).toMatchObject({
      count: 12,
      median: 'USD 32.50',
    });
    expect(PREVIOUS_EDITION.teammatePerGame).toMatchObject({
      count: 12,
      median: 'Buff 3.84',
      medianEur: '€3.43',
    });
    expect(PREVIOUS_EDITION.teammateTime).toEqual([
      '15.00 Buff per 30 minutes',
    ]);
    expect(PREVIOUS_EDITION.metafyRows).toBe(14);
    expect(HOURLY_MEDIAN_AT_PREVIOUS_FX).toBe('€22.34');
  });

  it('dates the platform terms to the first edition', () => {
    expect(FIRST_PUBLISHED).toBe('2026-11-10');
    expect(TERMS_CHECKED).toBe('2026-11-10');
    for (const platform of PLATFORMS)
      for (const source of platform.sources)
        expect(
          source.accessed === SURVEY_CHECKED
            ? SNAPSHOT_PAGES.includes(source.url as never) ||
                /epal\.gg\/help|duoly\.gg/.test(source.url)
            : source.accessed === TERMS_CHECKED,
          `${platform.name}: ${source.url}`,
        ).toBe(true);
  });

  it('counts the platforms honestly, including the ones that did not answer', () => {
    expect(COMPETITOR_COUNT).toBe(12);
    expect(
      PLATFORMS.filter((platform) => platform.name === 'Duoly'),
    ).toHaveLength(1);
    expect(VERIFIED_PLATFORMS).toBe(5);
    // Dataset order, which follows the research snapshot's row order.
    expect(VERIFIED_PLATFORM_NAMES).toEqual([
      'WeCoach',
      'QueueUp',
      'Gamer Sensei',
      'Metafy',
      'E-Pal',
    ]);
    expect(BLOCKED_PLATFORMS.map((platform) => platform.name)).toEqual([
      'Eloboost24',
      'Fiverr',
      'ProGuides',
    ]);
    expect(FREE_PLATFORMS.map((platform) => platform.name)).toEqual([
      'GamerLink',
      'GameTree',
    ]);
    for (const platform of BLOCKED_PLATFORMS) {
      expect(OBSERVATIONS.some((row) => row.platform === platform.name)).toBe(
        false,
      );
      expect(platform.blocked).toMatch(/HTTP 403/);
    }
    // Alphabetical, so the table's order is never an argument.
    expect(PLATFORMS.map((platform) => platform.name)).toEqual(
      [...PLATFORMS.map((platform) => platform.name)].sort((a, b) =>
        a.localeCompare(b),
      ),
    );
    expect(EPAL_TWO_FIGURE_CARDS).toBe(7);
  });

  it('builds every table price line out of the platform own rows', () => {
    for (const row of TABLE) {
      if (!row.rows.length) {
        // A blocked page says so; an answered page that priced nothing says
        // that instead. Neither ever reads as a price.
        expect(row.prices).toMatch(
          row.blocked?.startsWith('HTTP') ? /^Not read:/ : /^No price/,
        );
        continue;
      }
      // One group per currency and billing unit, printed as its own range.
      const groups = new Map<string, number[]>();
      for (const observation of row.rows) {
        const key = `${observation.currency}:${observation.unit}`;
        groups.set(key, [...(groups.get(key) ?? []), observation.amount]);
      }
      for (const [key, amounts] of groups) {
        const [currency, unit] = key.split(':') as [string, string];
        const money = (amount: number) =>
          currency === 'EUR'
            ? `€${amount.toFixed(2)}`
            : `${currency} ${amount.toFixed(2)}`;
        expect(row.prices).toContain(`per ${unit}`);
        expect(row.prices).toContain(money(Math.min(...amounts)));
        expect(row.prices).toContain(money(Math.max(...amounts)));
        if (amounts.length > 1)
          expect(row.prices).toContain(`(${amounts.length} prices)`);
      }
    }
  });

  it('keeps the customer copy rules in the survey copy', () => {
    // Seller names, product titles and displayed prices are quoted verbatim
    // from the source cards, so they are data and keep their own punctuation.
    const copy = JSON.stringify([
      OBSERVATIONS.map(({ service, note, promotion }) => ({
        service,
        note,
        promotion,
      })),
      PLATFORMS,
    ]);
    expect(copy).not.toMatch(/[–—]/);
    expect(copy).not.toMatch(/ & /);
    expect(copy).not.toMatch(/not .{1,40}, but /i);
  });

  it('publishes the report page in the sitemap with its own content sources', () => {
    expect(INDEXABLE_PATHS).toContain(REPORT_PATH);
    expect(CONTENT_SOURCES[REPORT_PATH]).toContain(
      'src/content/price-report-2026.ts',
    );
  });
});

describe('the 2026 price survey CSV', () => {
  const csv = renderReportCsv();
  const lines = csv.split('\n').filter(Boolean);
  const header = lines.find((line) => line.startsWith('observation_id,'))!;
  const data = lines.slice(lines.indexOf(header) + 1);

  it('carries one parseable row per observation, with its source and date', () => {
    expect(header).toBe(CSV_HEADER.join(','));
    expect(data).toHaveLength(ALL_ROWS.length);
    expect(ALL_ROWS).toHaveLength(OBSERVATION_COUNT + DUOLY_ROWS.length);
    for (const line of data) {
      const fields = parseCsvLine(line);
      expect(fields).toHaveLength(CSV_HEADER.length);
      const row = Object.fromEntries(
        CSV_HEADER.map((key, index) => [key, fields[index]!]),
      );
      expect(row.source_url).toMatch(/^https:\/\//);
      expect(row.checked_date).toBe(SURVEY_CHECKED);
      expect(row.observation_id).toMatch(/^DUOLY-/);
      expect(row.seller).not.toBe('');
      expect(row.seller_ref).not.toBe('');
      expect(Number(row.amount)).toBeGreaterThan(0);
      expect(Number(row.amount_eur)).toBeGreaterThan(0);
      expect(['coaching', 'teammate', 'lfg']).toContain(row.service_type);
    }
  });

  it('states the rate, the date and the wallet rule above the header', () => {
    const comments = lines.filter((line) => line.startsWith('#'));
    expect(comments.length).toBeGreaterThanOrEqual(4);
    expect(csv).toContain(`read ${SURVEY_CHECKED}`);
    expect(csv).toContain(`first published ${FIRST_PUBLISHED}`);
    expect(csv).toContain(`${EPAL_TWO_FIGURE_CARDS} with a two-figure`);
    expect(csv).toContain(`1 EUR = ${SURVEY_FX.usdPerEur} USD`);
    expect(csv).toContain(SURVEY_FX.source);
    expect(csv).toContain('Buff is E-Pal wallet currency');
  });

  it('converts every amount at the recorded rate', () => {
    for (const row of ALL_ROWS) expect(row.eurMinor).toBe(eurMinorOf(row));
  });

  it('serves text/csv as a download, rendered from the bundled data', async () => {
    expect(prerender).toBe(false);
    const response = await GET({} as Parameters<typeof GET>[0]);
    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe(
      'text/csv; charset=utf-8',
    );
    expect(response.headers.get('Content-Disposition')).toContain('.csv"');
    expect(await response.text()).toBe(csv);
  });
});
