import { liveIntentPages, intentPath } from '../content/intent-pages';
import { FINISHED_HUB_SLUGS } from '../content/hub-pages';
import { coachFormats } from '../content/coaching-formats';
import { gameHasSupply } from './supply';

/**
 * Where every indexable page's copy actually lives, and the day that copy last
 * changed.
 *
 * `<lastmod>` in sitemap.xml is read by Google, so it has to mean "the day this
 * page's content last changed" and never "the day the site was built". A build
 * timestamp would re-announce 40 unchanged pages on every deploy and teach
 * Search Console to ignore the signal.
 *
 * The runtime value is the declared date in `CONTENT_UPDATED` below, because
 * the sitemap renders on a serverless request where no git history exists.
 * `CONTENT_SOURCES` is what keeps that declaration honest: tests/unit/seo.test.ts
 * asks git for the last commit that touched each page's own copy files and
 * fails when a declared date has drifted from it. So the flow when you change
 * page copy is: edit the copy, set that page's date here to the day you commit.
 *
 * Sources are a page's own copy, not the shared layout or component it renders
 * through. A spacing fix in GameHub.astro is not a content change on 15 hubs,
 * and treating it as one would put the churn back that `lastmod` exists to
 * avoid.
 */
export const CONTENT_SOURCES: Record<string, string[]> = {
  '/': ['src/pages/index.astro'],
  '/games': ['src/pages/games/index.astro'],
  '/ai': ['src/pages/ai.astro', 'src/site/ai.ts'],
  '/developers/mcp': ['src/pages/developers/mcp.astro'],
  '/blog': ['src/pages/blog/index.astro'],
  '/about': [
    'src/pages/about.astro',
    'src/site/entity.ts',
    'src/content/about-story.ts',
  ],
  '/fees-and-refunds': [
    'src/pages/fees-and-refunds.astro',
    'src/server/seo/fees.ts',
  ],
  '/how-it-works': [
    'src/pages/how-it-works.astro',
    'src/server/seo/booking.ts',
  ],
  '/trust-and-safety': [
    'src/pages/trust-and-safety.astro',
    'src/server/seo/booking.ts',
  ],
  '/pricing': ['src/pages/pricing.astro', 'src/server/seo/price-table.ts'],
  '/press': ['src/pages/press.astro', 'src/server/seo/press.ts'],
  '/contact': ['src/pages/contact.astro'],
  // src/site/legal-copy.ts rewrites the punctuation both documents render, and
  // src/site/privacy.ts overrides the statements that went out of date, so both
  // are copy these pages own.
  '/terms': [
    'src/pages/terms.astro',
    'src/design-reference/lib/legal.js',
    'src/site/legal-copy.ts',
  ],
  '/privacy': [
    'src/pages/privacy.astro',
    'src/design-reference/lib/legal.js',
    'src/site/legal-copy.ts',
    'src/site/privacy.ts',
  ],
  '/get-paid-to-play-games': ['src/pages/get-paid-to-play-games.astro'],
  '/blog/what-is-an-egirl': ['src/pages/blog/[slug].astro'],
  '/blog/what-does-lfg-mean': ['src/pages/blog/what-does-lfg-mean.astro'],
  '/blog/valorant-duo-rank-restrictions': [
    'src/pages/blog/valorant-duo-rank-restrictions.astro',
  ],
  '/blog/is-gaming-coaching-worth-it': [
    'src/pages/blog/is-gaming-coaching-worth-it.astro',
  ],
  '/blog/free-lfg-or-paid-teammate': [
    'src/pages/blog/free-lfg-or-paid-teammate.astro',
  ],
  '/coaching': ['src/pages/coaching.astro', 'src/server/seo/directories.ts'],
  '/find-gaming-buddies': [
    'src/pages/find-gaming-buddies.astro',
    'src/server/seo/directories.ts',
  ],
  '/e-girls': [
    'src/pages/e-girls.astro',
    'src/content/e-girls.ts',
    'src/server/seo/e-girls.ts',
  ],
  '/compare/e-pal': [
    'src/pages/compare/e-pal.astro',
    'src/content/epal-comparison.ts',
  ],
  '/compare/metafy': [
    'src/pages/compare/metafy.astro',
    'src/content/metafy-comparison.ts',
  ],
  '/compare/queueup': [
    'src/pages/compare/queueup.astro',
    'src/content/queueup-comparison.ts',
  ],
  '/compare/tapin': [
    'src/pages/compare/tapin.astro',
    'src/content/tapin-comparison.ts',
  ],
  '/compare/duoly-vs-e-pal': [
    'src/pages/compare/duoly-vs-e-pal.astro',
    'src/content/epal-vs-duoly.ts',
    'src/content/epal-comparison.ts',
  ],
  '/compare/fiverr': [
    'src/pages/compare/fiverr.astro',
    'src/content/fiverr-comparison.ts',
  ],
  '/games/social': ['src/content/hubs.ts'],
  '/reports/gaming-coaching-and-teammate-prices-2026': [
    'src/pages/reports/gaming-coaching-and-teammate-prices-2026.astro',
    'src/content/price-report-2026.ts',
    'src/content/price-report-2026-11-10.ts',
    'src/server/seo/price-report.ts',
  ],
};
// src/server/seo/citable-answers.ts writes the price note under every grid and
// the closing paragraph on all three page shapes, so it is a copy source for
// each of them rather than a component they render through.
const CITABLE = 'src/server/seo/citable-answers.ts';
// Game pages for a game with no registered player render noindex
// (src/site/supply.ts), so they declare no sitemap sources.
for (const slug of FINISHED_HUB_SLUGS)
  if (slug !== 'social' && gameHasSupply(slug))
    CONTENT_SOURCES[`/games/${slug}`] = [
      `src/content/game-hubs/${slug}.ts`,
      'src/content/hub-pages.ts',
      CITABLE,
    ];
