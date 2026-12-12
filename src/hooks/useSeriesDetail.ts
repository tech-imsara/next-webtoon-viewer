"use client";

import { useQuery } from "@tanstack/react-query";

import { apiFetch } from "@/lib/api/client";
import type { SeriesDetailResponse } from "@/lib/api/types";
import { useReaderStore } from "@/stores/reader";

export function useSeriesDetail(slug: string, initialData?: SeriesDetailResponse) {
  const simulateFailure = useReaderStore((state) => state.simulateFailure);

  return useQuery({
    queryKey: ["series", slug],
    queryFn: () => apiFetch<SeriesDetailResponse>(`/api/series/${slug}`, { simulateFailure }),
    initialData,
    staleTime: 60_000,
  });
}
