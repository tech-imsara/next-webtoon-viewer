import {
  failureResponse,
  jsonNoStore,
  shouldSimulateFailure,
  simulateLatency,
} from "@/lib/api/simulate";
import { getSeriesSummaries } from "@/lib/webtoon/catalog";
import type { Genre, SeriesStatus } from "@/lib/webtoon/types";

const GENRES: Genre[] = ["romance", "fantasy", "action", "drama", "youth"];
const STATUSES: SeriesStatus[] = ["ongoing", "completed"];

export async function GET(request: Request) {
  await simulateLatency(150, 380);
  if (shouldSimulateFailure(request)) {
    return failureResponse();
  }

  const { searchParams } = new URL(request.url);
  const genre = searchParams.get("genre");
  const status = searchParams.get("status");

  let items = getSeriesSummaries();
  if (genre && (GENRES as string[]).includes(genre)) {
    items = items.filter((series) => series.genre === genre);
  }
  if (status && (STATUSES as string[]).includes(status)) {
    items = items.filter((series) => series.status === status);
  }

  return jsonNoStore({ items, total: items.length });
}