for (const page of liveIntentPages.filter((entry) =>
  gameHasSupply(entry.gameSlug),
))
  CONTENT_SOURCES[intentPath(page)] = [
    'src/content/intent-pages.ts',
    'src/content/guide-pages.ts',
    CITABLE,
  ];
// Keyed off coachFormats rather than a second hand-written slug list: that list
// drifted once already when a coaching page was added, and the sitemap then
// quietly stopped declaring sources for it.
for (const slug of Object.keys(coachFormats).filter(gameHasSupply))
  CONTENT_SOURCES[`/games/${slug}/coaching`] = [
    'src/content/coaching.ts',
    'src/content/coaching-examples.ts',
    'src/content/coaching-formats.ts',
    CITABLE,
  ];
CONTENT_SOURCES['/games/social'] = ['src/content/hubs.ts', CITABLE];

/**
 * The day each page's copy last changed, as `YYYY-MM-DD`.
 *
 * Declared rather than computed, because sitemap.xml renders per request. Set a
 * page's date to the day you commit its copy; `lastmodProblem` below is the
 * rule tests/unit/seo.test.ts holds the declaration to, and it names the path
 * and the date to write when the two disagree.
 */
export const CONTENT_UPDATED: Record<string, string> = {
  '/': '2026-12-04',
  '/terms': '2026-11-12',
  '/privacy': '2026-11-12',
  // The price survey was read and written on 10 November 2026, which is also
  // the date the report publishes as its own survey date.
  '/reports/gaming-coaching-and-teammate-prices-2026': '2026-11-10',
  // The five pages that gained a paragraph linking the survey on the same day.
  '/pricing': '2026-11-10',
  '/coaching': '2026-11-10',
  '/compare/metafy': '2026-11-10',
  '/compare/queueup': '2026-11-10',
  '/blog': '2026-11-10',
  // The conversion and visual polish pass: official channels on /press, and a
  // missing space before the checked date in the comparison table's caption
  // ("checked9 November 2026") on /compare/e-pal.
  '/press': '2026-11-10',
  '/compare/e-pal': '2026-11-10',
};
/**
 * The 10 November 2026 conversion pass rewrote the copy of every game hub and
 * every teammate page, because prose on all of them quoted a rank-priced
 * service as if it had one price. Hubs and teammate pages share their copy
 * files, so the whole set moves together rather than page by page.
 *
 * ARC Raiders and Minecraft kept their old date at first, because neither has
 * a ranked ladder (lib/ranks.js lists no entry for them) and so neither page
 * quoted a rank-priced service. The same day's discount pass reached them
 * anyway: every hub now states the whole bundle ladder and names the one
 * service that sells bundles. Social is not a game and keeps its own copy.
 */
