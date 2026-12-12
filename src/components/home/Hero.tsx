import Link from "next/link";

import { Scene } from "@/components/art/Scene";
import { ArrowRightIcon, CoinIcon, SparkIcon, StarIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatCompact } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";
import type { SeriesSummary } from "@/lib/webtoon/types";

export function Hero({
  locale,
  dict,
  featured,
}: {
  locale: Locale;
  dict: Dictionary;
  featured: SeriesSummary;
}) {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -left-32 top-0 size-[420px] rounded-full opacity-40 blur-3xl"
        style={{ background: featured.theme.accent }}
      />
      <div
        className="pointer-events-none absolute -right-24 top-24 size-[380px] rounded-full opacity-30 blur-3xl"
        style={{ background: featured.theme.to }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-16">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-white/80 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-accent-strong">
            <SparkIcon size={13} />
            {dict.home.featured}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2rem,5.4vw,3.6rem)] font-black leading-[1.08] tracking-tight text-balance">
            {featured.title[locale]}
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-500 sm:text-[15px]">
            {featured.synopsis[locale]}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="rounded-full bg-ink-900 px-2.5 py-1 text-white">
              {dict.genres[featured.genre]}
            </span>
            <span className="rounded-full border border-paper-line bg-white px-2.5 py-1 text-ink-500">
              {dict.status[featured.status]}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-paper-line bg-white px-2.5 py-1 text-ink-500">
              <StarIcon size={11} className="text-gold-deep" />
              {featured.rating.toFixed(1)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-paper-line bg-white px-2.5 py-1 text-ink-500">
              <CoinIcon size={12} />
              {dict.series.coinCost.replace("{count}", "3")}
            </span>
            <span className="text-ink-300">
              {formatCompact(featured.views, locale)} {dict.series.views}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/${locale}/series/${featured.slug}/episode/1`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-extrabold text-white shadow-[0_18px_40px_-18px_rgba(255,59,92,0.95)] transition hover:-translate-y-0.5 hover:bg-accent-strong"
            >
              {dict.home.cta}
              <ArrowRightIcon size={17} />
            </Link>
            <Link
              href={`/${locale}/series/${featured.slug}`}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-paper-line bg-white/80 px-6 text-sm font-bold text-ink-700 transition hover:border-ink-300 hover:bg-white"
            >
              {dict.series.firstEpisode}
            </Link>
          </div>

          <p className="mt-6 text-[11px] font-medium text-ink-300">
            {featured.author} · {featured.updateDay[locale]} · {dict.series.episodeCount.replace("{count}", String(featured.episodeCount))}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[420px]">
          <div
            className="absolute -right-3 top-6 hidden h-full w-full rounded-[26px] border border-white/20 sm:block"
            style={{
              background: `linear-gradient(160deg, ${featured.theme.from}, ${featured.theme.to})`,
              transform: "rotate(4deg)",
            }}
          />
          <div className="relative overflow-hidden rounded-[26px] shadow-panel ring-1 ring-black/10">
            <div className="aspect-[4/5]">
              <Scene spec={featured.coverScene} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/70">
                  Episode 1
                </p>
                <p className="font-display text-lg font-black text-white">
                  {dict.gate.freeHint}
                </p>
              </div>
              <Link
                href={`/${locale}/series/${featured.slug}/episode/1`}
                aria-label={dict.home.cta}
                className="grid size-11 place-items-center rounded-full bg-white text-ink-900 shadow-lg transition hover:scale-105"
              >
                <ArrowRightIcon size={19} />
              </Link>
            </div>
          </div>

          <div className="absolute -left-4 top-8 hidden rounded-2xl border border-paper-line bg-white/95 px-3.5 py-2.5 shadow-card backdrop-blur sm:block">
            <p className="text-[10px] font-bold text-ink-400">{dict.status[featured.status]}</p>
            <p className="text-sm font-black text-ink-900">
              {featured.latestEpisode}
              {locale === "ko" ? "화 연재중" : locale === "ja" ? "話 連載中" : " eps live"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
