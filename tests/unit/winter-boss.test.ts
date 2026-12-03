import { readFileSync } from 'node:fs';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  homeLive,
  mapWinterBoss,
  resetHomeLiveCache,
} from '../../src/server/home/live';
import WinterBoss from '../../src/components/home/WinterBoss.jsx';

describe('Winter Boss: figures', () => {
  it('maps public.winter_boss() and caps the hits at the health', () => {
    expect(mapWinterBoss({ hp: 150, hits: 38, defeated_at: null })).toEqual({
      hp: 150,
      hits: 38,
      defeatedAt: null,
    });
    expect(
      mapWinterBoss({
        hp: 150,
        hits: 151,
        defeated_at: '2026-12-18T19:04:00+00:00',
      }),
    ).toEqual({ hp: 150, hits: 150, defeatedAt: '2026-12-18T19:04:00.000Z' });
  });

  it('drops anything malformed', () => {
    for (const raw of [
      null,
      'x',
      { hp: 0, hits: 1 },
      { hp: 150, hits: -1 },
      { hp: 150, hits: 1.5 },
      { hp: '150', hits: 3 },
    ])
      expect(mapWinterBoss(raw)).toBeNull();
    expect(
      mapWinterBoss({ hp: 150, hits: 3, defeated_at: 'not a date' }),
    ).toMatchObject({ defeatedAt: null });
  });

  beforeEach(() => resetHomeLiveCache());

  it('rides along with the homepage figures, and is absent until the migration', async () => {
    const live = await homeLive(
      async () => ({
        online: 1,
        matches: [],
        boss: { hp: 150, hits: 12, defeated_at: null },
      }),
      0,
    );
    expect(live.boss).toEqual({ hp: 150, hits: 12, defeatedAt: null });
    resetHomeLiveCache();
    const before = await homeLive(
      async () => ({ online: 1, matches: [], boss: null }),
      0,
    );
    expect(before).not.toHaveProperty('boss');
  });
});

describe('Winter Boss: the card', () => {
  const card = (boss: {
    hp: number;
    hits: number;
    defeatedAt: string | null;
  }) => renderToStaticMarkup(h(WinterBoss, { boss }));

  it('shows the health left and the hits while he stands', () => {
    const html = card({ hp: 150, hits: 38, defeatedAt: null });
    expect(html).toContain('Take down Frostbyte');
    expect(html).toContain('112 <small>/ 150 HP</small>');
    expect(html).toContain('<b>38</b> hits landed');
    // the call to action scrolls to the game picker
    expect(html).toContain('href="#games"');
    expect(html).toContain('Land a hit');
    expect(html).toContain('aria-valuenow="112"');
    expect(html).not.toContain('DEFEATED');
  });

  it('celebrates once he falls, with the day it happened', () => {
    const html = card({
      hp: 150,
      hits: 150,
      defeatedAt: '2026-12-18T19:04:00.000Z',
    });
    expect(html).toContain('Frostbyte is down!');
    expect(html).toContain('beat him on Dec 18');
    expect(html).toContain('DEFEATED');
    expect(html).toContain('aria-valuenow="0"');
    expect(html).not.toContain('href="#games"');
  });

  it('sits under the Christmas sale strip, only at Christmas', () => {
    const home = readFileSync('src/components/home/Home.jsx', 'utf8');
    expect(home).toContain(
      "{liveEvent()?.event.id === 'christmas' && this.props.boss ? (",
    );
    expect(home.indexOf('<EventPromo />')).toBeLessThan(
      home.indexOf('<WinterBoss boss={this.props.boss} />'),
    );
  });
});

describe('Winter Boss migration (static)', () => {
  const sql = readFileSync(
    'supabase/migrations/20261203110000_winter_boss.sql',
    'utf8',
  );
  it('counts paid orders only, one per payment, in the Christmas window', () => {
    expect(sql).toContain("o.status in ('queued', 'in_progress', 'completed')");
    expect(sql).toContain('not public.order_is_free_perk(o.id)');
    expect(sql).toContain('group by coalesce(o.team_id, o.id)');
    expect(sql).toContain(
      "make_timestamptz(y, 12, 1, 0, 0, 0, 'Europe/Vienna')",
    );
    expect(sql).toContain(
      "make_timestamptz(y, 12, 27, 0, 0, 0, 'Europe/Vienna')",
    );
    expect(sql).toContain("'hp', 150");
  });
  it('is public read-only, in one transaction', () => {
    expect(sql).toContain(
      'grant execute on function public.winter_boss() to anon, authenticated;',
    );
    expect(sql.match(/\bgrant\b/gi)).toHaveLength(1);
    expect(sql).toContain('stable security definer');
    expect(sql).toContain('\nbegin;\n');
    expect(sql.trim().endsWith('commit;')).toBe(true);
  });
});
