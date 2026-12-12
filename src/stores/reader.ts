"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ViewerMode = "vertical" | "page";
export type ReaderTheme = "dark" | "light";
export type ReaderWidth = "narrow" | "standard" | "wide";

export interface EpisodeProgress {
  /** 0–1 scroll position inside the episode. */
  ratio: number;
  /** Zero-based panel index, used by page-by-page mode. */
  panelIndex: number;
  updatedAt: string;
}

export interface ReaderState {
  mode: ViewerMode;
  theme: ReaderTheme;
  width: ReaderWidth;
  /** Developer switch that makes every API call fail (error-boundary demo). */
  simulateFailure: boolean;
  progress: Record<string, EpisodeProgress>;
  /** seriesId -> last episode number the reader opened. */
  lastRead: Record<string, number>;
  setMode: (mode: ViewerMode) => void;
  setTheme: (theme: ReaderTheme) => void;
  setWidth: (width: ReaderWidth) => void;
  setSimulateFailure: (value: boolean) => void;
  saveProgress: (episodeId: string, ratio: number, panelIndex: number) => void;
  clearProgress: (episodeId: string) => void;
  markRead: (seriesId: string, episodeNumber: number) => void;
  resetReader: () => void;
}

const initialReader = {
  mode: "vertical" as ViewerMode,
  theme: "dark" as ReaderTheme,
  width: "standard" as ReaderWidth,
  simulateFailure: false,
  progress: {} as Record<string, EpisodeProgress>,
  lastRead: {} as Record<string, number>,
};

export const useReaderStore = create<ReaderState>()(
  persist(
    (set) => ({
      ...initialReader,
      setMode: (mode) => set({ mode }),
      setTheme: (theme) => set({ theme }),
      setWidth: (width) => set({ width }),
      setSimulateFailure: (simulateFailure) => set({ simulateFailure }),
      saveProgress: (episodeId, ratio, panelIndex) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [episodeId]: {
              ratio: Math.min(1, Math.max(0, ratio)),
              panelIndex: Math.max(0, Math.floor(panelIndex)),
              updatedAt: new Date().toISOString(),
            },
          },
        })),
      clearProgress: (episodeId) =>
        set((state) => {
          const next = { ...state.progress };
          delete next[episodeId];
          return { progress: next };
        }),
      markRead: (seriesId, episodeNumber) =>
        set((state) => ({
          lastRead: { ...state.lastRead, [seriesId]: episodeNumber },
        })),
      resetReader: () => set({ ...initialReader }),
    }),
    {
      name: "toonpane-reader-v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        mode: state.mode,
        theme: state.theme,
        width: state.width,
        simulateFailure: state.simulateFailure,
        progress: state.progress,
        lastRead: state.lastRead,
      }),
    },
  ),
);

export function getSavedProgress(
  episodeId: string,
): EpisodeProgress | undefined {
  return useReaderStore.getState().progress[episodeId];
}
