/**
 * Games with no registered player on 1 December 2026, checked in the
 * database. Remove a slug once a player for that game registers.
 *
 * A game page with nobody to book is a thin page for a searcher, so these
 * games keep their pages for visitors but render them with
 * `noindex, follow` and leave them out of INDEXABLE_PATHS, the sitemaps and
 * the llms files: the hub (/games/<slug>), the coaching page
 * (/games/<slug>/coaching) and Deadlock's LFG page.
 */
export const NO_SUPPLY_GAME_SLUGS: readonly string[] = [
  'valorant',
  'deadlock',
  'rainbow-six-siege',
  'dota-2',
  'apex-legends',
  'overwatch-2',
  'fortnite',
  'call-of-duty',
  'pubg',
  'rocket-league',
  'ea-sports-fc-27',
];

/** True when at least one registered player covers the game. */
export const gameHasSupply = (slug: string) =>
  !NO_SUPPLY_GAME_SLUGS.includes(slug);

/** The robots value a game page renders, from the supply list above. */
export const gameIndexing = (slug: string) =>
  gameHasSupply(slug) ? 'index, follow' : 'noindex, follow';
