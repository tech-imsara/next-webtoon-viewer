import { notFound } from "next/navigation";

import { SeriesCatalog } from "@/components/catalog/SeriesCatalog";
import { Hero } from "@/components/home/Hero";
import { ContinueReading } from "@/components/home/ContinueReading";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import {
  getEpisodeSummaries,
  getSeriesSummaries,
} from "@/lib/webtoon/catalog";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const series = getSeriesSummaries();
  const featured = series[0];
  if (!featured) notFound();

  const episodesBySeries = Object.fromEntries(
    series.map((item) => [item.id, getEpisodeSummaries(item.id)]),
  );

  return (
    <div className="pb-4">
      <Hero locale={locale} dict={dict} featured={featured} />
      <ContinueReading
        locale={locale}
        dict={dict}
        series={series}
        episodesBySeries={episodesBySeries}
      />
      <div className="pt-8">
        <SeriesCatalog locale={locale} dict={dict} initialData={series} />
      </div>
    </div>
  );
}
