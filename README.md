# TOONPANE — 웹툰 뷰어 미니 프로젝트

![웹툰 패널 미리보기](docs/preview/panel-closeup.png)

키다리스튜디오(레진) 프론트엔드 JD를 겨냥해 만든 **Next.js App Router + TypeScript + Tailwind CSS** 웹툰 뷰어 데모입니다.
세로 스크롤 뷰어, 코인 잠금 해제와 충전(가상 PG), 다국어(ko/en/ja) 라우팅, TanStack Query + Zustand 상태 분리, 에러 바운더리·서스펜스, Vitest 단위 테스트까지 실제 B2C 콘텐츠 서비스의 흐름을 그대로 축소해 담았습니다.

- 작품 3편 · 12화 · 70여 컷의 데모 콘텐츠와 **모든 패널 아트를 외부 이미지 없이 로컬 SVG로 직접 제작**했습니다.
- 결제는 시뮬레이션이며 실제 결제·콘텐츠 제공은 없습니다.

| 뷰어(세로 스크롤) | 장면 아트 |
| --- | --- |
| ![뷰어](docs/preview/panel-night.png) | ![장면](docs/preview/scenes.png) |

## 기술 스택

| 영역 | 사용 |
| --- | --- |
| 프레임워크 | Next.js 16.5 (App Router, Turbopack) · React 19.3 · TypeScript 6.0 (strict) |
| 스타일 | Tailwind CSS 4.3 (`@theme` 디자인 토큰) |
| 서버 상태 | TanStack Query v5 (`useSuspenseQuery`, mutation, invalidation) |
| 클라이언트 상태 | Zustand 5 + `persist` (리더 설정·북마크 / 지갑·열람권·영수증) |
| 국제화 | 자체 타입 안전 사전(ko/en/ja) + Middleware 로케일 감지 |
| 테스트 | Vitest 5 + jsdom (30 tests) |
| 아트 | 100% 인라인 SVG (장면 12종 · 캐릭터 5종 · 표정 6종) |

## 실행

```bash
npm install
npm run dev        # http://localhost:3000 → Accept-Language/쿠키에 따라 /ko · /en · /ja 로 이동

npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm test           # Vitest 30 tests
npm run build      # 프로덕션 빌드
```

## 폴더 구조

```text
src/
├── middleware.ts                 # 로케일 감지 · / → /{locale} 리다이렉트 · 쿠키 갱신
├── app/
│   ├── layout.tsx                # <html lang> (쿠키 기반)
│   ├── page.tsx                  # 미들웨어 비활성 시 /ko 폴백
│   ├── not-found.tsx
│   ├── globals.css               # Tailwind v4 토큰 · 말풍선/스켈레톤 스타일
│   ├── [locale]/
│   │   ├── layout.tsx            # 로케일 검증 + QueryProvider
│   │   ├── (site)/               # 헤더·푸터가 있는 일반 화면
│   │   │   ├── page.tsx          # 작품 목록(카탈로그)
│   │   │   └── series/[slug]/page.tsx
│   │   └── series/[slug]/episode/[num]/page.tsx   # 몰입형 뷰어(사이트 크롬 없음)
│   └── api/
│       ├── series/route.ts                  # 목록(+장르 필터)
│       ├── series/[slug]/route.ts           # 상세 + 에피소드 목록
│       ├── episodes/[id]/route.ts           # 패널 (잠금 게이트 402)
│       ├── episodes/[id]/unlock/route.ts    # 잠금 해제(가격 검증)
│       └── wallet/charge/route.ts           # 코인 충전(가격표·영수증)
├── components/
│   ├── art/                      # Scene·CloseUp·primitives (모든 패널 아트)
│   │   └── scenes/               # landscape · interior · fantasy
│   ├── catalog/                  # CoverArt · SeriesCard · SeriesCatalog
│   ├── home/                     # Hero · ContinueReading
│   ├── layout/                   # SiteHeader · SiteFooter · LanguageSwitcher
│   ├── providers/QueryProvider.tsx
│   ├── series/                   # EpisodeList · SeriesActions
│   ├── ui/                       # icons · ErrorBoundary · ErrorPanel · Skeletons
│   ├── viewer/                   # EpisodeReader · ReaderShell · ReaderSettings · UnlockGate · WebtoonPanel
│   └── wallet/ChargeModal.tsx    # 코인 패키지 · 결제수단 · 영수증
├── hooks/                        # useSeriesList · useSeriesDetail · useEpisodeDetail · useUnlockEpisode · useChargeCoins
├── lib/
│   ├── api/                      # client(ApiError) · simulate(지연/오류) · types
│   ├── i18n/                     # config · locale(감지/경로) · dictionaries
│   ├── payments/packages.ts      # 서버 가격표 (10/30/100 코인)
│   ├── webtoon/                  # 타입 · 작품 3편 · 에피소드 대본(패널) · 카탈로그 · 엔타이틀먼트
│   ├── format.ts · cn.ts
└── stores/                       # reader.ts · wallet.ts (persist)
tests/                            # wallet · reader · i18n · catalog (30 tests)
docs/preview/                     # README용 미리보기 이미지
```

