import {
  errorResponse,
  failureResponse,
  jsonNoStore,
  shouldSimulateFailure,
  simulateLatency,
} from "@/lib/api/simulate";
import {
  getCoinPackage,
  isPaymentMethod,
  totalCoins,
} from "@/lib/payments/packages";

interface ChargeBody {
  packageId?: unknown;
  method?: unknown;
}

function createReceiptId(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `TP-${date}-${random}`;
}

export async function POST(request: Request) {
  await simulateLatency(420, 900);
  if (shouldSimulateFailure(request)) {
    return failureResponse();
  }

  const body = (await request.json().catch(() => null)) as ChargeBody | null;
  const packageId = typeof body?.packageId === "string" ? body.packageId : "";
  const method = typeof body?.method === "string" ? body.method : "";

  const pack = getCoinPackage(packageId);
  if (!pack) {
    return errorResponse("PACKAGE_NOT_FOUND", 400);
  }
  if (!isPaymentMethod(method)) {
    return errorResponse("UNSUPPORTED_PAYMENT_METHOD", 400);
  }

  return jsonNoStore({
    receipt: {
      id: createReceiptId(),
      packageId: pack.id,
      coins: pack.coins,
      bonus: pack.bonus,
      totalCoins: totalCoins(pack),
      amount: pack.price,
      method,
      paidAt: new Date().toISOString(),
    },
  });
}
