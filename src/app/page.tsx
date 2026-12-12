import { redirect } from "next/navigation";

import { defaultLocale } from "@/lib/i18n/config";

/** Fallback for `/` when the middleware is not active (e.g. static export). */
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
