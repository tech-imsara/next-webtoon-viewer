"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiFetch } from "@/lib/api/client";
import type { ChargeResponse } from "@/lib/api/types";
import type { PaymentMethod } from "@/lib/payments/packages";
import { useReaderStore } from "@/stores/reader";
import { useWalletStore } from "@/stores/wallet";

export interface ChargeVariables {
  packageId: string;
  method: PaymentMethod;
}

/**
 * Simulated PG round-trip. The API owns the price table and returns a receipt;
 * the wallet is credited only after that receipt arrives.
 */
export function useChargeCoins() {
  const queryClient = useQueryClient();
  const simulateFailure = useReaderStore((state) => state.simulateFailure);
  const addCoins = useWalletStore((state) => state.addCoins);
  const recordReceipt = useWalletStore((state) => state.recordReceipt);

  return useMutation<ChargeResponse, Error, ChargeVariables>({
    mutationFn: ({ packageId, method }) =>
      apiFetch<ChargeResponse>("/api/wallet/charge", {
        method: "POST",
        body: { packageId, method },
        simulateFailure,
      }),
    onSuccess: ({ receipt }) => {
      addCoins(receipt.totalCoins);
      recordReceipt({
        id: receipt.id,
        packageId: receipt.packageId,
        coins: receipt.coins,
        bonus: receipt.bonus,
        amount: receipt.amount,
        method: receipt.method,
        paidAt: receipt.paidAt,
      });
      queryClient.invalidateQueries({ queryKey: ["wallet"] });
    },
  });
}