for (const slug of FINISHED_HUB_SLUGS)
  if (slug !== 'social') CONTENT_UPDATED[`/games/${slug}`] = '2026-11-10';
// All fifteen teammate pages share src/content/intent-pages.ts and
// src/content/guide-pages.ts, so none of them can date its copy apart from the
// others: the window's floor is the day either registry last changed. Both
// changed on 10 November 2026, #198 for the guides and the five LFG FAQs for
// the pages, so every teammate page declares that day.
for (const page of liveIntentPages)
  CONTENT_UPDATED[intentPath(page)] = '2026-11-10';
/**
 * The same pass gave every guide under /blog a reading measure, real lists
 * where the copy was a list in prose, and an inline offer card, so their copy
 * changed too.
 */
for (const path of Object.keys(CONTENT_SOURCES))
  if (path.startsWith('/blog/')) CONTENT_UPDATED[path] = '2026-11-10';
/**
 * The 10 November 2026 plain-language pass took the "First, ... Second, ...
 * For example, ..." scaffolding out of every page that carried it, so the
 * reference pages and every coaching page changed their copy on the same day.
 * The coaching pages are keyed off coachFormats for the same reason their
 * sources are: a hand-written slug list drifted once already.
 */
for (const path of [
  '/games',
  '/ai',
  '/developers/mcp',
  '/about',
  '/fees-and-refunds',
  '/how-it-works',
  '/trust-and-safety',
  '/get-paid-to-play-games',
  '/find-gaming-buddies',
  ...Object.keys(coachFormats).map((slug) => `/games/${slug}/coaching`),
])
  CONTENT_UPDATED[path] = '2026-11-10';
/**
 * The 11 November 2026 voice pass rewrote /about, /press and /ai paragraph by
 * paragraph: the owner read /about and found a page written for a scorer
 * instead of for a reader. The code base's first commit left the
 * customer-facing copy on the same day, and /about gained the one thing it was
 * missing, which is who actually runs Duoly.
 *
 * The same pass took the "Three facts settle the practical questions" and
 * "Three facts make the Duoly figures checkable" openers off the four pages
 * that still carried them, and gave the price report's closing paragraph a
 * real example where it used to say "For example" in front of one more rule.
 * That is a sentence of copy on each, so each moves its date with it.
 */
for (const path of [
  '/about',
  '/press',
  '/ai',
  '/blog/what-is-an-egirl',
  '/blog/free-lfg-or-paid-teammate',
  '/reports/gaming-coaching-and-teammate-prices-2026',
])
  CONTENT_UPDATED[path] = '2026-11-11';
// Everything else is copy the catalog-promotion pass rewrote, plus the pages
// the trust and entity pass touched on the same day: every hub, every teammate
// page, the coaching pages, /games, /blog and its e-girl guide,
// /get-paid-to-play-games, /ai, /developers/mcp, /about, /fees-and-refunds,
// /contact and /compare/e-pal.
for (const path of Object.keys(CONTENT_SOURCES))
  CONTENT_UPDATED[path] ??= '2026-11-09';
