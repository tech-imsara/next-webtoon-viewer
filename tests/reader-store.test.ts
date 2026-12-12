import { beforeEach, describe, expect, it } from "vitest";

import { useReaderStore } from "@/stores/reader";

beforeEach(() => {
  localStorage.clear();
  useReaderStore.getState().resetReader();
});

describe("reader store", () => {
  it("has reader defaults", () => {
    const state = useReaderStore.getState();
    expect(state.mode).toBe("vertical");
    expect(state.theme).toBe("dark");
    expect(state.width).toBe("standard");
    expect(state.simulateFailure).toBe(false);
  });

  it("switches viewer mode, theme and width", () => {
    const store = useReaderStore.getState();
    store.setMode("page");
    store.setTheme("light");
    store.setWidth("wide");

    const state = useReaderStore.getState();
    expect(state.mode).toBe("page");
    expect(state.theme).toBe("light");
    expect(state.width).toBe("wide");
  });

  it("clamps saved progress into 0..1 and floors the panel index", () => {
    const store = useReaderStore.getState();
    store.saveProgress("ep-1", 1.7, 3.9);
    expect(useReaderStore.getState().progress["ep-1"]?.ratio).toBe(1);
    expect(useReaderStore.getState().progress["ep-1"]?.panelIndex).toBe(3);

    store.saveProgress("ep-1", -0.4, -2);
    expect(useReaderStore.getState().progress["ep-1"]?.ratio).toBe(0);
    expect(useReaderStore.getState().progress["ep-1"]?.panelIndex).toBe(0);
  });

  it("keeps a per-episode bookmark and the last read episode per series", () => {
    const store = useReaderStore.getState();
    store.saveProgress("dawn-contract-2", 0.42, 1);
    store.markRead("dawn-contract", 2);
    store.markRead("summer-afterimage", 1);

    expect(useReaderStore.getState().progress["dawn-contract-2"]?.ratio).toBe(0.42);
    expect(useReaderStore.getState().lastRead).toEqual({
      "dawn-contract": 2,
      "summer-afterimage": 1,
    });

    store.clearProgress("dawn-contract-2");
    expect(useReaderStore.getState().progress["dawn-contract-2"]).toBeUndefined();
  });

  it("persists settings through the reader storage key", () => {
    useReaderStore.getState().setTheme("light");
    const raw = localStorage.getItem("toonpane-reader-v1");
    expect(raw).toContain('"theme":"light"');
  });

  it("resets back to defaults", () => {
    const store = useReaderStore.getState();
    store.setMode("page");
    store.saveProgress("ep-1", 0.5, 2);
    store.resetReader();

    const state = useReaderStore.getState();
    expect(state.mode).toBe("vertical");
    expect(state.progress).toEqual({});
    expect(state.lastRead).toEqual({});
  });
});
