"use client";

import Link from "next/link";
import { useState } from "react";

import { Scene } from "@/components/art/Scene";
import { ChargeModal } from "@/components/wallet/ChargeModal";
import { ChevronLeftIcon, CoinIcon, LockIcon } from "@/components/ui/icons";
import { useHydrated } from "@/hooks/useHydrated";
import { useUnlockEpisode } from "@/hooks/useUnlockEpisode";
import { format, type Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import type { EpisodeSummary, SeriesSummary } from "@/lib/webtoon/types";
import { useWalletStore } from "@/stores/wallet";

export function UnlockGate({
  locale,
  dict,
  series,
  episode,
}: {
  locale: Locale;
  dict: Dictionary;
  series: SeriesSummary;
  episode: EpisodeSummary;
}) {
  const hydrated = useHydrated();
  const coins = useWalletStore((state) => state.coins);
  const unlockEpisode = useUnlockEpisode();
  const [chargeOpen, setChargeOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const balance = hydrated ? coins : 0;
  const shortfall = Math.max(0, episode.coinCost - balance);
  const pending = unlockEpisode.isPending;

  function handleUnlock() {
    if (!hydrated) return;
    if (shortfall > 0) {
      setChargeOpen(true);
      return;
    }
    setError(null);
    unlockEpisode.mutate(
      { episodeId: episode.id, cost: episode.coinCost },
      {
        onSuccess: ({ result }) => {
          if (!result.ok) {
            setError(
              format(dict.gate.insufficient, {
                count: Math.max(0, episode.coinCost - result.balance),
              }),
            );
          }
        },
        onError: () => setError(dict.charge.error),
      },
    );
  }

  return (
    <div className="relative min-h-dvh overflow-hidden bg-ink-950 text-white">
      <div className="absolute inset-0 scale-110 opacity-45 blur-[3px]">
        <Scene spec={series.coverScene} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/80 to-ink-950" />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-lg flex-col px-5 pb-14 pt-5">
        <div className="flex items-center gap-3">
          <Link
            href={`/${locale}/series/${series.slug}`}
            aria-label={dict.viewer.close}
            className="grid size-9 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          >
            <ChevronLeftIcon size={18} />
          </Link>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-white/55">
              {series.title[locale]}
            </p>
            <p className="truncate text-sm font-bold">
              {episode.number}
              {locale === "ko" ? "화" : locale === "ja" ? "話" : " ep"} ·{" "}
              {episode.title[locale]}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center py-10">
          <span className="grid size-16 place-items-center rounded-full border border-white/15 bg-white/10 text-gold backdrop-blur">
            <LockIcon size={28} />
          </span>
          <h1 className="mt-5 text-center font-display text-2xl font-black tracking-tight">
            {dict.gate.title}
          </h1>
          <p className="mt-2 max-w-xs text-center text-xs leading-relaxed text-white/55">
            {dict.gate.description}
          </p>

          <div className="mt-7 w-full rounded-3xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-semibold text-white/55">{dict.gate.cost}</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                <CoinIcon size={17} />
                {format(dict.common.coins, { count: episode.coinCost })}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="text-xs font-semibold text-white/55">{dict.gate.balance}</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold tabular-nums">
                <CoinIcon size={17} />
                {hydrated ? format(dict.common.coins, { count: balance }) : "—"}
              </span>
            </div>

            {error ? (
              <p role="alert" className="mt-3 rounded-xl bg-accent/15 px-3 py-2 text-[11px] font-semibold text-accent">
                {error}
              </p>
            ) : null}

            <button
              type="button"
              onClick={handleUnlock}
              disabled={pending}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent text-sm font-extrabold text-white shadow-[0_14px_30px_-14px_rgba(255,59,92,0.9)] transition hover:bg-accent-strong disabled:cursor-wait disabled:opacity-80"
            >
              {pending ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  {dict.common.loading}
                </>
              ) : shortfall > 0 ? (
                <>
                  <CoinIcon size={17} />
                  {format(dict.gate.insufficient, { count: shortfall })}
                </>
              ) : (
                <>
                  <LockIcon size={16} />
                  {dict.gate.unlock}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setChargeOpen(true)}
              className="mt-2 h-11 w-full rounded-xl border border-white/15 text-xs font-bold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              {dict.gate.charge}
            </button>
          </div>

          {shortfall > 0 && hydrated ? (
            <p className="mt-3 text-[11px] font-medium text-white/40">
              {format(dict.gate.insufficient, { count: shortfall })}
            </p>
          ) : (
            <p className="mt-3 text-[11px] font-medium text-white/40">{dict.charge.note}</p>
          )}
        </div>
      </div>

      <ChargeModal
        open={chargeOpen}
        onClose={() => setChargeOpen(false)}
        locale={locale}
        dict={dict}
      />
    </div>
  );
}