/**
 * The 11 November 2026 human-voice pass over everything outside the game pages.
 *
 * It rewrote the provenance clauses that described how a price was worked out,
 * the "For example," that introduced no example, the "Three facts settle the
 * practical questions" closer that nine pages shared, and the price restated
 * once per section. Facts, headings, links and FAQ answers kept their meaning,
 * so this is a copy date and not a content change.
 *
 * The same day also added Payoneer to the payout methods on /fees-and-refunds
 * and /get-paid-to-play-games, and stopped /compare/e-pal's grid overflowing a
 * phone. All three pages are in the list below already.
 */
for (const path of [
  '/blog',
  '/blog/what-is-an-egirl',
  '/blog/what-does-lfg-mean',
  '/blog/free-lfg-or-paid-teammate',
  '/compare/e-pal',
  '/compare/metafy',
  '/compare/queueup',
  '/reports/gaming-coaching-and-teammate-prices-2026',
  '/trust-and-safety',
  '/pricing',
  '/how-it-works',
  '/get-paid-to-play-games',
  '/games',
  '/find-gaming-buddies',
  '/fees-and-refunds',
  '/developers/mcp',
  '/coaching',
])
  CONTENT_UPDATED[path] = '2026-11-11';
// 12 November 2026: /about stopped showing the operator's name, address and
// trade register number (they stay on the imprint) and gained a "Duoly at a
// glance" table in their place.
CONTENT_UPDATED['/about'] = '2026-11-12';
/**
 * The 12 November 2026 pass on what the page quality audit found
 * (docs/product/page-quality-audit.md).
 *
 * Copy: the price note under a team grid stopped repeating the discount ladder
 * and the account sentence the teammate grid above it already carries, which
 * reaches every hub; the coaching closing paragraph stopped naming the Duoly
 * pricing engine, which reaches all 15 coaching pages; /games/social asks its
 * four section headings as questions and answers them; /games/pokemon-unite and
 * the Pokémon Unite teammate page spell the game the way the catalog does.
 *
 * Technical: /contact, /privacy and /terms stopped serving the site's default
 * meta description and gained structured data, /press, /how-it-works and
 * /trust-and-safety shortened a description that lost its tail in a search
 * result, and /terms and /privacy render "and" where the protected source
 * writes an ampersand.
 */
for (const path of [
  '/contact',
  '/privacy',
  '/terms',
  '/press',
  '/how-it-works',
  '/trust-and-safety',
  '/games/social',
  ...FINISHED_HUB_SLUGS.filter((slug) => slug !== 'social').map(
    (slug) => `/games/${slug}`,
  ),
  ...liveIntentPages.map((page) => intentPath(page)),
  ...Object.keys(coachFormats).map((slug) => `/games/${slug}/coaching`),
])
  CONTENT_UPDATED[path] = '2026-11-12';
/**
 * 13 November 2026, the second half of the page quality audit pass.
 *
 * The audit counted the sentences a page prints twice. On the hubs that was the
 * bundle ladder, stated beside the price grid and again where the service is
 * explained; the second place now states the saving per bundle, from the same
 * percentages. On the coaching pages it was the lesson price and a format
 * description, each written once in the lead and again in an answer below it.
 * `citable-answers.ts` stopped repeating the flat-price rule under a group
 * grid, which reaches every hub, every teammate page and every coaching page.
 * /press stopped printing the boilerplate's own closing sentence a second time
 * in its own words, and /compare/metafy states the Metafy fee total once.
 *
 * Same facts, same figures from the same helpers, so these are copy dates.
 */
