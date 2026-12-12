"use client";

import Link from "next/link";
import { useState } from "react";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ChargeModal } from "@/components/wallet/ChargeModal";
import { CoinIcon } from "@/components/ui/icons";
import { useHydrated } from "@/hooks/useHydrated";
import { format } from "@/lib/i18n/dictionaries";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { useWalletStore } from "@/stores/wallet";

function LogoMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden className="shrink-0">
      <rect x="3" y="3" width="12" height="16" rx="3" fill="#ff3b5c" />
      <rect x="17" y="3" width="12" height="9" rx="2.6" fill="#171b24" />
      <rect x="17" y="14" width="12" height="15" rx="2.6" fill="#f3c454" />
      <rect x="3" y="21" width="12" height="8" rx="2.4" fill="#171b24" opacity="0.55" />
    </svg>
  );
}

export function SiteHeader({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [chargeOpen, setChargeOpen] = useState(false);
  const hydrated = useHydrated();
  const coins = useWalletStore((state) => state.coins);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-paper-line/80 bg-paper/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
          <Link href={`/${locale}`} className="flex items-center gap-2.5" aria-label="TOONPANE">
            <LogoMark />
            <span className="font-display text-lg font-black tracking-tight">
              TOON<span className="text-accent">PANE</span>
            </span>
          </Link>

          <nav className="ml-4 hidden items-center gap-1 text-sm font-semibold text-ink-500 sm:flex">
            <Link
              href={`/${locale}`}
              className="rounded-full px-3 py-2 transition hover:bg-paper-dim hover:text-ink-900"
            >
              {dict.nav.catalog}
            </Link>
            <Link
              href={`/${locale}/#latest`}
              className="rounded-full px-3 py-2 transition hover:bg-paper-dim hover:text-ink-900"
            >
              {dict.home.latest}
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher locale={locale} />
            <button
              type="button"
              onClick={() => setChargeOpen(true)}
              className="group flex items-center gap-2 rounded-full border border-gold/50 bg-gradient-to-b from-[#fff8e4] to-[#ffedbf] py-1.5 pl-2 pr-3 text-xs font-bold text-[#6b4c00] shadow-sm transition hover:border-gold hover:shadow"
            >
              <CoinIcon size={20} />
              <span className="tabular-nums">{hydrated ? format(dict.common.coins, { count: coins }) : "—"}</span>
              <span className="hidden text-[11px] font-extrabold text-[#a07607] sm:inline">
                {dict.nav.charge}
              </span>
            </button>
          </div>
        </div>
      </header>

      <ChargeModal
        open={chargeOpen}
        onClose={() => setChargeOpen(false)}
        locale={locale}
        dict={dict}
      />
    </>
  );
}
