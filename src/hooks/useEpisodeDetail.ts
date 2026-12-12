"use client";

import { useSuspenseQuery } from "@tanstack/react-query";

import { apiFetch } from "@/lib/api/client";
import type { EpisodeDetailResponse } from "@/lib/api/types";
import { UNLOCKED_HEADER } from "@/lib/webtoon/entitlement";
import { useReaderStore } from "@/stores/reader";
import { useWalletStore } from "@/stores/wallet";

/**
 * Panels only ship to the client when the episode is free or entitled.
 * The unlocked ids travel in a request header so the route handler can gate.
 */
export function useEpisodeDetail(episodeId: string) {
  const simulateFailure = useReaderStore((state) => state.simulateFailure);

  return useSuspenseQuery({
    queryKey: ["episode", episodeId, simulateFailure],
    queryFn: () =>
      apiFetch<EpisodeDetailResponse>(`/api/episodes/${episodeId}`, {
        simulateFailure,
        headers: {
          [UNLOCKED_HEADER]: useWalletStore.getState().unlockedEpisodeIds.join(","),
        },
      }),
    retry: false,
    staleTime: 5 * 60_000,
  });
}