for (const path of [
  '/press',
  '/compare/metafy',
  // /games/social is here because the same two days reached it: its four
  // section headings became questions, and the price note under its group
  // grid stopped repeating the teammate grid's flat-price rule.
  '/games/social',
  ...FINISHED_HUB_SLUGS.filter((slug) => slug !== 'social').map(
    (slug) => `/games/${slug}`,
  ),
  ...liveIntentPages.map((page) => intentPath(page)),
  ...Object.keys(coachFormats).map((slug) => `/games/${slug}/coaching`),
])
  CONTENT_UPDATED[path] = '2026-11-13';
/**
 * 15 November 2026: the "not affiliated with" disclaimers on /terms and
 * /trust-and-safety name every game owner, built from the game list, so the
 * newer games' owners (KRAFTON, Embark Studios, Marvel) are no longer missing.
 * /privacy shares the legal source file and so shares the date.
 */
for (const path of ['/terms', '/privacy', '/trust-and-safety'])
  CONTENT_UPDATED[path] = '2026-11-15';

// The booking explainer gained a contextual link to the optional PRO membership.
CONTENT_UPDATED['/how-it-works'] = '2026-11-24';

/** What git knows about the last two changes to one page's copy. */
export type ContentHistory = {
  /** Committer date (`YYYY-MM-DD`) of the newest commit that touched the copy. */
  landed: string;
  /**
   * Committer date of the commit that touched the same copy before that one.
   * Absent for copy that has only ever been written once.
   */
  previous?: string;
};

/**
 * The rule that keeps a declared `lastmod` honest. Returns the sentence to fail
 * with, or undefined when the declaration is defensible.
 *
 * It is a window rather than an equality because a committer date is not the day
 * the copy was written:
 *
 *  - A squash merge rewrites it. GitHub sets both the author and the committer
 *    date of a squashed pull request to the moment it lands, which is why every
 *    commit on main has `%as` equal to `%cs`. Copy written on the 9th and merged
 *    on the 10th reads as changed on the 10th, so an equality check failed on
 *    main for every pull request that merged a day after it was written. That is
 *    how it broke after #189, and the only ways to satisfy it were to guess the
 *    merge day while the branch was still open or to patch main afterwards.
 *  - Rewriting a page and changing your mind rewrites it twice. The second
 *    commit moves `landed` without changing what the merged page says, so the
 *    day that copy was written stays where it was.
 *
 * So a date is accepted when it falls between the last two commits that touched
 * the copy, which is the span it could honestly have been written in:
 *
 *  - Never later than `landed`. A date git has no commit for is a page
 *    announcing freshness that did not happen, and that stays a hard failure.
 *  - Never earlier than `previous`. Writing can precede a merge by any number of
 *    days, but it cannot precede the previous version of the same copy.
 *
 * That keeps the gate's purpose without a day-count tolerance to tune. A
 * forgotten bump leaves the declaration at the previous change's day, so the
 * next change to that copy fails it: staleness cannot accumulate past one
 * change, and it can never reach the scale that makes `lastmod` worthless.
 *
 * One thing the window cannot rescue: a branch that edits a page's copy and
 * reverts it inside a single day leaves two commits on that copy and no honest
 * date, because the merged page is unchanged while git says it changed today.
 * Keep that churn out of the history, with a fixup or an amend, and the page
 * keeps the date it already had.
 */
export function lastmodProblem(
  declared: string | undefined,
  { landed, previous }: ContentHistory,
): string | undefined {
  if (!declared) return `declares no lastmod; its copy changed ${landed}`;
  if (declared > landed)
    return `lastmod ${declared} is newer than the commit that changed its copy (${landed}); a page cannot announce a change git has no commit for. Set it to '${landed}'`;
  if (previous && declared < previous)
    return `lastmod ${declared} is older than the previous change to the same copy (${previous}), so it was not updated when the copy changed on ${landed}. Set it to the day you wrote the copy`;
  return undefined;
}
// 21 November 2026: every game row on /pricing that has a coaching page now
// links it, next to the game page link.
CONTENT_UPDATED['/pricing'] = '2026-11-21';
// 25 November 2026: the comparisons, /how-it-works and /trust-and-safety publish
// an Article node (headline, both dates, image, Duoly as author) in place of the
// bare WebPage, and the /developers/mcp TechArticle gained its publisher and image.
for (const path of [
  '/compare/e-pal',
  '/compare/metafy',
  '/compare/queueup',
  '/how-it-works',
  '/trust-and-safety',
  '/developers/mcp',
])
  CONTENT_UPDATED[path] = '2026-11-25';

