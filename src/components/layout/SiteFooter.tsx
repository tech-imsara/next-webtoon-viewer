import type { Dictionary } from "@/lib/i18n/dictionaries";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="mt-20 border-t border-paper-line bg-white/50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-10 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-display text-sm font-black text-ink-700">
            TOON<span className="text-accent">PANE</span>
          </p>
          <p>{dict.footer.demo}</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <p>{dict.footer.builtWith}</p>
          <p>{dict.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
