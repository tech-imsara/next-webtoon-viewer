import {
  errorResponse,
  failureResponse,
  jsonNoStore,
  shouldSimulateFailure,
  simulateLatency,
} from "@/lib/api/simulate";
import {
  getEpisodeById,
  getEpisodeNeighbors,
  getSeriesById,
  toSeriesSummary,
} from "@/lib/webtoon/catalog";
import {
  isEpisodeReadable,
  parseUnlockedHeader,
  UNLOCKED_HEADER,
} from "@/lib/webtoon/entitlement";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  await simulateLatency(200, 560);
  if (shouldSimulateFailure(request)) {
    return failureResponse();
  }

  const { id } = await context.params;
  const episode = getEpisodeById(id);
  if (!episode) {
    return errorResponse("EPISODE_NOT_FOUND", 404);
  }

  const unlocked = parseUnlockedHeader(request.headers.get(UNLOCKED_HEADER));
  if (!isEpisodeReadable(episode, unlocked)) {
    return errorResponse("EPISODE_LOCKED", 402, { coinCost: episode.coinCost });
  }

  const series = getSeriesById(episode.seriesId);

  return jsonNoStore({
    episode,
    series: series ? toSeriesSummary(series) : null,
    neighbors: getEpisodeNeighbors(episode.seriesId, episode.number),
  });
}
