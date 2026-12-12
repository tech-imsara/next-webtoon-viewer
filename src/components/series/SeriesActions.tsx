"use client";

import Link from "next/link";

import { ArrowRightIcon, BookIcon } from "@/components/ui/icons";
import { useHydrated } from "@/hooks/useHydrated";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { useReaderStore } from "@/stores/reader";
import type { SeriesSummary } from "@/lib/webtoon/types";

export function SeriesActions({
  locale,
  dict,
  series,
}: {
  locale: Locale;
  dict: Dictionary;
  series: SeriesSummary;
}) {
  const hydrated = useHydrated();
  const lastEpisode = useReaderStore((state) => state.lastRead[series.id]);

  const targetEpisode =
    hydrated && lastEpisode && lastEpisode >= 1 ? lastEpisode : 1;
  const resuming = targetEpisode > 1;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href={`/${locale}/series/${series.slug}/episode/${targetEpisode}`}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-extrabold text-white shadow-[0_18px_40px_-18px_rgba(255,59,92,0.95)] transition hover:-translate-y-0.5 hover:bg-accent-strong"
      >
        <BookIcon size={17} />
        {resuming ? dict.series.continue : dict.series.firstEpisode}
        <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">
          {targetEpisode}
          {locale === "ko" ? "화" : locale === "ja" ? "話" : " ep"}
        </span>
      </Link>
      <Link
        href={`/${locale}/series/${series.slug}/episode/${series.latestEpisode}`}
        className="inline-flex h-12 items-center gap-2 rounded-full border border-paper-line bg-white/80 px-6 text-sm font-bold text-ink-700 transition hover:border-ink-300 hover:bg-white"
      >
        {dict.series.episodes}
        <span className="text-[11px] text-ink-400">
          {series.latestEpisode}
          {locale === "ko" ? "화" : locale === "ja" ? "話" : ""}
        </span>
        <ArrowRightIcon size={16} />
      </Link>
    </div>
  );
}
