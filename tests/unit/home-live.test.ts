import { readFileSync } from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Home from '../../src/components/home/Home.jsx';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  HOME_LIVE_CACHE_CONTROL,
  HOME_LIVE_TTL_MS,
  formatMatchTime,
  homeLive,
  mapRecentMatches,
  mapHomeStats,
  resetHomeLiveCache,
} from '../../src/server/home/live';

afterEach(() => resetHomeLiveCache());

describe('home live: recent matches mapping', () => {
  it('formats time to match like the original ticker', () => {
    expect(formatMatchTime(58)).toBe('58s');
    expect(formatMatchTime(68)).toBe('1m 08s');
    expect(formatMatchTime(123)).toBe('2m 03s');
    expect(formatMatchTime(3900)).toBe('1h 05m');
    expect(formatMatchTime(-5)).toBe('0s');
  });

  it('maps database rows into his [game, who, what, time] shape plus rating', () => {
    expect(
      mapRecentMatches([
        {
          game: 'val',
          name: 'Zelda',
          title: 'Duo Pro',
          units: 3,
          matchSeconds: 58,
          rating: 4,
        },
        {
          game: 'cs2',
          name: null,
          title: 'Rank Rush ×5',
          units: 5,
          matchSeconds: 68,
          rating: null,
        },
      ]),
    ).toEqual([
      { game: 'val', who: 'Zelda', what: 'Duo Pro ×3', time: '58s', rating: 4 },
      {
        game: 'cs2',
        who: 'A player',
        what: 'Rank Rush ×5',
        time: '1m 08s',
        rating: null,
      },
    ]);
  });

  it('drops malformed rows and never passes on email-like names or bad ratings', () => {
    expect(mapRecentMatches(null)).toEqual([]);
    expect(
      mapRecentMatches([
        { game: 'unknown', title: 'Duo', matchSeconds: 1 },
        { game: 'lol', title: '', matchSeconds: 1 },
        { game: 'lol', title: 'Duo', matchSeconds: 'x' },
        'junk',
        {
          game: 'lol',
          name: 'me@mail.test',
          title: 'Duo',
          units: 1,
          matchSeconds: 1,
          rating: 9,
        },
      ]),
    ).toEqual([
      { game: 'lol', who: 'A player', what: 'Duo', time: '1s', rating: null },
    ]);
    expect(
      mapRecentMatches(
        Array.from({ length: 30 }, () => ({
          game: 'lol',
          title: 'Duo',
          matchSeconds: 1,
        })),
      ),
    ).toHaveLength(20);
  });
});

