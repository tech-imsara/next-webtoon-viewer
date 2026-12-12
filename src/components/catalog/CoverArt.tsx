import { Scene } from "@/components/art/Scene";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n/config";
import type { SeriesSummary } from "@/lib/webtoon/types";

export function CoverArt({
  series,
  className,
  titleOverlay = false,
  rounded = "rounded-[22px]",
  locale = "ko",
}: {
  series: SeriesSummary;
  className?: string;
  titleOverlay?: boolean;
  rounded?: string;
  locale?: Locale;
}) {
  const { theme } = series;
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden ring-1 ring-black/10",
        rounded,
        className,
      )}
      style={{
        background: `linear-gradient(155deg, ${theme.from}, ${theme.to})`,
      }}
    >
      <div className="absolute inset-0 scale-[1.02] transition duration-500 group-hover:scale-[1.06]">
        <Scene spec={series.coverScene} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
      <div
        className="absolute inset-0 opacity-40 mix-blend-soft-light"
        style={{ background: `radial-gradient(120% 80% at 20% 0%, ${theme.accent}, transparent 60%)` }}
      />
      {titleOverlay ? (
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
            {series.author}
          </p>
          <p className="font-display text-xl font-black leading-tight text-white drop-shadow">
            {series.title[locale]}
          </p>
        </div>
      ) : null}
    </div>
  );
}
