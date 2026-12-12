import type { Metadata } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";

import "./globals.css";
import { defaultLocale, isLocale, LOCALE_COOKIE } from "@/lib/i18n/config";

export const metadata: Metadata = {
  title: "TOONPANE — 웹툰 뷰어",
  description:
    "세로 스크롤 뷰어, 코인 잠금 해제, 다국어 라우팅을 갖춘 웹툰 뷰어 데모입니다.",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(LOCALE_COOKIE)?.value;
  const lang = isLocale(cookieLocale) ? cookieLocale : defaultLocale;

  return (
    <html lang={lang}>
      <body className="min-h-dvh bg-paper text-ink-900 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          본문으로 건너뛰기
        </a>
        {children}
      </body>
    </html>
  );
}
