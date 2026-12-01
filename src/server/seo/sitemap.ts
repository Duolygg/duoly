import { INDEXABLE_PATHS, CONTENT_DATES } from '../../site/seo';
import {
  loadIndexableProfiles,
  loadTeammateCards,
  publicProfilesEnabled,
} from '../teammates/public-profiles';
import { SITE_GAMES } from '../../site/games';

export type SitemapEntry = { path: string; lastmod?: string };

/**
 * Every URL /sitemap.xml lists, in its order. The per-type sitemaps under
 * /sitemaps/ filter this same list, so they cannot drift from it.
 */
export const sitemapEntries = async (): Promise<SitemapEntry[]> => {
  // lastmod is the day the page's copy changed, never the day of this request
  // or of the build. A path with no declared date is a bug rather than a reason
  // to invent "today", so the URL ships without lastmod instead.
  const entries: SitemapEntry[] = INDEXABLE_PATHS.map((path) => ({
    path,
    lastmod: CONTENT_DATES[path],
  }));
  const profiles = publicProfilesEnabled() ? await loadIndexableProfiles() : [];
  if (profiles.length < 3)
    return [
      ...entries,
      ...profiles.map(({ slug, updatedAt }) => ({
        path: `/teammates/${encodeURIComponent(slug)}`,
        lastmod: new Date(updatedAt).toISOString(),
      })),
    ];
  entries.push({ path: '/teammates' });
  for (const { slug, updatedAt } of profiles)
    entries.push({
      path: `/teammates/${encodeURIComponent(slug)}`,
      lastmod: new Date(updatedAt).toISOString(),
    });
  /* A game's directory (/games/<game>/teammates) is listed under the same rule the page uses
     for its own robots tag: at least three of its teammates have profiles that qualify. */
  const updated = new Map(profiles.map((p) => [p.slug, p.updatedAt]));
  const cards = await loadTeammateCards({ limit: 100 });
  for (const game of SITE_GAMES) {
    const dates = cards
      .filter((c) => (c.games ?? [c.game]).includes(game.id))
      .map((c) => updated.get(c.slug))
      .filter((d): d is string => Boolean(d))
      .sort();
    if (dates.length >= 3)
      entries.push({
        path: `/games/${game.slug}/teammates`,
        lastmod: new Date(dates.at(-1)!).toISOString(),
      });
  }
  return entries;
};

/** The child sitemaps for Search Console reporting, by page type. */
export const SITEMAP_TYPES = [
  'games',
  'coaching',
  'guides',
  'profiles',
  'site',
] as const;
export type SitemapType = (typeof SITEMAP_TYPES)[number];

/** Which child sitemap a path belongs to. Every path lands in exactly one. */
export const sitemapType = (path: string): SitemapType => {
  if (path === '/teammates' || path.startsWith('/teammates/'))
    return 'profiles';
  if (path === '/coaching' || /^\/games\/[^/]+\/coaching$/.test(path))
    return 'coaching';
  if (/^\/games\/[^/]+(\/teammates)?$/.test(path)) return 'games';
  if (/^\/(blog|compare|reports)\/./.test(path)) return 'guides';
  return 'site';
};

export const urlsetXml = (entries: SitemapEntry[], site: URL) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    ({ path, lastmod }) =>
      `  <url><loc>${new URL(path, site).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`,
  )
  .join('\n')}
</urlset>
`;

export const xmlResponse = (body: string) =>
  new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
