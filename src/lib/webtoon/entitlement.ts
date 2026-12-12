import type { Episode } from "@/lib/webtoon/types";

export const UNLOCKED_HEADER = "x-unlocked-episodes";

/** Reads `x-unlocked-episodes: id1,id2` into a trimmed list. */
export function parseUnlockedHeader(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

/** Server-side gate used by `GET /api/episodes/[id]`. */
export function isEpisodeReadable(
  episode: Pick<Episode, "id" | "isFree">,
  unlockedIds: readonly string[],
): boolean {
  return episode.isFree || unlockedIds.includes(episode.id);
}
