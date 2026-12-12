"use client";

import { useState, type ReactNode } from "react";

import { SeriesCard } from "@/components/catalog/SeriesCard";
import { SeriesGridSkeleton } from "@/components/ui/Skeletons";
import { RefreshIcon } from "@/components/ui/icons";
import { useSeriesList } from "@/hooks/useSeriesList";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import type { Genre, SeriesSummary } from "@/lib/webtoon/types";

const GENRES: Genre[] = ["romance", "fantasy", "action", "drama", "youth"];

export function SeriesCatalog({
  locale,
  dict,
  initialData,
}: {
  locale: Locale;
  dict: Dictionary;
  initialData: SeriesSummary[];
}) {
  const [genre, setGenre] = useState<Genre | null>(null);
  const query = useSeriesList({ genre, initialData });

  return (
    <section id="latest" className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-accent">
            {dict.home.kicker}
          </p>
          <h2 className="mt-1 font-display text-2xl font-black tracking-tight sm:text-3xl">
            {dict.home.latest}
          </h2>
        </div>
        <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 hide-scrollbar" role="tablist" aria-label={dict.home.latest}>
          <FilterChip active={genre === null} onClick={() => setGenre(null)}>
            {dict.common.all}
          </FilterChip>
          {GENRES.map((item) => (
            <FilterChip key={item} active={genre === item} onClick={() => setGenre(item)}>
              {dict.genres[item]}
            </FilterChip>
          ))}
        </div>
      </div>

      {query.isError ? (
        <div className="rounded-2xl border border-accent/25 bg-accent-soft/60 p-6 text-center">
          <p className="text-sm font-bold text-accent-strong">{dict.error.networkTitle}</p>
          <p className="mt-1 text-xs text-ink-500">{dict.error.networkDescription}</p>
          <button
            type="button"
            onClick={() => query.refetch()}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-xs font-extrabold text-white"
          >
            <RefreshIcon size={15} />
            {dict.error.retry}
          </button>
        </div>
      ) : query.isPending ? (
        <SeriesGridSkeleton />
      ) : (
        <>
          <p className="mb-4 text-xs font-semibold text-ink-400">
            {dict.home.count.replace("{count}", String(query.data?.length ?? 0))}
          </p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {query.data?.map((series) => (
              <SeriesCard key={series.id} series={series} locale={locale} dict={dict} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition",
        active
          ? "bg-ink-900 text-white shadow-sm"
          : "border border-paper-line bg-white/70 text-ink-500 hover:border-ink-300 hover:text-ink-900",
      )}
    >
      {children}
    </button>
  );
}
