"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { PaymentMethod } from "@/lib/payments/packages";

export type { PaymentMethod };

export interface Receipt {
  id: string;
  packageId: string;
  coins: number;
  bonus: number;
  amount: number;
  method: PaymentMethod;
  paidAt: string;
}

export type UnlockResult =
  | { ok: true; balance: number }
  | { ok: false; reason: "already-unlocked" | "insufficient-coins"; balance: number };

export interface WalletState {
  coins: number;
  unlockedEpisodeIds: string[];
  receipts: Receipt[];
  /** Top up after a payment receipt comes back from the API. */
  addCoins: (amount: number) => void;
  recordReceipt: (receipt: Receipt) => void;
  /** Atomically spend coins and grant the entitlement. No-ops when it would double charge. */
  unlockEpisode: (episodeId: string, cost: number) => UnlockResult;
  isUnlocked: (episodeId: string) => boolean;
  resetWallet: () => void;
}

/** Demo accounts start with a few coins so a reviewer can try one unlock immediately. */
export const STARTING_COINS = 6;

const initialWallet = {
  coins: STARTING_COINS,
  unlockedEpisodeIds: [] as string[],
  receipts: [] as Receipt[],
};

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      ...initialWallet,
      addCoins: (amount) => {
        if (!Number.isFinite(amount) || amount <= 0) return;
        set((state) => ({ coins: state.coins + Math.floor(amount) }));
      },
      recordReceipt: (receipt) =>
        set((state) => ({ receipts: [receipt, ...state.receipts].slice(0, 20) })),
      unlockEpisode: (episodeId, cost) => {
        const state = get();
        if (state.unlockedEpisodeIds.includes(episodeId)) {
          return {
            ok: false,
            reason: "already-unlocked",
            balance: state.coins,
          };
        }
        if (!Number.isInteger(cost) || cost < 0) {
          return { ok: false, reason: "insufficient-coins", balance: state.coins };
        }
        if (state.coins < cost) {
          return {
            ok: false,
            reason: "insufficient-coins",
            balance: state.coins,
          };
        }
        const balance = state.coins - cost;
        set({
          coins: balance,
          unlockedEpisodeIds: [...state.unlockedEpisodeIds, episodeId],
        });
        return { ok: true, balance };
      },
      isUnlocked: (episodeId) =>
        get().unlockedEpisodeIds.includes(episodeId),
      resetWallet: () => set({ ...initialWallet }),
    }),
    {
      name: "toonpane-wallet-v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        coins: state.coins,
        unlockedEpisodeIds: state.unlockedEpisodeIds,
        receipts: state.receipts,
      }),
    },
  ),
);
