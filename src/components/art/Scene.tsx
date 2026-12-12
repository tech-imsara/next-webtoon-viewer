import { CloseUpScene } from "@/components/art/CloseUp";
import {
  BeachDuskScene,
  CityNightScene,
  DawnRoadScene,
  NightSkyScene,
  RooftopDuskScene,
} from "@/components/art/scenes/landscape";
import {
  OfficeNightScene,
  RainWindowScene,
  ReadingRoomScene,
} from "@/components/art/scenes/interior";
import {
  ActionSlashScene,
  DungeonGateScene,
  PortalGlowScene,
} from "@/components/art/scenes/fantasy";
import type { SceneSpec } from "@/lib/webtoon/types";

/**
 * Every panel in the demo is drawn locally with SVG — no external image URLs,
 * no licensing worries, and crisp at any width.
 */
export function Scene({ spec }: { spec: SceneSpec }) {
  switch (spec.kind) {
    case "night-sky":
      return <NightSkyScene figures={spec.figures} />;
    case "rooftop-dusk":
      return <RooftopDuskScene figures={spec.figures} />;
    case "city-night":
      return <CityNightScene figures={spec.figures} />;
    case "dawn-road":
      return <DawnRoadScene figures={spec.figures} />;
    case "beach-dusk":
      return <BeachDuskScene figures={spec.figures} />;
    case "office-night":
      return <OfficeNightScene figure={spec.figure} />;
    case "reading-room":
      return <ReadingRoomScene figure={spec.figure} />;
    case "rain-window":
      return <RainWindowScene figure={spec.figure} />;
    case "dungeon-gate":
      return <DungeonGateScene figure={spec.figure} />;
    case "portal-glow":
      return <PortalGlowScene figure={spec.figure} />;
    case "action-slash":
      return <ActionSlashScene figure={spec.figure} />;
    case "closeup":
      return <CloseUpScene character={spec.character} expression={spec.expression} />;
    default:
      return null;
  }
}
