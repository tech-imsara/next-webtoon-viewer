import Link from "next/link";

import { RefreshIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function ErrorPanel({
  dict,
  onRetry,
  backHref,
  compact = false,
}: {
  dict: Dictionary;
  onRetry?: () => void;
  backHref: string;
  compact?: boolean;
}) {
  return (
    <div
      role="alert"
      className={
        compact
          ? "rounded-2xl border border-accent/25 bg-accent-soft/50 p-5 text-center"
          : "mx-auto flex min-h-[60dvh] max-w-md flex-col items-center justify-center px-6 text-center"
      }
    >
      <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-accent-strong">
        <RefreshIcon size={22} />
      </span>
      <h2 className="mt-4 font-display text-lg font-black text-ink-900">
        {dict.error.networkTitle}
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-ink-500">
        {dict.error.networkDescription}
      </p>
      <div className="mt-5 flex items-center gap-2">
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-xs font-extrabold text-white"
          >
            <RefreshIcon size={15} />
            {dict.error.retry}
          </button>
        ) : null}
        <Link
          href={backHref}
          className="rounded-full border border-paper-line bg-white px-5 py-2.5 text-xs font-bold text-ink-600"
        >
          {dict.error.backHome}
        </Link>
      </div>
    </div>
  );
}
