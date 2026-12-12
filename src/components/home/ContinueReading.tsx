"use client";

import Link from "next/link";

import { ArrowRightIcon, BookIcon } from "@/components/ui/icons";
import { useHydrated } from "@/hooks/useHydrated";
import { format, type Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { useReaderStore } from "@/stores/reader";
import type { EpisodeSummary, SeriesSummary } from "@/lib/webtoon/types";

export function ContinueReading({
  locale,
  dict,
  series,
  episodesBySeries,
}: {
  locale: Locale;
  dict: Dictionary;
  series: SeriesSummary[];
  episodesBySeries: Record<string, EpisodeSummary[]>;
}) {
  const hydrated = useHydrated();
  const lastRead = useReaderStore((state) => state.lastRead);
  const progress = useReaderStore((state) => state.progress);

  if (!hydrated) return null;

  const items = Object.entries(lastRead)
    .map(([seriesId, episodeNumber]) => {
      const target = series.find((item) => item.id === seriesId);
      if (!target) return null;
      const episode = episodesBySeries[seriesId]?.find((item) => item.number === episodeNumber);
      if (!episode) return null;
      const saved = progress[episode.id];
      return {
        series: target,
        episode,
        percent: Math.round((saved?.ratio ?? 0) * 100),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .slice(0, 3);

  if (items.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-4 sm:px-6">
      <div className="rounded-3xl border border-paper-line bg-white/70 p-4 sm:p-5">
        <h2 className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-ink-400">
          <BookIcon size={15} />
          {dict.home.continue}
        </h2>
        <ul className="grid gap-2 sm:grid-cols-3">
          {items.map((item) => (
            <li key={item.episode.id}>
              <Link
                href={`/${locale}/series/${item.series.slug}/episode/${item.episode.number}`}
                className="group flex items-center gap-3 rounded-2xl border border-transparent bg-white p-2.5 shadow-sm ring-1 ring-paper-line transition hover:-translate-y-0.5 hover:border-accent/30"
              >
                <div
                  className="grid size-14 shrink-0 place-items-center rounded-xl font-display text-lg font-black text-white"
                  style={{
                    background: `linear-gradient(150deg, ${item.series.theme.from}, ${item.series.theme.to})`,
                  }}
                >
                  {item.episode.number}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink-900">{item.series.title[locale]}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-ink-400">
                    {format(dict.home.lastRead, {
                      episode: item.episode.number,
                      percent: item.percent,
                    })}
                  </p>
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-paper-dim">
                    <span
                      className="block h-full rounded-full bg-accent"
                      style={{ width: `${Math.max(4, item.percent)}%` }}
                    />
                  </div>
                </div>
                <ArrowRightIcon size={16} className="text-ink-300 transition group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