## JD 요구사항 → 구현 위치

| 요구사항 | 구현 |
| --- | --- |
| Next.js App Router + TypeScript + Tailwind | `src/app/**`, `tsconfig.json`(strict), `src/app/globals.css` |
| Middleware · 다국어 라우팅 | `src/middleware.ts`, `src/lib/i18n/locale.ts`, `src/lib/i18n/config.ts` |
| 타입 안전 사전(ko/en/ja) · 언어 전환 | `src/lib/i18n/dictionaries.ts`(`ko` 기준 `Dictionary` 타입 강제), `components/layout/LanguageSwitcher.tsx` |
| TanStack Query v5 | `components/providers/QueryProvider.tsx`, `src/hooks/use*.ts` |
| Zustand(+persist) | `src/stores/reader.ts`(설정·진행률·마지막 화), `src/stores/wallet.ts`(코인·열람권·영수증) |
| Route Handlers API | `src/app/api/**` (지연 180~900ms · 오류 토글 지원) |
| 작품 목록 · 장르 필터 · 연재/완결 배지 | `components/catalog/SeriesCatalog.tsx`, `SeriesCard.tsx` |
| 세로 스크롤 웹툰 뷰어 | `components/viewer/ReaderShell.tsx`, `WebtoonPanel.tsx` |
| 자동 숨김 HUD · 진행률 · 이전/다음 화 · 뷰어 설정 | `ReaderShell.tsx`, `ReaderSettings.tsx` |
| 잠금 화면 · 1클릭 해제 · 코인 부족 처리 | `components/viewer/UnlockGate.tsx`, `hooks/useUnlockEpisode.ts` |
| 코인 충전 모달(패키지·수단·영수증) | `components/wallet/ChargeModal.tsx`, `app/api/wallet/charge/route.ts` |
| ErrorBoundary + Suspense 스켈레톤 + 재시도 | `components/ui/ErrorBoundary.tsx`, `Skeletons.tsx`, 뷰어 개발자 옵션 |
| Vitest 단위 테스트 | `tests/*.test.ts` — 지갑/잠금 해제, 스토어 전이, 로케일 헬퍼, 카탈로그 무결성 |

## 동작 흐름

### 1. 로케일 라우팅

1. `/` 요청 → `src/middleware.ts`
2. 우선순위: `NEXT_LOCALE` 쿠키 → `Accept-Language`(q값 정렬) → `ko`
3. `/ja`처럼 접두사가 있으면 통과시키며 쿠키를 갱신, 없으면 `/{locale}`로 307
4. `/[locale]/layout.tsx`에서 `isLocale()`로 검증, 잘못된 값은 404
5. 루트 `layout.tsx`는 쿠키를 읽어 `<html lang>`을 맞춤

```bash
curl -I -H "Accept-Language: en-US,en;q=0.9" http://localhost:3000/
# HTTP/1.1 307 → location: /en, set-cookie: NEXT_LOCALE=en
```

> **Next.js 16 참고**: 16.5에서 미들웨어 파일 규약이 `proxy.ts`로 개칭 예고되었습니다(빌드 시 경고만 발생, 동작 동일). JD 표기에 맞춰 `src/middleware.ts`를 유지했습니다. 이전하려면 파일명만 `src/proxy.ts`로 바꾸면 됩니다.

### 2. 서버 상태 vs 클라이언트 상태

- **서버에서 와야 하는 것** → TanStack Query
  - `useSeriesList` (장르별 목록, SSR `initialData` + `placeholderData`)
  - `useSeriesDetail`, `useEpisodeDetail`(`useSuspenseQuery`)
  - `useUnlockEpisode`, `useChargeCoins` (mutation → 성공 시 스토어 반영·쿼리 무효화)
- **기기에 남아야 하는 것** → Zustand `persist`
  - 리더: 보기 방식 · 테마 · 폭 · 회차별 스크롤 북마크 · 작품별 마지막 화
  - 지갑: 코인 잔액 · 잠금 해제한 에피소드 · 영수증(최근 20건)

### 3. 잠금 해제 · 코인 충전

```text
[잠긴 3화] ── /api/episodes/dawn-contract-3 ──▶ 402 EPISODE_LOCKED (coinCost: 3)
     │                                        (패널은 응답에 포함되지 않음)
     ├─ 잔액 ≥ 3 ─▶ POST /unlock {cost:3} ─▶ 서버가 가격 재검증 ─▶ 지갑에서 3코인 차감 + 열람권 부여
     │                                                              └▶ GET /episodes/[id] (x-unlocked-episodes) 200
     └─ 잔액 < 3 ─▶ ChargeModal ─▶ POST /wallet/charge {packageId, method}
                                   └▶ 영수증 발급 → 코인 적립 → 모달에 영수증 표시
```

