import Link from "next/link";

import { CoverArt } from "@/components/catalog/CoverArt";
import { StarIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatCompact } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";
import type { SeriesSummary } from "@/lib/webtoon/types";

export function SeriesCard({
  series,
  locale,
  dict,
}: {
  series: SeriesSummary;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Link
      href={`/${locale}/series/${series.slug}`}
      className="group block focus:outline-none"
      aria-label={series.title[locale]}
    >
      <CoverArt
        series={series}
        className="aspect-[3/4] w-full shadow-card transition duration-300 group-hover:-translate-y-1 group-hover:shadow-panel"
      />
      <div className="mt-3 space-y-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-ink-900 px-2 py-0.5 text-[10px] font-extrabold text-white">
            {dict.genres[series.genre]}
          </span>
          <span className="rounded-full border border-paper-line bg-white px-2 py-0.5 text-[10px] font-bold text-ink-500">
            {dict.status[series.status]}
          </span>
          {series.freeEpisodeCount > 0 ? (
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-extrabold text-accent-strong">
              {series.freeEpisodeCount}
              {locale === "ko" ? "화 무료" : locale === "ja" ? "話無料" : " free"}
            </span>
          ) : null}
        </div>
        <h3 className="font-display text-base font-black leading-snug tracking-tight text-ink-900">
          {series.title[locale]}
        </h3>
        <p className="flex items-center gap-2 text-[11px] font-medium text-ink-400">
          <span>{series.author}</span>
          <span aria-hidden>·</span>
          <span>{dict.series.episodeCount.replace("{count}", String(series.episodeCount))}</span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-0.5 text-ink-500">
            <StarIcon size={11} className="text-gold-deep" />
            {series.rating.toFixed(1)}
          </span>
        </p>
        <p className="text-[10px] font-medium uppercase tracking-wide text-ink-300">
          {formatCompact(series.views, locale)} · {series.updateDay[locale]}
        </p>
      </div>
    </Link>
  );
}