/**
 * 1 December 2026: the repetition pass. Every game hub, teammate page and
 * coaching page stopped printing the same Discord line, the "for example"
 * lead-ins, the dated price stamps and the price restated in prose; prices now
 * sit in the price grid once. citable-answers.ts carries the shared closing and
 * price note, so /games/social moves with them. /about, /how-it-works and
 * /trust-and-safety lost the same Discord filler. /blog/what-does-lfg-mean
 * links each game page instead of the retired teammate pages, and so do
 * /blog/free-lfg-or-paid-teammate, /compare/e-pal and /compare/queueup. The
 * Valorant guide moved to /blog/valorant-duo-rank-restrictions with new copy,
 * and the pages that linked the old address link the new one.
 */
for (const path of [
  '/press',
  '/blog/valorant-duo-rank-restrictions',
  '/blog',
  '/find-gaming-buddies',
  '/blog/what-does-lfg-mean',
  '/blog/free-lfg-or-paid-teammate',
  '/compare/e-pal',
  '/compare/queueup',
  '/about',
  '/how-it-works',
  '/trust-and-safety',
  '/games/social',
  ...FINISHED_HUB_SLUGS.filter((slug) => slug !== 'social').map(
    (slug) => `/games/${slug}`,
  ),
  ...liveIntentPages.map((page) => intentPath(page)),
  ...Object.keys(coachFormats).map((slug) => `/games/${slug}/coaching`),
])
  CONTENT_UPDATED[path] = '2026-12-01';

/**
 * 1 December 2026: the coach guide moved to /blog/is-gaming-coaching-worth-it
 * with new copy, and the pages that linked the old address link the new one.
 */
for (const path of [
  '/blog/is-gaming-coaching-worth-it',
  '/coaching',
  '/compare/metafy',
  '/compare/queueup',
  '/reports/gaming-coaching-and-teammate-prices-2026',
])
  CONTENT_UPDATED[path] = '2026-12-01';
/**
 * 1 December 2026: the price report republished on that day's attributable
 * snapshot, with every row naming its seller, new medians, the ECB rate of the
 * snapshot day and a Changes in this edition section. /pricing,
 * /compare/metafy and /compare/queueup stopped describing the hourly sample as
 * rates from twelve platforms, since the hourly rates come from two.
 */
for (const path of [
  '/reports/gaming-coaching-and-teammate-prices-2026',
  '/pricing',
  '/compare/metafy',
  '/compare/queueup',
])
  CONTENT_UPDATED[path] = '2026-12-01';

/**
 * 2 December 2026: two new comparisons, /compare/tapin and /compare/fiverr,
 * each read from the rival's own pages that day. The comparisons, /blog,
 * /coaching and /blog/free-lfg-or-paid-teammate that link them changed too.
 */
for (const path of [
  '/compare/tapin',
  '/compare/fiverr',
  '/compare/e-pal',
  '/compare/metafy',
  '/compare/queueup',
  '/blog',
  '/coaching',
  '/blog/free-lfg-or-paid-teammate',
])
  CONTENT_UPDATED[path] = '2026-12-02';

/**
 * 3 December 2026: /e-girls launched, and the pages that now link it in their
 * copy changed with it: /games/social, /find-gaming-buddies and /compare/e-pal.
 */
for (const path of [
  '/e-girls',
  '/games/social',
  '/find-gaming-buddies',
  '/compare/e-pal',
])
  CONTENT_UPDATED[path] = '2026-12-03';