- 가격은 **서버의 가격표**(`src/lib/payments/packages.ts`)만 신뢰합니다. 클라이언트는 금액을 보내지 않고 `cost` 확인만 합니다.
- 패널은 `x-unlocked-episodes` 헤더에 열람권이 있을 때만 내려갑니다(데모 열람권은 기기 저장).
- 코인 패키지: 10 / 30(+2) / 100(+15) · 결제수단: 카드 · 카카오페이 · 네이버페이 · 동의 체크 후 결제.
- 계정은 데모 웰컴 코인 **6개**로 시작해 3화 하나를 바로 열어볼 수 있습니다.

### 4. 뷰어

- **세로 스크롤**: 패널 사이 10px 간격, 진행률 바, 스크롤 방향에 따라 HUD 자동 숨김/표시, 화면 탭으로 토글
- **한 장씩**: 키보드 ←/→·화면 좌우 탭으로 이동, `n / total` 표시
- **이어보기**: 회차별 스크롤 위치를 저장하고, 다시 들어오면 “N% 지점부터 이어집니다” 토스트와 함께 복원 (처음부터 버튼 제공)
- **뷰어 설정**: 다크/라이트, 폭(좁게/기본/넓게), 보기 방식, 네트워크 오류 시뮬레이션
- 하단에서 이전/다음 화 이동, 다음 화가 잠겨 있으면 자물쇠+코인 표시

### 5. 회복탄력성

- `ErrorBoundary`가 `useSuspenseQuery` 실패를 잡고 재시도 시 `resetQueries`로 재요청
- `Suspense` + 다크 스켈레톤으로 패널 로딩 표시
- 뷰어 설정의 **네트워크 오류 시뮬레이션**을 켜면 모든 API가 503(`x-simulate-failure: 1`)을 반환 → 에러 화면·재시도 동작을 직접 확인 가능
- `?fail=1` 쿼리로도 동일하게 재현할 수 있습니다.

## 테스트 (`npm test`)

```text
tests/wallet-store.test.ts   6  지갑 시작 코인, 차감, 중복 잠금 방지, 잔액 부족, 영수증, persist
tests/reader-store.test.ts   6  기본값, 보기 방식/테마/폭, 진행률 클램프, 북마크, persist, 리셋
tests/i18n.test.ts          10  쿠키 우선순위, Accept-Language/q값, 폴백, 경로 전환, 사전 키 동기화, 보간
tests/catalog.test.ts        8  무료/잠금 구성, 회차 번호 연속성, 이전/다음 화, 패널·말풍선 무결성, ID 유일성
                              ── 30 tests passed
```

## 검증 결과

| 항목 | 결과 |
| --- | --- |
| `npx tsc --noEmit` | 에러 0 |
| `npm run lint` | 에러 0 (Next.js core-web-vitals + TS 규칙) |
| `npm test` | 4 files / 30 tests 통과 |
| `npm run build` | 성공 (App Router 8 routes + API 5 routes) |
| 스모크 테스트 | `/`→`/ja` 리다이렉트, `/ko`·`/en`·`/ja` 200, 잠긴 회차 402, 헤더 열람권 200, 잘못된 금액 400, 영수증 발급, `?fail=1` 503 확인 |

## 설계 노트와 한계

- **데모 열람권은 기기(localStorage)에 저장**합니다. 실제 서비스라면 서버 원장 + 영수증 검증 + 계정 귀속이어야 하며, 이 프로젝트는 그 흐름을 클라이언트에서 축소 재현한 것입니다.
- 결제는 PG 연동 없이 API가 영수증만 발급합니다. 금액·보너스는 서버 상수가 기준입니다.
- 패널 아트는 SVG라 브라우저 어디서나 선명하고, 말풍선·나레이션은 HTML로 올려 타이포그래피와 줄바꿈을 제어했습니다.
- 콘텐츠·작가·작품명은 모두 이 데모를 위해 새로 쓴 가상의 것입니다.
- 접근성: 스킵 링크, `aria-pressed` 토글, 다이얼로그 `role`/ESC 닫기, `prefers-reduced-motion` 대응.

## 커밋 구성

기능 단위로 8개의 커밋을 나눠 올렸습니다.

1. `chore:` Next.js 16 · TypeScript · Tailwind 프로젝트 초기화
2. `feat:` 로케일 미들웨어 · 타입 안전 i18n 사전 · 로케일 셸
3. `feat:` 웹툰 목업 데이터 · Route Handlers · 엔타이틀먼트
4. `feat:` Zustand 리더·지갑 스토어(persist)
5. `feat:` TanStack Query 훅 · API 클라이언트
6. `feat:` 작품 목록/상세 · 사이트 셸 · 코인 충전 모달
7. `feat:` SVG 웹툰 뷰어 · 잠금 게이트 · 에러 바운더리
8. `test:` Vitest 30개 · `docs:` README
