import { describe, expect, it } from "vitest";

import {
  isEpisodeReadable,
  parseUnlockedHeader,
} from "@/lib/webtoon/entitlement";
import {
  episodes,
  getEpisodeByNumber,
  getEpisodeNeighbors,
  getSeriesSummaries,
  getSeriesEpisodes,
} from "@/lib/webtoon/catalog";

describe("episode entitlement", () => {
  it("always lets free episodes through", () => {
    expect(isEpisodeReadable({ id: "ep-1", isFree: true }, [])).toBe(true);
  });

  it("gates locked episodes until the id is entitled", () => {
    expect(isEpisodeReadable({ id: "ep-3", isFree: false }, [])).toBe(false);
    expect(
      isEpisodeReadable({ id: "ep-3", isFree: false }, ["ep-2", "ep-3"]),
    ).toBe(true);
  });

  it("parses the unlocked header safely", () => {
    expect(parseUnlockedHeader(null)).toEqual([]);
    expect(parseUnlockedHeader("")).toEqual([]);
    expect(parseUnlockedHeader(" a , b ,, c ")).toEqual(["a", "b", "c"]);
  });
});

describe("catalog data", () => {
  it("gives every series at least one free episode and one locked episode", () => {
    for (const series of getSeriesSummaries()) {
      const list = getSeriesEpisodes(series.id);
      expect(list.length).toBeGreaterThanOrEqual(3);
      expect(list.some((episode) => episode.isFree)).toBe(true);
      expect(list.some((episode) => !episode.isFree && episode.coinCost > 0)).toBe(true);
    }
  });

  it("keeps episode numbers dense and unique per series", () => {
    for (const series of getSeriesSummaries()) {
      const numbers = getSeriesEpisodes(series.id).map((episode) => episode.number);
      expect(numbers).toEqual(numbers.map((_, index) => index + 1));
    }
    const ids = episodes.map((episode) => episode.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("finds neighbours for navigation", () => {
    const { prev, next } = getEpisodeNeighbors("dawn-contract", 2);
    expect(prev?.number).toBe(1);
    expect(next?.number).toBe(3);

    expect(getEpisodeNeighbors("dawn-contract", 1).prev).toBeNull();
    const last = getSeriesEpisodes("dawn-contract").length;
    expect(getEpisodeNeighbors("dawn-contract", last).next).toBeNull();
  });

  it("draws every panel with a scene and unique bubble ids", () => {
    for (const episode of episodes) {
      expect(episode.panels.length).toBeGreaterThan(0);
      const ids: string[] = [];
      for (const panel of episode.panels) {
        expect(panel.scene.kind).toBeTruthy();
        for (const bubble of panel.bubbles ?? []) {
          ids.push(bubble.id);
          expect(bubble.text.length).toBeGreaterThan(0);
        }
      }
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("looks episodes up by number", () => {
    expect(getEpisodeByNumber("summer-afterimage", 3)?.id).toBe(
      "summer-afterimage-3",
    );
    expect(getEpisodeByNumber("summer-afterimage", 99)).toBeUndefined();
  });
});
