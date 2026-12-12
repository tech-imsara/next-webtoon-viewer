import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { CoverArt } from "@/components/catalog/CoverArt";
import { EpisodeList } from "@/components/series/EpisodeList";
import { SeriesActions } from "@/components/series/SeriesActions";
import { EyeIcon, StarIcon } from "@/components/ui/icons";
import { formatCompact } from "@/lib/format";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import {
  getEpisodeSummaries,
  getSeriesBySlug,
  toSeriesSummary,
} from "@/lib/webtoon/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const series = getSeriesBySlug(slug);
  if (!series) return { title: "TOONPANE" };
  const lang = isLocale(locale) ? locale : "ko";
  return {
    title: `${series.title[lang]} — TOONPANE`,
    description: series.synopsis[lang],
  };
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const series = getSeriesBySlug(slug);
  if (!series) notFound();

  const summary = toSeriesSummary(series);
  const episodes = getEpisodeSummaries(series.id);
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-8 pt-6 sm:px-6">
      <nav className="mb-5 flex items-center gap-2 text-[11px] font-semibold text-ink-400">
        <Link href={`/${locale}`} className="transition hover:text-ink-900">
          {dict.series.list}
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink-600">{series.title[locale]}</span>
      </nav>

      <section className="grid gap-6 sm:grid-cols-[220px_1fr] sm:gap-8">
        <div className="group mx-auto w-full max-w-[220px]">
          <CoverArt series={summary} titleOverlay locale={locale} className="aspect-[3/4] w-full shadow-panel" />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-ink-900 px-2.5 py-1 text-[10px] font-extrabold text-white">
              {dict.genres[series.genre]}
            </span>
            <span className="rounded-full border border-paper-line bg-white px-2.5 py-1 text-[10px] font-bold text-ink-500">
              {dict.status[series.status]}
            </span>
            <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-extrabold text-accent-strong">
              {series.updateDay[locale]}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
            {series.title[locale]}
          </h1>
          <p className="mt-1 text-sm font-semibold text-ink-400">{series.author}</p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-500">
            {series.synopsis[locale]}
          </p>

          <div className="mt-5 grid max-w-lg grid-cols-3 gap-2">
            <Stat
              label={dict.series.rating}
              value={
                <span className="inline-flex items-center gap-1">
                  <StarIcon size={13} className="text-gold-deep" />
                  {series.rating.toFixed(1)}
                </span>
              }
            />
            <Stat
              label={dict.series.views}
              value={
                <span className="inline-flex items-center gap-1">
                  <EyeIcon size={13} className="text-ink-300" />
                  {formatCompact(series.views, locale)}
                </span>
              }
            />
            <Stat
              label={dict.series.episodes}
              value={dict.series.episodeCount.replace("{count}", String(summary.episodeCount))}
            />
          </div>

          <div className="mt-6">
            <SeriesActions locale={locale} dict={dict} series={summary} />
          </div>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {series.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-paper-line bg-white/60 px-2.5 py-1 text-[10px] font-semibold text-ink-400"
              >
                #{tag}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-xl font-black tracking-tight">
            {dict.series.episodes}
          </h2>
          <p className="text-xs font-semibold text-ink-400">
            {dict.series.episodeCount.replace("{count}", String(summary.episodeCount))} ·{" "}
            {dict.status[series.status]}
          </p>
        </div>
        <EpisodeList
          locale={locale}
          dict={dict}
          series={summary}
          episodes={episodes}
        />
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-2xl border border-paper-line bg-white/70 px-3 py-2.5">
      <p className="text-[10px] font-bold uppercase tracking-wide text-ink-300">{label}</p>
      <p className="mt-0.5 text-sm font-extrabold text-ink-800">{value}</p>
    </div>
  );
}
