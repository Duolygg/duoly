import { afterEach, describe, expect, it, vi } from 'vitest';

const site = new URL('https://duoly.gg');
const locs = (xml: string) =>
  [
    ...xml.matchAll(
      /<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g,
    ),
  ].map((match) => `${match[1]} ${match[2] ?? ''}`);

const render = async () => {
  const full = await import('../../src/pages/sitemap.xml');
  const child = await import('../../src/pages/sitemaps/[type].xml');
  const { SITEMAP_TYPES } = await import('../../src/server/seo/sitemap');
  const main = locs(
    await (await full.GET({ site } as Parameters<typeof full.GET>[0])).text(),
  );
  const parts: Record<string, string[]> = {};
  for (const type of SITEMAP_TYPES)
    parts[type] = locs(
      await (
        await child.GET({
          site,
          params: { type },
        } as unknown as Parameters<typeof child.GET>[0])
      ).text(),
    );
  return { main, parts };
};

describe('per-type sitemaps', () => {
  afterEach(() => {
    vi.doUnmock('../../src/server/teammates/public-profiles');
    vi.resetModules();
  });

  it.each([false, true])(
    'split /sitemap.xml into disjoint parts whose union is the full list (profiles: %s)',
    async (withProfiles) => {
      vi.resetModules();
      const profiles = ['ana', 'ben', 'cho'].map((slug) => ({
        slug,
        updatedAt: '2026-11-30T10:00:00.000Z',
      }));
      vi.doMock('../../src/server/teammates/public-profiles', () => ({
        publicProfilesEnabled: () => withProfiles,
        loadIndexableProfiles: async () => profiles,
        loadTeammateCards: async () =>
          profiles.map((profile) => ({ ...profile, game: 'lol' })),
      }));
      const { main, parts } = await render();
      const union = Object.values(parts).flat();
      expect(union.length).toBe(new Set(union).size);
      expect([...union].sort()).toEqual([...main].sort());
      expect(parts.games).toContain(
        'https://duoly.gg/games/league-of-legends 2026-12-01',
      );
      expect(parts.coaching).toContain(
        'https://duoly.gg/games/minecraft/coaching 2026-12-01',
      );
      expect(
        parts.guides!.every((line) => /\/(blog|compare|reports)\//.test(line)),
      ).toBe(true);
      expect(parts.site).toContain(
        'https://duoly.gg/ ' +
          main.find((l) => l.startsWith('https://duoly.gg/ '))!.split(' ')[1],
      );
      if (withProfiles) {
        expect(parts.profiles).toContain(
          'https://duoly.gg/teammates/ana 2026-11-30T10:00:00.000Z',
        );
        expect(parts.profiles).toContain('https://duoly.gg/teammates ');
      } else expect(parts.profiles).toEqual([]);
    },
  );

  it('answers an unknown type with 404', async () => {
    const child = await import('../../src/pages/sitemaps/[type].xml');
    const response = await child.GET({
      site,
      params: { type: 'nope' },
    } as unknown as Parameters<typeof child.GET>[0]);
    expect(response.status).toBe(404);
  });
});
