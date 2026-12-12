import {
  errorResponse,
  failureResponse,
  jsonNoStore,
  shouldSimulateFailure,
  simulateLatency,
} from "@/lib/api/simulate";
import {
  getEpisodeSummaries,
  getSeriesBySlug,
  toSeriesSummary,
} from "@/lib/webtoon/catalog";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  await simulateLatency(160, 420);
  if (shouldSimulateFailure(request)) {
    return failureResponse();
  }

  const { slug } = await context.params;
  const series = getSeriesBySlug(slug);
  if (!series) {
    return errorResponse("SERIES_NOT_FOUND", 404);
  }

  return jsonNoStore({
    series: toSeriesSummary(series),
    episodes: getEpisodeSummaries(series.id),
  });
}