describe('home live: cache', () => {
  it('reads the database at most once per TTL and shares an in-flight read', async () => {
    const load = vi.fn(async () => ({
      online: 7,
      matches: [{ game: 'lol', name: 'Sam', title: 'Duo', matchSeconds: 5 }],
    }));
    const [a, b] = await Promise.all([homeLive(load, 0), homeLive(load, 0)]);
    expect(a).toEqual(b);
    expect(a.onlineNow).toBe(7);
    expect(a.recentMatches[0]?.who).toBe('Sam');
    await homeLive(load, HOME_LIVE_TTL_MS - 1);
    expect(load).toHaveBeenCalledTimes(1);
    await homeLive(load, HOME_LIVE_TTL_MS + 1);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it('keeps the last good figures when a read fails or the RPC is missing', async () => {
    await homeLive(
      async () => ({
        online: 3,
        matches: [{ game: 'lol', name: 'Sam', title: 'Duo', matchSeconds: 5 }],
      }),
      0,
    );
    const failed = await homeLive(async () => {
      throw new Error('down');
    }, HOME_LIVE_TTL_MS + 1);
    expect(failed.onlineNow).toBe(3);
    const missing = await homeLive(
      async () => ({ online: null, matches: null }),
      3 * HOME_LIVE_TTL_MS,
    );
    expect(missing.onlineNow).toBe(3);
    expect(missing.recentMatches).toHaveLength(1);
  });

  it('starts at zero and no matches without any data', async () => {
    expect(
      await homeLive(async () => {
        throw new Error('down');
      }, 0),
    ).toEqual({
      onlineNow: 0,
      recentMatches: [],
      stats: null,
      teammates: [],
    });
  });
});

describe('home live: real figures (ledger #43)', () => {
  it('maps the public stats and drops anything malformed', () => {
    expect(
      mapHomeStats({
        online: 2,
        onlineByGame: { lol: 2, val: 0, xx: 9, cs2: -1 },
        onlineByRegion: { eu: 2, na: 0, ao: 'x', sa: 0 },
        sessions: 1500,
        reviews: 3,
        rating: 4.67,
        matchSeconds: 84,
      }),
    ).toEqual({
      onlineByGame: { lol: 2, val: 0 },
      onlineByRegion: { eu: 2, na: 0, ao: 0, sa: 0 },
      onCall: 0,
      onCallByGame: {},
      onCallByRegion: { eu: 0, na: 0, ao: 0, sa: 0 },
      sessions: 1500,
      reviews: 3,
      rating: 4.7,
      matchSeconds: 84,
    });
    expect(
      mapHomeStats({
        sessions: 0,
        reviews: 0,
        onCall: 25,
        onCallByGame: { lol: 24, val: 2, xx: 4, cs2: -1 },
        onCallByRegion: { eu: 14, na: 1, ao: 3, sa: 'x' },
      }),
    ).toMatchObject({
      onCall: 25,
      onCallByGame: { lol: 24, val: 2 },
      onCallByRegion: { eu: 14, na: 1, ao: 3, sa: 0 },
    });
    expect(mapHomeStats(null)).toBeNull();
    expect(mapHomeStats({ sessions: 'a', reviews: 0 })).toBeNull();
    expect(
      mapHomeStats({ sessions: 0, reviews: 0, rating: 5, matchSeconds: null })
        ?.rating,
    ).toBeNull();
  });
});

describe('home live: wiring', () => {
  const read = (path: string) => readFileSync(path, 'utf8');

  it('serves a small public JSON endpoint with a CDN cache header', () => {
    expect(HOME_LIVE_CACHE_CONTROL).toMatch(/s-maxage=\d+/);
    expect(HOME_LIVE_CACHE_CONTROL).toMatch(/^public/);
    const route = read('src/pages/api/home/live.ts');
    expect(route).toContain('HOME_LIVE_CACHE_CONTROL');
    expect(route).not.toMatch(/cookies|accountContext/);
  });

  it('feeds Home.jsx from the cached reader, and the ticker shows real matches only', () => {
    const page = read('src/pages/index.astro');
    expect(page).toContain('homeLive()');
    expect(page).not.toContain("rpc('presence_public_count')");
    const home = read('src/components/home/Home.jsx');
    expect(home).toContain('this.props.recentMatches');
    expect(home).toContain('let src = live;');
    expect(home).not.toContain('Jonas');
    expect(read('src/components/account/LiveHome.tsx')).toContain(
      "fetch('/api/home/live'",
    );
  });

  it('migration exposes only public fields and grants anon execute', () => {
    const sql = read('supabase/migrations/20261024180000_home_live.sql');
    expect(sql).toContain('security definer');
    expect(sql).toContain("set search_path = ''");
    expect(sql).toMatch(
      /grant execute on function public\.home_recent_matches\(\) to anon, authenticated/,
    );
    for (const field of [
      'ign',
      'note',
      'region',
      'amount_eur_cents',
      'customer_id',
      'email',
    ])
      expect(sql).not.toMatch(new RegExp(`'${field}'`));
  });
});

describe('home live: Home.jsx ticker render', () => {
  const ticker = (html: string) =>
    /aria-label="Recent matches"[\s\S]*?<\/div><\/div>/.exec(html)?.[0] ?? '';

  it('shows no ticker and no invented figures without real data', () => {
    const html = renderToStaticMarkup(
      React.createElement(Home, { onlineNow: 2, recentMatches: [] }),
    );
    expect(html).not.toContain('aria-label="Recent matches"');
    expect(html).toContain('2 teammates');
    for (const sample of ['38k', '212k', '1m 42s', '4.9 / 5', 'Kairo', '612'])
      expect(html).not.toContain(sample);
  });

  it('shows the real figures when there are any', () => {
    const html = renderToStaticMarkup(
      React.createElement(Home, {
        onlineNow: 3,
        recentMatches: [],
        stats: {
          onlineByGame: { lol: 3 },
          onlineByRegion: { eu: 3, na: 0, ao: 0, sa: 0 },
          sessions: 1234,
          reviews: 12,
          rating: 4.8,
          matchSeconds: 95,
        },
      }),
    );
    expect(html).toContain('1m 35s');
    expect(html).toContain('12 reviews');
    expect(html).toContain('4.8 / 5');
    expect(html).toContain('1.2k');
    expect(html).toContain('3 online');
  });

  it('shows real on call figures instead of zeros while nobody is online', () => {
    const stats = {
      onlineByGame: { lol: 0, val: 0 },
      onlineByRegion: { eu: 0, na: 0, ao: 0, sa: 0 },
      onCall: 25,
      onCallByGame: { lol: 24, val: 2 },
      onCallByRegion: { eu: 14, na: 1, ao: 3, sa: 2 },
      sessions: 0,
      reviews: 0,
      rating: null,
      matchSeconds: null,
    };
    const html = renderToStaticMarkup(
      React.createElement(Home, { onlineNow: 0, recentMatches: [], stats }),
    );
    expect(html).toContain('24 on call');
    expect(html).toContain('2 on call');
    expect(html).toContain('25 teammates on call, all over the world.');
    expect(html).toContain('On call now');
    expect(html).toContain('24 on call for League of Legends');
    expect(html).not.toContain('0 teammates online');
    expect(html).not.toMatch(/>0 online/);
    // Owner decision: the globe counts on call even when someone is online.
    const live = renderToStaticMarkup(
      React.createElement(Home, {
        onlineNow: 1,
        recentMatches: [],
        stats: {
          ...stats,
          onlineByGame: { lol: 1, val: 0 },
          onlineByRegion: { eu: 1, na: 0, ao: 0, sa: 0 },
        },
      }),
    );
    expect(live).toContain('25 teammates on call, all over the world.');
    expect(live).toContain('On call now');
    expect(live).not.toContain('1 teammate online, all over the world.');
    expect(live).toContain('24 on call');
    expect(live).toContain('2 on call');
  });

  it('replaces the samples with real matches, repeated to fill the strip, with the rating', () => {
    const html = renderToStaticMarkup(
      React.createElement(Home, {
        onlineNow: 1,
        recentMatches: [
          {
            game: 'val',
            who: 'Zelda',
            what: 'Duo Pro',
            time: '58s',
            rating: 4,
          },
          { game: 'xx', who: 'Ghost', what: 'Duo', time: '1s', rating: null },
        ],
      }),
    );
    const strip = ticker(html);
    expect(strip).toContain('Zelda');
    expect(strip).not.toContain('Jonas');
    expect(strip).not.toContain('Ghost');
    expect(strip.match(/Zelda/g)?.length).toBeGreaterThanOrEqual(10);
    expect(strip).toContain('Rated 4 out of 5');
    expect(html).toContain('1 teammate online');
  });
});
