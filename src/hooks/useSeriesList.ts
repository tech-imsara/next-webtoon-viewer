"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { apiFetch } from "@/lib/api/client";
import type { SeriesListResponse } from "@/lib/api/types";
import type { Genre, SeriesSummary } from "@/lib/webtoon/types";
import { useReaderStore } from "@/stores/reader";

export interface UseSeriesListOptions {
  genre?: Genre | null;
  initialData?: SeriesSummary[];
}

export function useSeriesList({ genre = null, initialData }: UseSeriesListOptions = {}) {
  const simulateFailure = useReaderStore((state) => state.simulateFailure);

  return useQuery({
    queryKey: ["series-list", genre ?? "all"],
    queryFn: async () => {
      const query = genre ? `?genre=${genre}` : "";
      const data = await apiFetch<SeriesListResponse>(`/api/series${query}`, {
        simulateFailure,
      });
      return data.items;
    },
    initialData: genre === null ? initialData : undefined,
    placeholderData: (previous) => previous ?? (genre === null ? initialData : undefined),
    staleTime: 30_000,
  });
}

/** Client-side filter used by the catalog chips once the list is loaded. */
export function useFilteredSeries(
  series: SeriesSummary[] | undefined,
  genre: Genre | null,
): SeriesSummary[] {
  return useMemo(() => {
    if (!series) return [];
    return genre ? series.filter((item) => item.genre === genre) : series;
  }, [genre, series]);
}