/**
 * 5 December 2026: coaching is sold per game in every game (owner decision),
 * no longer per hour. Every page whose own copy files said a lesson was an
 * hour moved with it, so the date follows those files rather than a hand list
 * of paths.
 */
const COACHING_PER_GAME_FILES = new Set([
  'src/content/coaching-examples.ts',
  'src/content/coaching-formats.ts',
  'src/content/coaching.ts',
  'src/content/fiverr-comparison.ts',
  'src/content/game-hubs/apex-legends.ts',
  'src/content/game-hubs/arc-raiders.ts',
  'src/content/game-hubs/call-of-duty.ts',
  'src/content/game-hubs/counter-strike-2.ts',
  'src/content/game-hubs/deadlock.ts',
  'src/content/game-hubs/dota-2.ts',
  'src/content/game-hubs/ea-sports-fc-27.ts',
  'src/content/game-hubs/fortnite.ts',
  'src/content/game-hubs/league-of-legends.ts',
  'src/content/game-hubs/marvel-rivals.ts',
  'src/content/game-hubs/minecraft.ts',
  'src/content/game-hubs/overwatch-2.ts',
  'src/content/game-hubs/pokemon-unite.ts',
  'src/content/game-hubs/pubg.ts',
  'src/content/game-hubs/rainbow-six-siege.ts',
  'src/content/game-hubs/rocket-league.ts',
  'src/content/game-hubs/teamfight-tactics.ts',
  'src/content/game-hubs/valorant.ts',
  'src/content/game-hubs/wild-rift.ts',
  'src/content/game-hubs/world-of-warcraft.ts',
  'src/content/intent-pages.ts',
  'src/content/metafy-comparison.ts',
  'src/content/queueup-comparison.ts',
  'src/content/tapin-comparison.ts',
  'src/pages/about.astro',
  'src/pages/ai.astro',
  'src/pages/blog/[slug].astro',
  'src/pages/blog/is-gaming-coaching-worth-it.astro',
  'src/pages/coaching.astro',
  'src/pages/compare/e-pal.astro',
  'src/pages/compare/fiverr.astro',
  'src/pages/compare/metafy.astro',
  'src/pages/compare/queueup.astro',
  'src/pages/compare/tapin.astro',
  'src/pages/developers/mcp.astro',
  'src/pages/fees-and-refunds.astro',
  'src/pages/games/[game]/coaching.astro',
  'src/pages/games/index.astro',
  'src/pages/get-paid-to-play-games.astro',
  'src/pages/how-it-works.astro',
  'src/pages/pricing.astro',
  'src/pages/reports/gaming-coaching-and-teammate-prices-2026.astro',
  'src/pages/trust-and-safety.astro',
  'src/server/seo/citable-answers.ts',
  'src/server/seo/coaching-examples.ts',
  'src/server/seo/fees.ts',
  'src/server/seo/llms-full.ts',
  'src/server/seo/llms.ts',
  'src/server/seo/press.ts',
  'src/server/seo/price-report.ts',
  'src/server/seo/price-table.ts',
  'src/server/seo/teammate-facts.ts',
  'src/site/price-dates.ts',
  'src/site/seo.ts',
]);
for (const [path, files] of Object.entries(CONTENT_SOURCES))
  if (files.some((file) => COACHING_PER_GAME_FILES.has(file)))
    CONTENT_UPDATED[path] = '2026-12-05';

/**
 * 5 December 2026: /compare/duoly-vs-e-pal went live, the one-on-one page
 * beside the E-Pal alternatives list, and the pages that link it changed with
 * it.
 */
for (const path of [
  '/compare/duoly-vs-e-pal',
  '/compare/e-pal',
  '/compare/tapin',
  '/compare/fiverr',
  '/blog',
  '/coaching',
  '/find-gaming-buddies',
])
  CONTENT_UPDATED[path] = '2026-12-05';
