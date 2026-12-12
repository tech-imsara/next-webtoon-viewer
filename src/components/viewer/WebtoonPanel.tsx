import { Scene } from "@/components/art/Scene";
import { cn } from "@/lib/cn";
import type { PanelAspect, PanelSpec, SpeechBubble } from "@/lib/webtoon/types";

const ASPECT: Record<PanelAspect, string> = {
  tall: "3 / 4",
  wide: "16 / 9",
  square: "1 / 1",
  strip: "21 / 9",
};

function bubbleClass(bubble: SpeechBubble): string {
  switch (bubble.variant) {
    case "shout":
      return "speech speech-shout";
    case "thought":
      return "speech speech-thought";
    case "whisper":
      return "speech speech-whisper";
    default:
      return "speech";
  }
}

function Bubble({ bubble }: { bubble: SpeechBubble }) {
  const placement = bubble.placement ?? "left";
  const translate =
    placement === "center"
      ? "translateX(-50%)"
      : placement === "right"
        ? "translateX(-100%)"
        : undefined;

  return (
    <div
      className="absolute max-w-[80%]"
      style={{ left: `${bubble.x}%`, top: `${bubble.y}%`, transform: translate }}
    >
      <p
        className={bubbleClass(bubble)}
        data-tail={bubble.tail ?? (placement === "right" ? "right" : "left")}
      >
        {bubble.text}
      </p>
    </div>
  );
}

const CORNER: Record<string, string> = {
  "top-left": "left-3 top-3 sm:left-4 sm:top-4",
  "top-right": "right-3 top-3 sm:right-4 sm:top-4",
  "bottom-left": "bottom-3 left-3 sm:bottom-4 sm:left-4",
  "bottom-right": "bottom-3 right-3 sm:bottom-4 sm:right-4",
};

export function WebtoonPanel({
  panel,
  className,
  priority,
}: {
  panel: PanelSpec;
  className?: string;
  priority?: boolean;
}) {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden rounded-[14px] bg-ink-900 shadow-panel ring-1 ring-black/20",
        className,
      )}
      style={{ aspectRatio: ASPECT[panel.aspect] }}
      aria-label={`panel ${panel.id}`}
      data-priority={priority || undefined}
    >
      <Scene spec={panel.scene} />
      <div className="pointer-events-none absolute inset-0">
        {panel.narration?.map((line) => (
          <div
            key={line.id}
            className={cn("absolute max-w-[86%]", CORNER[line.corner ?? "top-left"])}
          >
            <p className="narration whitespace-pre-line">{line.text}</p>
          </div>
        ))}
        {panel.bubbles?.map((bubble) => (
          <Bubble key={bubble.id} bubble={bubble} />
        ))}
      </div>
    </section>
  );
}
