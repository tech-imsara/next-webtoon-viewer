"use client";

import { useEffect } from "react";

import { CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { useReaderStore, type ReaderTheme, type ReaderWidth, type ViewerMode } from "@/stores/reader";

function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-xl bg-paper p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={cn(
            "rounded-lg px-2 py-2 text-[11px] font-bold transition",
            value === option.value
              ? "bg-ink-900 text-white shadow-sm"
              : "text-ink-500 hover:text-ink-900",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function ReaderSettings({
  open,
  onClose,
  dict,
}: {
  open: boolean;
  onClose: () => void;
  dict: Dictionary;
}) {
  const mode = useReaderStore((state) => state.mode);
  const theme = useReaderStore((state) => state.theme);
  const width = useReaderStore((state) => state.width);
  const simulateFailure = useReaderStore((state) => state.simulateFailure);
  const setMode = useReaderStore((state) => state.setMode);
  const setTheme = useReaderStore((state) => state.setTheme);
  const setWidth = useReaderStore((state) => state.setWidth);
  const setSimulateFailure = useReaderStore((state) => state.setSimulateFailure);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center">
      <button
        type="button"
        aria-label={dict.common.close}
        onClick={onClose}
        className="absolute inset-0 bg-ink-950/55 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={dict.viewer.settings}
        className="animate-pop relative w-full max-w-md rounded-t-[26px] bg-white p-5 pb-7 text-ink-900 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-black">{dict.viewer.settings}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.common.close}
            className="grid size-8 place-items-center rounded-full text-ink-400 hover:bg-paper"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-ink-400">
              {dict.viewer.mode}
            </p>
            <Segmented<ViewerMode>
              value={mode}
              onChange={setMode}
              options={[
                { value: "vertical", label: dict.viewer.modeVertical },
                { value: "page", label: dict.viewer.modePage },
              ]}
            />
          </div>

          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-ink-400">
              {dict.viewer.theme}
            </p>
            <Segmented<ReaderTheme>
              value={theme}
              onChange={setTheme}
              options={[
                { value: "dark", label: dict.viewer.themeDark },
                { value: "light", label: dict.viewer.themeLight },
              ]}
            />
          </div>

          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-ink-400">
              {dict.viewer.width}
            </p>
            <Segmented<ReaderWidth>
              value={width}
              onChange={setWidth}
              options={[
                { value: "narrow", label: dict.viewer.widthNarrow },
                { value: "standard", label: dict.viewer.widthStandard },
                { value: "wide", label: dict.viewer.widthWide },
              ]}
            />
          </div>

          <div className="rounded-2xl border border-paper-line bg-paper/60 p-3">
            <label className="flex cursor-pointer items-start gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold">{dict.viewer.devOptions}</span>
                <span className="mt-0.5 block text-[11px] leading-relaxed text-ink-400">
                  {dict.viewer.simulateFailureHint}
                </span>
              </span>
              <span
                className={cn(
                  "relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition",
                  simulateFailure ? "bg-accent" : "bg-ink-300",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 size-5 rounded-full bg-white shadow transition",
                    simulateFailure ? "left-[22px]" : "left-0.5",
                  )}
                />
              </span>
              <input
                type="checkbox"
                className="sr-only"
                checked={simulateFailure}
                onChange={(event) => setSimulateFailure(event.target.checked)}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
