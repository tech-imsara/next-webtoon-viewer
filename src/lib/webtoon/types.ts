import type { Locale } from "@/lib/i18n/config";

export type Localized = Record<Locale, string>;

export type Genre = "romance" | "fantasy" | "action" | "drama" | "youth";

export type SeriesStatus = "ongoing" | "completed";

export type CharacterKey = "seo" | "dohyun" | "jun" | "hae" | "min";

export type Expression =
  | "calm"
  | "sad"
  | "surprised"
  | "smile"
  | "determined"
  | "blush";

export type FigureCount = "none" | "heroine" | "hero" | "both";

/**
 * Scenes are pure, parameterized SVG illustrations. Keeping the vocabulary
 * small (`kind` + a couple of options) means every episode ships crisp vector
 * art with no external image URLs.
 */
export type SceneSpec =
  | { kind: "night-sky"; figures?: FigureCount }
  | { kind: "rooftop-dusk"; figures?: FigureCount }
  | { kind: "office-night"; figure?: "heroine" | "hero" | "none" }
  | { kind: "closeup"; character: CharacterKey; expression: Expression }
  | { kind: "action-slash"; figure?: "heroine" | "hero" }
  | { kind: "dungeon-gate"; figure?: "heroine" | "hero" }
  | { kind: "rain-window"; figure?: "heroine" | "hero" | "none" }
  | { kind: "dawn-road"; figures?: FigureCount }
  | { kind: "reading-room"; figure?: "heroine" | "hero" | "none" }
  | { kind: "beach-dusk"; figures?: FigureCount }
  | { kind: "city-night"; figures?: FigureCount }
  | { kind: "portal-glow"; figure?: "heroine" | "hero" | "none" };

export type PanelAspect = "tall" | "wide" | "square" | "strip";

export type BubbleVariant = "speech" | "shout" | "thought" | "whisper";

export type TailSide = "left" | "right" | "none";

export interface SpeechBubble {
  id: string;
  text: string;
  /** Horizontal anchor in percent of the panel width. */
  x: number;
  /** Vertical position in percent of the panel height. */
  y: number;
  placement?: "left" | "center" | "right";
  variant?: BubbleVariant;
  tail?: TailSide;
}

export interface Narration {
  id: string;
  text: string;
  corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export interface PanelSpec {
  id: string;
  aspect: PanelAspect;
  scene: SceneSpec;
  bubbles?: SpeechBubble[];
  narration?: Narration[];
}

export interface Episode {
  id: string;
  seriesId: string;
  number: number;
  title: Localized;
  isFree: boolean;
  coinCost: number;
  publishedAt: string;
  isNew?: boolean;
  panels: PanelSpec[];
}

export interface SeriesTheme {
  from: string;
  to: string;
  ink: string;
  accent: string;
}

export interface Series {
  id: string;
  slug: string;
  title: Localized;
  author: string;
  genre: Genre;
  status: SeriesStatus;
  synopsis: Localized;
  updateDay: Localized;
  rating: number;
  views: number;
  tags: string[];
  theme: SeriesTheme;
  coverScene: SceneSpec;
}

/** Series plus the episode rows the catalog needs, without panel payloads. */
export interface EpisodeSummary {
  id: string;
  seriesId: string;
  number: number;
  title: Localized;
  isFree: boolean;
  coinCost: number;
  publishedAt: string;
  isNew?: boolean;
  panelCount: number;
}

export interface SeriesSummary extends Series {
  episodeCount: number;
  latestEpisode: number;
  freeEpisodeCount: number;
}
