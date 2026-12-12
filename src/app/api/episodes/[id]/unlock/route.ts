import {
  errorResponse,
  failureResponse,
  jsonNoStore,
  shouldSimulateFailure,
  simulateLatency,
} from "@/lib/api/simulate";
import { getEpisodeById } from "@/lib/webtoon/catalog";

interface UnlockBody {
  cost?: unknown;
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  await simulateLatency(260, 620);
  if (shouldSimulateFailure(request)) {
    return failureResponse();
  }

  const { id } = await context.params;
  const episode = getEpisodeById(id);
  if (!episode) {
    return errorResponse("EPISODE_NOT_FOUND", 404);
  }
  if (episode.isFree) {
    return errorResponse("EPISODE_ALREADY_FREE", 409);
  }

  const body = (await request.json().catch(() => null)) as UnlockBody | null;
  const requestedCost = body?.cost;

  // The price of an episode is decided on the server; the client may only
  // confirm what it is about to pay.
  if (requestedCost !== undefined && requestedCost !== episode.coinCost) {
    return errorResponse("COST_MISMATCH", 400, { coinCost: episode.coinCost });
  }

  return jsonNoStore({
    episodeId: episode.id,
    cost: episode.coinCost,
    unlockedAt: new Date().toISOString(),
  });
}
