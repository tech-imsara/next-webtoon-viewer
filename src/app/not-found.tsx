import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center bg-paper px-6">
      <div className="max-w-md text-center">
        <p className="font-display text-6xl font-black tracking-tighter text-accent">404</p>
        <h1 className="mt-2 font-display text-xl font-black">페이지를 찾을 수 없어요</h1>
        <p className="mt-2 text-sm text-ink-500">
          주소를 확인하거나 작품 목록으로 돌아가세요.
        </p>
        <Link
          href="/ko"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-ink-900 px-5 text-xs font-extrabold text-white"
        >
          작품 목록으로
        </Link>
      </div>
    </div>
  );
}
