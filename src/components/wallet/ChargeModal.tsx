"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { CheckIcon, CloseIcon, CoinIcon } from "@/components/ui/icons";
import { useChargeCoins } from "@/hooks/useChargeCoins";
import { formatDateTime, formatNumber, formatWon } from "@/lib/format";
import { format, type Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/cn";
import type { ChargeReceipt } from "@/lib/api/types";
import {
  coinPackages,
  paymentMethods,
  totalCoins,
  type PaymentMethod,
} from "@/lib/payments/packages";
import { useWalletStore } from "@/stores/wallet";

const methodGlyph: Record<PaymentMethod, { label: string; className: string }> = {
  card: { label: "CARD", className: "bg-ink-800 text-white" },
  kakaopay: { label: "K", className: "bg-[#fee500] text-[#3c1e1e]" },
  naverpay: { label: "N", className: "bg-[#03c75a] text-white" },
};

interface ChargeModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  dict: Dictionary;
}

/**
 * Mounted only while open, so each purchase starts from a clean form.
 */
export function ChargeModal({ open, onClose, locale, dict }: ChargeModalProps) {
  if (!open || typeof document === "undefined") return null;
  return <ChargeDialog onClose={onClose} locale={locale} dict={dict} />;
}

function ChargeDialog({
  onClose,
  locale,
  dict,
}: Omit<ChargeModalProps, "open">) {
  const [packageId, setPackageId] = useState("coin-30");
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [agreed, setAgreed] = useState(false);
  const [receipt, setReceipt] = useState<ChargeReceipt | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const coins = useWalletStore((state) => state.coins);
  const mutation = useChargeCoins();

  const selected = coinPackages.find((pack) => pack.id === packageId) ?? coinPackages[1]!;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const methodLabel: Record<PaymentMethod, string> = {
    card: dict.charge.methodCard,
    kakaopay: dict.charge.methodKakao,
    naverpay: dict.charge.methodNaver,
  };

  function pay() {
    mutation.mutate(
      { packageId: selected.id, method },
      { onSuccess: (data) => setReceipt(data.receipt) },
    );
  }

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label={dict.common.close}
        onClick={onClose}
        className="absolute inset-0 bg-ink-950/65 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="charge-title"
        className="animate-pop relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:rounded-[28px]"
      >
        <header className="flex items-start gap-3 border-b border-paper-line px-5 py-4 sm:px-7">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              TOONPANE
            </p>
            <h2 id="charge-title" className="font-display text-xl font-black tracking-tight">
              {receipt ? dict.charge.receiptTitle : dict.charge.title}
            </h2>
            <p className="mt-0.5 text-xs text-ink-400">
              {receipt ? dict.charge.note : dict.charge.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-xs font-bold text-ink-700">
            <CoinIcon size={16} />
            <span className="tabular-nums">
              {format(dict.common.coins, { count: coins })}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={dict.common.close}
            className="grid size-9 place-items-center rounded-full text-ink-400 transition hover:bg-paper-dim hover:text-ink-900"
          >
            <CloseIcon />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          {receipt ? (
            <div className="animate-rise space-y-5">
              <div className="flex flex-col items-center gap-2 py-2 text-center">
                <span className="grid size-14 place-items-center rounded-full bg-mint/20 text-[#0f7a63]">
                  <CheckIcon size={28} />
                </span>
                <p className="text-sm font-semibold text-ink-500">
                  {receipt.bonus > 0
                    ? format(dict.charge.bonus, { count: receipt.bonus })
                    : dict.charge.note}
                </p>
              </div>

              <dl className="divide-y divide-paper-line rounded-2xl border border-paper-line bg-paper/60 text-sm">
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-ink-400">{dict.charge.receiptCoins}</dt>
                  <dd className="font-bold">
                    {format(dict.common.coins, { count: receipt.totalCoins })}
                    {receipt.bonus > 0 ? (
                      <span className="ml-1.5 rounded-full bg-mint/20 px-2 py-0.5 text-[11px] font-extrabold text-[#0f7a63]">
                        {format(dict.charge.bonus, { count: receipt.bonus })}
                      </span>
                    ) : null}
                  </dd>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-ink-400">{dict.charge.receiptPaid}</dt>
                  <dd className="font-bold tabular-nums">
                    {format(dict.common.won, {
                      amount: formatWon(receipt.amount, locale),
                    })}
                  </dd>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-ink-400">{dict.charge.receiptMethod}</dt>
                  <dd className="font-semibold">{methodLabel[receipt.method]}</dd>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-ink-400">{dict.charge.receiptId}</dt>
                  <dd className="font-mono text-xs text-ink-600">{receipt.id}</dd>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <dt className="text-ink-400">{dict.charge.receiptDate}</dt>
                  <dd className="text-xs font-medium text-ink-600">
                    {formatDateTime(receipt.paidAt, locale)}
                  </dd>
                </div>
              </dl>

              <p className="text-center text-xs font-semibold text-ink-500">
                {format(dict.charge.balanceAfter, { count: coins })}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-400">
                  {dict.charge.coinUnit}
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {coinPackages.map((pack) => {
                    const active = pack.id === selected.id;
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setPackageId(pack.id)}
                        aria-pressed={active}
                        className={cn(
                          "relative flex flex-col items-center gap-1 rounded-2xl border px-2 py-4 text-center transition",
                          active
                            ? "border-accent bg-accent-soft/60 shadow-[0_0_0_3px_rgba(255,59,92,0.12)]"
                            : "border-paper-line bg-white hover:border-ink-300",
                        )}
                      >
                        {pack.badge ? (
                          <span className="absolute -top-2 rounded-full bg-ink-900 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">
                            {pack.badge === "popular" ? "POPULAR" : "BEST"}
                          </span>
                        ) : null}
                        <CoinIcon size={22} />
                        <span className="text-lg font-black tabular-nums">
                          {pack.coins}
                          <span className="ml-0.5 text-[11px] font-bold text-ink-400">
                            {dict.charge.coinUnit}
                          </span>
                        </span>
                        {pack.bonus > 0 ? (
                          <span className="rounded-full bg-mint/20 px-1.5 py-0.5 text-[10px] font-extrabold text-[#0f7a63]">
                            {format(dict.charge.bonus, { count: pack.bonus })}
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold text-ink-300">—</span>
                        )}
                        <span className="mt-1 text-xs font-bold text-ink-700 tabular-nums">
                          {format(dict.common.won, {
                            amount: formatWon(pack.price, locale),
                          })}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-400">
                  {dict.charge.method}
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {paymentMethods.map((item) => {
                    const active = item === method;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setMethod(item)}
                        aria-pressed={active}
                        className={cn(
                          "flex items-center gap-2 rounded-xl border px-2.5 py-3 text-left text-xs font-bold transition",
                          active
                            ? "border-ink-900 bg-ink-900 text-white"
                            : "border-paper-line bg-white text-ink-600 hover:border-ink-300",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-6 shrink-0 place-items-center rounded-md text-[9px] font-black",
                            methodGlyph[item].className,
                          )}
                        >
                          {methodGlyph[item].label}
                        </span>
                        <span className="leading-tight">{methodLabel[item]}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-paper px-3 py-3">
                <span
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition",
                    agreed
                      ? "border-accent bg-accent text-white"
                      : "border-ink-300 bg-white text-transparent",
                  )}
                >
                  <CheckIcon size={14} />
                </span>
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                  className="sr-only"
                />
                <span className="text-[11px] leading-relaxed text-ink-500">
                  {dict.charge.agree}
                </span>
              </label>

              {mutation.isError ? (
                <p
                  role="alert"
                  className="rounded-xl border border-accent/30 bg-accent-soft px-3 py-2.5 text-xs font-semibold text-accent-strong"
                >
                  {dict.charge.error}
                </p>
              ) : null}

              <p className="text-center text-[11px] text-ink-300">{dict.charge.note}</p>
            </div>
          )}
        </div>

        <footer className="border-t border-paper-line bg-white px-5 py-4 sm:px-7">
          {receipt ? (
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl bg-ink-900 py-3.5 text-sm font-extrabold text-white transition hover:bg-ink-800"
            >
              {dict.charge.done}
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-ink-400">{dict.charge.total}</p>
                <p className="text-lg font-black tabular-nums">
                  {format(dict.common.won, { amount: formatWon(selected.price, locale) })}
                  <span className="ml-1.5 text-[11px] font-bold text-ink-400">
                    {format(dict.common.coins, { count: totalCoins(selected) })}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={pay}
                disabled={!agreed || mutation.isPending}
                className="ml-auto flex h-12 min-w-[58%] items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-extrabold text-white shadow-[0_10px_24px_-12px_rgba(255,59,92,0.9)] transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:bg-ink-300 disabled:shadow-none"
              >
                {mutation.isPending ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    {dict.charge.paying}
                  </>
                ) : mutation.isError ? (
                  dict.charge.retry
                ) : (
                  format(dict.charge.pay, {
                    amount: formatNumber(selected.price, locale),
                  })
                )}
              </button>
            </div>
          )}
        </footer>
      </div>
    </div>,
    document.body,
  );
}
