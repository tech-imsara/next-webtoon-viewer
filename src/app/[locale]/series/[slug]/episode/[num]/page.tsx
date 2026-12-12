import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EpisodeReader } from "@/components/viewer/EpisodeReader";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import {
  getEpisodeByNumber,
  getEpisodeNeighbors,
  getSeriesBySlug,
  toEpisodeSummary,
  toSeriesSummary,
} from "@/lib/webtoon/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string; num: string }>;
}): Promise<Metadata> {
  const { locale, slug, num } = await params;
  const series = getSeriesBySlug(slug);
  const number = Number(num);
  const episode = series && Number.isInteger(number)
    ? getEpisodeByNumber(series.id, number)
    : undefined;

  if (!series || !episode) return { title: "TOONPANE" };
  const lang = isLocale(locale) ? locale : "ko";
  return {
    title: `${series.title[lang]} ${episode.number}화 — TOONPANE`,
    description: episode.title[lang],
  };
}

export default async function EpisodePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; num: string }>;
}) {
  const { locale, slug, num } = await params;
  if (!isLocale(locale)) notFound();

  const series = getSeriesBySlug(slug);
  if (!series) notFound();

  const number = Number(num);
  if (!Number.isInteger(number) || number < 1) notFound();

  const episode = getEpisodeByNumber(series.id, number);
  if (!episode) notFound();

  const dict = getDictionary(locale);

  return (
    <EpisodeReader
      locale={locale}
      dict={dict}
      series={toSeriesSummary(series)}
      episode={toEpisodeSummary(episode)}
      neighbors={getEpisodeNeighbors(series.id, number)}
    />
  );
}
