import { RANKS, SERVICE_RANKS } from '../design-reference/lib/ranks';
/**
 * Rank values are the exact union of the game's main and service ladders. Tournament tiers
 * (League Clash Tier I–IV, TOURNAMENT_TIERS) are a team's bracket, not a player rank, so they
 * stay out: they live in their own table in lib/ranks.js.
 */
export function ranksForGame(game: string): string[] {
  const base = (RANKS as Record<string, (string | number)[][]>)[game] ?? [];
  const modes =
    (SERVICE_RANKS as Record<string, Record<string, (string | number)[][]>>)[
      game
    ] ?? {};
  return [
    ...new Set(
      [...base, ...Object.values(modes).flat()]
        .map((r) => r[0])
        .filter((r): r is string => typeof r === 'string'),
    ),
  ];
}
