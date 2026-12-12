"use client";

import Link from "next/link";

import { ChevronRightIcon, CoinIcon, LockIcon } from "@/components/ui/icons";
import { useHydrated } from "@/hooks/useHydrated";
import { useSeriesDetail } from "@/hooks/useSeriesDetail";
import { formatDate } from "@/lib/format";
import { format, type Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/cn";
import type { EpisodeSummary, SeriesSummary } from "@/lib/webtoon/types";
import { useReaderStore } from "@/stores/reader";
import { useWalletStore } from "@/stores/wallet";

export function EpisodeList({
  locale,
  dict,
  series,
  episodes,
}: {
  locale: Locale;
  dict: Dictionary;
  series: SeriesSummary;
  episodes: EpisodeSummary[];
}) {
  const hydrated = useHydrated();
  const unlocked = useWalletStore((state) => state.unlockedEpisodeIds);
  const progress = useReaderStore((state) => state.progress);
  const detail = useSeriesDetail(series.slug, { series, episodes });
  const rows = detail.data?.episodes ?? episodes;

  return (
    <ol className="overflow-hidden rounded-3xl border border-paper-line bg-white/80">
      {rows.map((episode) => {
        const unlockedNow = hydrated && unlocked.includes(episode.id);
        const readable = episode.isFree || unlockedNow;
        const saved = progress[episode.id];
        const percent = Math.round((saved?.ratio ?? 0) * 100);
        const read = percent >= 98;

        return (
          <li key={episode.id} className="border-b border-paper-line last:border-b-0">
            <Link
              href={`/${locale}/series/${series.slug}/episode/${episode.number}`}
              className="group flex items-center gap-3 px-3.5 py-3 transition hover:bg-paper/70 sm:gap-4 sm:px-4"
            >
              <span
                className="relative grid aspect-[4/3] w-16 shrink-0 place-items-center overflow-hidden rounded-xl font-display text-lg font-black text-white/90 sm:w-20"
                style={{
                  background: `linear-gradient(150deg, ${series.theme.from}, ${series.theme.to})`,
                }}
              >
                <span className="absolute inset-0 bg-black/25" />
                <span className="relative">{episode.number}</span>
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-ink-400">
                    {episode.number}
                    {locale === "ko" ? "화" : locale === "ja" ? "話" : ""}
                  </span>
                  {episode.isNew ? (
                    <span className="rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-black text-white">
                      {dict.series.newBadge}
                    </span>
                  ) : null}
                  {episode.isFree ? (
                    <span className="rounded-full bg-mint/20 px-1.5 py-0.5 text-[9px] font-extrabold text-[#0f7a63]">
                      {dict.series.free}
                    </span>
                  ) : !readable ? (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-paper-dim px-1.5 py-0.5 text-[9px] font-bold text-ink-500">
                      <LockIcon size={9} />
                      {format(dict.series.coinCost, { count: episode.coinCost })}
                    </span>
                  ) : null}
                  {read ? (
                    <span className="rounded-full border border-paper-line px-1.5 py-0.5 text-[9px] font-bold text-ink-400">
                      {dict.series.read}
                    </span>
                  ) : percent > 0 ? (
                    <span className="rounded-full bg-accent-soft px-1.5 py-0.5 text-[9px] font-extrabold text-accent-strong">
                      {percent}%
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 truncate text-sm font-bold text-ink-900 sm:text-[15px]">
                  {episode.title[locale]}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-ink-300">
                  {formatDate(episode.publishedAt, locale)}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {!readable ? (
                  <span className="hidden items-center gap-1 rounded-full bg-paper-dim px-2 py-1 text-[10px] font-bold text-ink-500 sm:inline-flex">
                    <CoinIcon size={12} />
                    {episode.coinCost}
                  </span>
                ) : null}
                <ChevronRightIcon
                  size={18}
                  className={cn(
                    "text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-accent",
                  )}
                />
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
