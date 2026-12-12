import { describe, expect, it } from "vitest";

import { defaultLocale, isLocale, locales } from "@/lib/i18n/config";
import { dictionaries, format, getDictionary } from "@/lib/i18n/dictionaries";
import { matchLocale, switchLocalePath, localeFromPath } from "@/lib/i18n/locale";

describe("matchLocale", () => {
  it("honours the cookie before the Accept-Language header", () => {
    expect(matchLocale("en-US,en;q=0.9", "ja")).toBe("ja");
    expect(matchLocale("en-US,en;q=0.9", "nope")).toBe("en");
  });

  it("picks a supported language from the header", () => {
    expect(matchLocale("ko-KR,ko;q=0.9,en;q=0.8")).toBe("ko");
    expect(matchLocale("ja-JP,ja;q=0.9")).toBe("ja");
    expect(matchLocale("en")).toBe("en");
  });

  it("respects quality weights", () => {
    expect(matchLocale("en;q=0.4,ja;q=0.9")).toBe("ja");
  });

  it("falls back to Korean when nothing matches", () => {
    expect(matchLocale("fr-FR,fr;q=0.9")).toBe(defaultLocale);
    expect(matchLocale(null)).toBe(defaultLocale);
    expect(matchLocale("")).toBe(defaultLocale);
  });
});

describe("switchLocalePath", () => {
  it("replaces an existing locale prefix", () => {
    expect(switchLocalePath("/ko/series/dawn-contract/episode/2", "ja")).toBe(
      "/ja/series/dawn-contract/episode/2",
    );
    expect(switchLocalePath("/ko", "en")).toBe("/en");
  });

  it("adds a prefix when the path has none", () => {
    expect(switchLocalePath("/series/dawn-contract", "en")).toBe(
      "/en/series/dawn-contract",
    );
    expect(switchLocalePath("/", "ja")).toBe("/ja");
  });

  it("reads the locale prefix back", () => {
    expect(localeFromPath("/ja/series/x")).toBe("ja");
    expect(localeFromPath("/series/x")).toBeNull();
  });
});

function keysOf(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keysOf(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("dictionaries", () => {
  it("ships a dictionary for every configured locale", () => {
    for (const locale of locales) {
      expect(isLocale(locale)).toBe(true);
      expect(getDictionary(locale)).toBeDefined();
    }
  });

  it("keeps en/ja keys in sync with the Korean source", () => {
    const koKeys = keysOf(dictionaries.ko).sort();
    expect(keysOf(dictionaries.en).sort()).toEqual(koKeys);
    expect(keysOf(dictionaries.ja).sort()).toEqual(koKeys);
  });

  it("interpolates named values and leaves unknown placeholders alone", () => {
    expect(format("{count} coins", { count: 3 })).toBe("3 coins");
    expect(format("{a}-{b}", { a: "x" })).toBe("x-{b}");
  });
});
