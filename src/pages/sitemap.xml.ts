import type { APIRoute } from 'astro';
import { sitemapEntries, urlsetXml, xmlResponse } from '../server/seo/sitemap';

/** The canonical full list. /sitemaps/<type>.xml split the same entries. */
export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Astro.site is required');
  return xmlResponse(urlsetXml(await sitemapEntries(), site));
};
