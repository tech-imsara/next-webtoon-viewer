"use client";

import { useQueryClient } from "@tanstack/react-query";
import { Suspense } from "react";

import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { ErrorPanel } from "@/components/ui/ErrorPanel";
import { ReaderSkeleton } from "@/components/ui/Skeletons";
import { ReaderShell } from "@/components/viewer/ReaderShell";
import { UnlockGate } from "@/components/viewer/UnlockGate";
import { useEpisodeDetail } from "@/hooks/useEpisodeDetail";
import { useHydrated } from "@/hooks/useHydrated";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import type { EpisodeSummary, SeriesSummary } from "@/lib/webtoon/types";
import { useWalletStore } from "@/stores/wallet";

interface EpisodeReaderProps {
  locale: Locale;
  dict: Dictionary;
  series: SeriesSummary;
  episode: EpisodeSummary;
  neighbors: { prev: EpisodeSummary | null; next: EpisodeSummary | null };
}

export function EpisodeReader(props: EpisodeReaderProps) {
  const { locale, dict, series, episode } = props;
  const hydrated = useHydrated();
  const unlocked = useWalletStore((state) =>
    state.unlockedEpisodeIds.includes(episode.id),
  );
  const queryClient = useQueryClient();
  const readable = episode.isFree || (hydrated && unlocked);

  if (!readable) {
    return (
      <UnlockGate locale={locale} dict={dict} series={series} episode={episode} />
    );
  }

  const retry = () => {
    void queryClient.resetQueries({ queryKey: ["episode", episode.id] });
  };

  return (
    <ErrorBoundary
      onReset={retry}
      fallback={(reset) => (
        <div className="min-h-dvh bg-[#08090d] pb-10">
          <ErrorPanel
            dict={dict}
            backHref={`/${locale}/series/${series.slug}`}
            onRetry={() => {
              reset();
              retry();
            }}
          />
        </div>
      )}
    >
      <Suspense
        fallback={
          <div className="min-h-dvh bg-[#08090d]">
            <ReaderSkeleton />
          </div>
        }
      >
        <EpisodeStream {...props} />
      </Suspense>
    </ErrorBoundary>
  );
}

function EpisodeStream({
  locale,
  dict,
  series,
  episode,
}: EpisodeReaderProps) {
  const { data } = useEpisodeDetail(episode.id);

  return (
    <ReaderShell
      locale={locale}
      dict={dict}
      series={data.series ?? series}
      episode={data.episode}
      neighbors={data.neighbors}
    />
  );
}
