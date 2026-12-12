export type PaymentMethod = "card" | "kakaopay" | "naverpay";

export interface CoinPackage {
  id: string;
  coins: number;
  bonus: number;
  price: number;
  badge?: "popular" | "best";
}

/** Price table lives on the server: the client never sends an amount. */
export const coinPackages: CoinPackage[] = [
  { id: "coin-10", coins: 10, bonus: 0, price: 1200 },
  { id: "coin-30", coins: 30, bonus: 2, price: 3600, badge: "popular" },
  { id: "coin-100", coins: 100, bonus: 15, price: 12000, badge: "best" },
];

export const paymentMethods: PaymentMethod[] = ["card", "kakaopay", "naverpay"];

export function getCoinPackage(id: string): CoinPackage | undefined {
  return coinPackages.find((item) => item.id === id);
}

export function isPaymentMethod(value: string): value is PaymentMethod {
  return (paymentMethods as string[]).includes(value);
}

export function totalCoins(pack: CoinPackage): number {
  return pack.coins + pack.bonus;
}
