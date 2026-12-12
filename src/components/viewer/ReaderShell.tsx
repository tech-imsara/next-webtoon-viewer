"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { ChargeModal } from "@/components/wallet/ChargeModal";
import { ReaderSettings } from "@/components/viewer/ReaderSettings";
import { WebtoonPanel } from "@/components/viewer/WebtoonPanel";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  CoinIcon,
  LockIcon,
  SettingsIcon,
} from "@/components/ui/icons";
import { useHydrated } from "@/hooks/useHydrated";
import { cn } from "@/lib/cn";
import { format, type Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import type {
  Episode,
  EpisodeSummary,
  SeriesSummary,
} from "@/lib/webtoon/types";
import { useReaderStore } from "@/stores/reader";
import { useWalletStore } from "@/stores/wallet";

const WIDTHS = {
  narrow: "max-w-[520px]",
  standard: "max-w-[680px]",
  wide: "max-w-[860px]",
} as const;

interface ReaderShellProps {
  locale: Locale;
  dict: Dictionary;
  series: SeriesSummary;
  episode: Episode;
  neighbors: { prev: EpisodeSummary | null; next: EpisodeSummary | null };
}

export function ReaderShell({
  locale,
  dict,
  series,
  episode,
  neighbors,
}: ReaderShellProps) {
  const hydrated = useHydrated();
  const mode = useReaderStore((state) => state.mode);
  const theme = useReaderStore((state) => state.theme);
  const width = useReaderStore((state) => state.width);
  const setMode = useReaderStore((state) => state.setMode);
  const saveProgress = useReaderStore((state) => state.saveProgress);
  const markRead = useReaderStore((state) => state.markRead);
  const coins = useWalletStore((state) => state.coins);
  const unlockedIds = useWalletStore((state) => state.unlockedEpisodeIds);

  const panels = episode.panels;
  const total = panels.length;

  const [ratio, setRatio] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [hudVisible, setHudVisible] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [chargeOpen, setChargeOpen] = useState(false);
  const [restoreNotice, setRestoreNotice] = useState<number | null>(null);

  const restoredRef = useRef(false);
  const lastScrollRef = useRef(0);
  const ratioRef = useRef(0);

  const pagePercent = total > 0 ? Math.round(((pageIndex + 1) / total) * 100) : 0;
  const percent = mode === "page" ? pagePercent : Math.round(ratio * 100);

  useEffect(() => {
    markRead(series.id, episode.number);
  }, [markRead, series.id, episode.number]);

  // Restore the bookmark once the panels are on screen.
  useEffect(() => {
    if (!hydrated || restoredRef.current) return;
    restoredRef.current = true;
    const saved = useReaderStore.getState().progress[episode.id];
    if (!saved) return;

    const frame = window.requestAnimationFrame(() => {
      if (mode === "page") {
        if (saved.panelIndex > 0) {
          setPageIndex(Math.min(saved.panelIndex, Math.max(0, total - 1)));
        }
        return;
      }

      if (saved.ratio > 0.03 && saved.ratio < 0.96) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max > 200) {
          window.scrollTo({ top: max * saved.ratio });
          setRestoreNotice(Math.round(saved.ratio * 100));
        }
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hydrated, mode, episode.id, total]);

  // Vertical progress + HUD auto-hide.
  useEffect(() => {
    if (mode !== "vertical") return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ratioRef.current = next;
      setRatio(next);

      const delta = window.scrollY - lastScrollRef.current;
      if (Math.abs(delta) > 16) {
        setHudVisible(delta < 0 || window.scrollY < 80);
        lastScrollRef.current = window.scrollY;
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [mode]);

  // Persist scroll progress at most every 1.2s, and when leaving the page.
  useEffect(() => {
    const flush = () => {
      if (mode !== "vertical" || ratioRef.current <= 0) return;
      saveProgress(episode.id, ratioRef.current, 0);
    };
    const interval = window.setInterval(flush, 1200);
    window.addEventListener("pagehide", flush);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [episode.id, mode, saveProgress]);

  // Page mode bookmark + keyboard.
  useEffect(() => {
    if (mode !== "page" || !hydrated || total === 0) return;
    saveProgress(episode.id, (pageIndex + 1) / total, pageIndex);
  }, [mode, hydrated, pageIndex, total, episode.id, saveProgress]);

  useEffect(() => {
    if (mode !== "page") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        setPageIndex((index) => Math.min(total - 1, index + 1));
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        setPageIndex((index) => Math.max(0, index - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, total]);

  useEffect(() => {
    if (restoreNotice === null) return;
    const timer = window.setTimeout(() => setRestoreNotice(null), 6500);
    return () => window.clearTimeout(timer);
  }, [restoreNotice]);

  // Keep the reader at the top when switching episodes.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [episode.id]);

  const isUnlocked = useCallback(
    (summary: EpisodeSummary) =>
      summary.isFree || unlockedIds.includes(summary.id),
    [unlockedIds],
  );

  const themeClass =
    theme === "dark" ? "bg-[#08090d] text-white" : "bg-[#efece4] text-ink-900";
  const endCardClass =
    theme === "dark"
      ? "border-white/10 bg-white/[0.06] text-white"
      : "border-paper-line bg-white text-ink-900";

  return (
    <div className={cn("relative min-h-dvh pb-24", themeClass)}>
      <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-white/10">
        <div className="reader-progress h-full" style={{ width: `${percent}%` }} />
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-transform duration-300",
          hudVisible ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <div className="bg-gradient-to-b from-black/90 via-black/70 to-transparent px-3 pb-8 pt-2.5 text-white sm:px-5">
          <div className="mx-auto flex max-w-3xl items-center gap-2">
            <Link
              href={`/${locale}/series/${series.slug}`}
              aria-label={dict.viewer.close}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 backdrop-blur transition hover:bg-white/20"
            >
              <ChevronLeftIcon size={18} />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-semibold text-white/55">
                {series.title[locale]}
              </p>
              <p className="truncate text-[13px] font-bold">
                {episode.number}
                {locale === "ko" ? "화" : locale === "ja" ? "話" : " EP"} ·{" "}
                {episode.title[locale]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setChargeOpen(true)}
              className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 text-[11px] font-bold backdrop-blur transition hover:bg-white/20"
            >
              <CoinIcon size={14} />
              <span className="tabular-nums">{hydrated ? coins : "—"}</span>
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={dict.viewer.settings}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 backdrop-blur transition hover:bg-white/20"
            >
              <SettingsIcon size={17} />
            </button>
            <Link
              href={`/${locale}/series/${series.slug}`}
              aria-label={dict.common.close}
              className="hidden size-9 shrink-0 place-items-center rounded-full bg-white/10 backdrop-blur transition hover:bg-white/20 sm:grid"
            >
              <CloseIcon size={17} />
            </Link>
          </div>
        </div>
      </header>

      {mode === "vertical" ? (
        <div
          className={cn("mx-auto flex flex-col gap-2.5 px-2.5 pt-2 sm:gap-3 sm:px-4", WIDTHS[width])}
          onClick={() => setHudVisible((visible) => !visible)}
        >
          {panels.map((panel, index) => (
            <WebtoonPanel key={panel.id} panel={panel} priority={index < 2} />
          ))}

          <div className={cn("mt-6 rounded-3xl border p-6 text-center", endCardClass)}>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] opacity-50">
              Episode {episode.number}
            </p>
            <h2 className="mt-2 font-display text-xl font-black">
              {neighbors.next ? dict.viewer.endNext : dict.series.upToDate}
            </h2>
            {neighbors.next ? (
              <Link
                href={`/${locale}/series/${series.slug}/episode/${neighbors.next.number}`}
                className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-xs font-extrabold text-white transition hover:bg-accent-strong"
              >
                {neighbors.next.number}
                {locale === "ko" ? "화" : locale === "ja" ? "話" : " EP"} ·{" "}
                {neighbors.next.title[locale]}
                {!isUnlocked(neighbors.next) ? (
                  <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 text-[10px]">
                    <LockIcon size={10} />
                    {neighbors.next.coinCost}
                  </span>
                ) : null}
              </Link>
            ) : null}
            <div className="mt-3">
              <Link
                href={`/${locale}/series/${series.slug}`}
                className="text-[11px] font-semibold underline decoration-dotted underline-offset-4 opacity-60"
              >
                {dict.viewer.endHome}
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center px-2.5 py-20 sm:px-4">
          {panels[pageIndex] ? (
            <WebtoonPanel panel={panels[pageIndex]} priority className="w-full" />
          ) : null}
          <div className="pointer-events-none fixed inset-y-0 left-0 right-0 z-30 mx-auto flex max-w-4xl items-center justify-between px-2">
            <button
              type="button"
              onClick={() => setPageIndex((index) => Math.max(0, index - 1))}
              disabled={pageIndex === 0}
              aria-label={dict.viewer.prev}
              className="pointer-events-auto grid size-10 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/55 disabled:opacity-20"
            >
              <ChevronLeftIcon size={20} />
            </button>
            <button
              type="button"
              onClick={() => setPageIndex((index) => Math.min(total - 1, index + 1))}
              disabled={pageIndex >= total - 1}
              aria-label={dict.viewer.next}
              className="pointer-events-auto grid size-10 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/55 disabled:opacity-20"
            >
              <ChevronRightIcon size={20} />
            </button>
          </div>
        </div>
      )}

      <footer
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 transition-transform duration-300",
          hudVisible ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="bg-gradient-to-t from-black/90 via-black/70 to-transparent px-4 pb-4 pt-10 text-white">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-white/50">
              <span>
                {mode === "page"
                  ? format(dict.viewer.pageOf, {
                      current: pageIndex + 1,
                      total,
                    })
                  : dict.viewer.progress}
              </span>
              <span>{percent}%</span>
            </div>

            <div className="mt-2.5 flex items-center gap-2">
              <NavButton
                href={
                  neighbors.prev
                    ? `/${locale}/series/${series.slug}/episode/${neighbors.prev.number}`
                    : undefined
                }
                label={dict.viewer.prev}
                direction="prev"
                locked={neighbors.prev ? !isUnlocked(neighbors.prev) : false}
              />
              <button
                type="button"
                onClick={() => setMode(mode === "vertical" ? "page" : "vertical")}
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 text-[11px] font-bold backdrop-blur transition hover:bg-white/20"
              >
                {mode === "vertical" ? dict.viewer.modePage : dict.viewer.modeVertical}
                <span className="text-white/40">↔</span>
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="flex h-10 items-center gap-1.5 rounded-xl bg-white/10 px-3 text-[11px] font-bold backdrop-blur transition hover:bg-white/20"
              >
                <SettingsIcon size={14} />
                {dict.viewer.settings}
              </button>
              <NavButton
                href={
                  neighbors.next
                    ? `/${locale}/series/${series.slug}/episode/${neighbors.next.number}`
                    : undefined
                }
                label={dict.viewer.next}
                direction="next"
                locked={neighbors.next ? !isUnlocked(neighbors.next) : false}
              />
            </div>
          </div>
        </div>
      </footer>

      {restoreNotice !== null ? (
        <div className="animate-rise fixed bottom-28 left-1/2 z-40 w-[min(92%,26rem)] -translate-x-1/2 rounded-2xl border border-paper-line bg-white px-4 py-3 text-ink-900 shadow-2xl">
          <p className="text-xs font-bold">
            {format(dict.viewer.bookmarkRestored, { percent: restoreNotice })}
          </p>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0 });
                setRestoreNotice(null);
              }}
              className="rounded-full bg-ink-900 px-3 py-1.5 text-[10px] font-extrabold text-white"
            >
              {dict.viewer.restart}
            </button>
            <button
              type="button"
              onClick={() => setRestoreNotice(null)}
              className="rounded-full border border-paper-line px-3 py-1.5 text-[10px] font-bold text-ink-500"
            >
              {dict.common.close}
            </button>
          </div>
        </div>
      ) : null}

      <ReaderSettings
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        dict={dict}
      />
      <ChargeModal
        open={chargeOpen}
        onClose={() => setChargeOpen(false)}
        locale={locale}
        dict={dict}
      />
    </div>
  );
}

function NavButton({
  href,
  label,
  direction,
  locked,
}: {
  href?: string;
  label: string;
  direction: "prev" | "next";
  locked: boolean;
}) {
  const content = (
    <>
      {direction === "prev" ? <ChevronLeftIcon size={15} /> : null}
      <span className="max-w-[5.5rem] truncate">{label}</span>
      {locked ? <LockIcon size={11} className="text-gold" /> : null}
      {direction === "next" ? <ChevronRightIcon size={15} /> : null}
    </>
  );

  if (!href) {
    return (
      <span className="flex h-10 items-center gap-1 rounded-xl bg-white/5 px-3 text-[11px] font-bold text-white/25">
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className="flex h-10 items-center gap-1 rounded-xl bg-white/10 px-3 text-[11px] font-bold backdrop-blur transition hover:bg-white/20"
    >
      {content}
    </Link>
  );
}
