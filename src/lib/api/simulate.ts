import { NextResponse } from "next/server";

export const FAILURE_HEADER = "x-simulate-failure";

/** Reviewers can force a failing request with the dev toggle or `?fail=1`. */
export function shouldSimulateFailure(request: Request): boolean {
  if (request.headers.get(FAILURE_HEADER) === "1") {
    return true;
  }
  return new URL(request.url).searchParams.get("fail") === "1";
}

/** Mimics a real network round-trip so loading skeletons are visible. */
export async function simulateLatency(min = 180, max = 520): Promise<void> {
  const duration = min + Math.random() * (max - min);
  await new Promise((resolve) => setTimeout(resolve, duration));
}

export function failureResponse() {
  return NextResponse.json(
    {
      error: {
        code: "SIMULATED_FAILURE",
        message: "Simulated network failure",
      },
    },
    {
      status: 503,
      headers: { "cache-control": "no-store" },
    },
  );
}

export function jsonNoStore<T>(body: T, init?: { status?: number }) {
  return NextResponse.json(body, {
    status: init?.status ?? 200,
    headers: { "cache-control": "no-store" },
  });
}

export function errorResponse(
  code: string,
  status: number,
  extra: Record<string, unknown> = {},
) {
  return NextResponse.json(
    { error: { code, ...extra } },
    { status, headers: { "cache-control": "no-store" } },
  );
}
