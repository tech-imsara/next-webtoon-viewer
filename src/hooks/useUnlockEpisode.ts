"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiFetch } from "@/lib/api/client";
import type { UnlockResponse } from "@/lib/api/types";
import { useReaderStore } from "@/stores/reader";
import { useWalletStore, type UnlockResult } from "@/stores/wallet";

export interface UnlockVariables {
  episodeId: string;
  cost: number;
}

/**
 * Simulated purchase of a single episode. The server confirms the price, then
 * the wallet store spends the coins and records the entitlement atomically.
 */
export function useUnlockEpisode() {
  const queryClient = useQueryClient();
  const simulateFailure = useReaderStore((state) => state.simulateFailure);
  const unlockEpisode = useWalletStore((state) => state.unlockEpisode);

  return useMutation<{ response: UnlockResponse; result: UnlockResult }, Error, UnlockVariables>({
    mutationFn: async ({ episodeId, cost }) => {
      const response = await apiFetch<UnlockResponse>(
        `/api/episodes/${episodeId}/unlock`,
        {
          method: "POST",
          body: { cost },
          simulateFailure,
        },
      );
      return { response, result: unlockEpisode(response.episodeId, response.cost) };
    },
    onSuccess: ({ response }) => {
      queryClient.invalidateQueries({ queryKey: ["episode", response.episodeId] });
    },
  });
}
