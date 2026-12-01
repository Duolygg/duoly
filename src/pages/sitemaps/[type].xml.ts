import type { APIRoute } from 'astro';
import {
  SITEMAP_TYPES,
  sitemapEntries,
  sitemapType,
  urlsetXml,
  xmlResponse,
  type SitemapType,
} from '../../server/seo/sitemap';

/**
 * Per-type subsets of /sitemap.xml for Search Console reporting: games,
 * coaching, guides, profiles and site. They filter the same entries, so their
 * union is always the full sitemap.
 */
export const GET: APIRoute = async ({ params, site }) => {
  if (!site) throw new Error('Astro.site is required');
  const type = params.type as SitemapType;
  if (!SITEMAP_TYPES.includes(type))
    return new Response('Not found', { status: 404 });
  const entries = (await sitemapEntries()).filter(
    (entry) => sitemapType(entry.path) === type,
  );
  return xmlResponse(urlsetXml(entries, site));
};
