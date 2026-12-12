import { beforeEach, describe, expect, it } from "vitest";

import { STARTING_COINS, useWalletStore, type Receipt } from "@/stores/wallet";

function receipt(overrides: Partial<Receipt> = {}): Receipt {
  return {
    id: "TP-20261212-ABC123",
    packageId: "coin-30",
    coins: 30,
    bonus: 2,
    amount: 3600,
    method: "card",
    paidAt: "2026-12-12T12:00:00.000Z",
    ...overrides,
  };
}

beforeEach(() => {
  localStorage.clear();
  useWalletStore.getState().resetWallet();
});

describe("wallet store", () => {
  it("starts with the demo welcome coins", () => {
    expect(useWalletStore.getState().coins).toBe(STARTING_COINS);
    expect(useWalletStore.getState().unlockedEpisodeIds).toEqual([]);
  });

  it("unlocks an episode and deducts exactly its cost", () => {
    const result = useWalletStore
      .getState()
      .unlockEpisode("dawn-contract-3", 3);

    expect(result).toEqual({ ok: true, balance: STARTING_COINS - 3 });
    expect(useWalletStore.getState().coins).toBe(STARTING_COINS - 3);
    expect(useWalletStore.getState().isUnlocked("dawn-contract-3")).toBe(true);
  });

  it("never charges twice for the same episode", () => {
    const store = useWalletStore.getState();
    store.unlockEpisode("dawn-contract-3", 3);
    const balanceAfterFirst = useWalletStore.getState().coins;

    const second = useWalletStore
      .getState()
      .unlockEpisode("dawn-contract-3", 3);

    expect(second).toEqual({
      ok: false,
      reason: "already-unlocked",
      balance: balanceAfterFirst,
    });
    expect(useWalletStore.getState().coins).toBe(balanceAfterFirst);
    expect(useWalletStore.getState().unlockedEpisodeIds).toEqual([
      "dawn-contract-3",
    ]);
  });

  it("refuses an unlock when the balance is short", () => {
    useWalletStore.getState().addCoins(-100);
    const store = useWalletStore.getState();
    // Drain the wallet with referrals to make the test independent of STARTING_COINS.
    store.unlockEpisode("ep-a", STARTING_COINS);
    const balance = useWalletStore.getState().coins;

    const result = useWalletStore.getState().unlockEpisode("ep-b", 3);

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.reason).toBe("insufficient-coins");
      expect(result.balance).toBe(balance);
    }
    expect(useWalletStore.getState().isUnlocked("ep-b")).toBe(false);
  });

  it("ignores non-positive top-ups and handles receipts", () => {
    useWalletStore.getState().addCoins(0);
    useWalletStore.getState().addCoins(Number.NaN);
    expect(useWalletStore.getState().coins).toBe(STARTING_COINS);

    useWalletStore.getState().addCoins(32);
    expect(useWalletStore.getState().coins).toBe(STARTING_COINS + 32);

    useWalletStore.getState().recordReceipt(receipt());
    expect(useWalletStore.getState().receipts).toHaveLength(1);
    expect(useWalletStore.getState().receipts[0]?.id).toBe("TP-20261212-ABC123");
  });

  it("persists the wallet to localStorage", () => {
    useWalletStore.getState().addCoins(10);
    const raw = localStorage.getItem("toonpane-wallet-v1");
    expect(raw).toContain(String(STARTING_COINS + 10));
  });
});
