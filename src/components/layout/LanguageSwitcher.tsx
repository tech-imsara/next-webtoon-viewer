"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/lib/i18n/config";
import { switchLocalePath } from "@/lib/i18n/locale";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label
      className="relative inline-flex items-center gap-1.5 rounded-full border border-paper-line bg-white/70 py-1 pl-3 pr-1 text-xs font-semibold text-ink-700 shadow-sm transition hover:border-ink-300"
      data-pending={pending || undefined}
    >
      <span className="text-ink-400" aria-hidden>
        ◎
      </span>
      <span className="sr-only">Language</span>
      <select
        value={locale}
        onChange={(event) => {
          const next = event.target.value as Locale;
          document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
          const target = switchLocalePath(pathname, next);
          startTransition(() => {
            router.push(target);
            router.refresh();
          });
        }}
        className="cursor-pointer appearance-none bg-transparent py-1 pr-5 text-xs font-semibold outline-none"
      >
        {locales.map((item) => (
          <option key={item} value={item}>
            {localeNames[item]}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-2 text-[9px] text-ink-400" aria-hidden>
        ▼
      </span>
    </label>
  );
}
