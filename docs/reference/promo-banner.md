# 홍보 배너 1 영역 참고 자료 (2026-11-30 원본 사이트 기준)

> 측정한 화면 너비: 1338px (창 폭 · 스크롤바 15px 빼면 1323px) · 측정 방법: Chrome Computed + 원본 `main.css` 작성값
> 출처 표시: **🟢 화면 측정** · **🟡 원본 CSS 작성값** · **⬜ 측정 필요**
> 원본은 `html` 글자 크기가 10px라서 `1rem = 10px`예요. 아래 표에는 px로 바꿔 적었어요.
> 홍보 배너 **2**(`.promo_banner`, 이벤트 아래)는 모양이 달라서 그 영역을 시작할 때 따로 적어요.

## 생김새

```
┌─────────────────────── 화면 전체 폭, 높이 160 (배경색은 배너마다 다름) ───────────────────────┐
│        ┌──────────────────────────── 1280 상자 ────────────────────────────┐           │
│        │[왼쪽 그림]          제목 (28px, 굵게, 가운데)          [오른쪽 그림]│           │
│        │ 1280의 24.5%        설명 (18px, 가운데)               1280의 24.5%│           │
│        │                                              [2 / 6][❚❚]         │           │
│        └───────────────────────────────────────────────────────────────────┘           │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

- 배너 6장이 자동으로 넘어가요(Swiper). 우리는 정지 화면용으로 **3장**만 만들어요.
- 슬라이드 배경색·제목색·설명색은 원본에서 **데이터로**(슬라이드에 `style="background: …"`) 들어가요 → `data/promo-banner.json`
- 원본 그림·문구는 쓰지 않아요. HTML에는 자리 표시 사진과 연습용 문구를 넣었어요.

## 원본 구조 (원본 클래스 이름 그대로)

```
div.promo_banner_full                 ← 영역 전체
└ div.swiper
  ├ div.swiper-wrapper
  │ └ div.swiper-slide (×6)           ← style="background: #색" (데이터)
  │   └ a                             ← 1280 상자, flex 가운데
  │     ├ span.img        > img       ← 왼쪽 그림
  │     ├ span.img.right  > img       ← 오른쪽 그림
  │     └ div.cont
  │       ├ strong                    ← 제목
  │       └ p                         ← 설명 (br로 두 줄인 것도 있음)
  └ div.page_btn                      ← 오른쪽 아래
    ├ div.swiper-pagination           ← "2 / 6" (숫자는 Swiper가 넣음)
    │ ├ span.swiper-pagination-current
    │ └ span.swiper-pagination-total
    └ div.rolling > button.icon_pg_play > span.stop / span.play (svg)
```

## 측정값

### 영역 · 배너 상자

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 영역 `.promo_banner_full` | 위 바깥 여백 | 72px (`7.2rem`) | 🟢🟡 |
| 슬라이드 `.swiper-slide` | 높이 · 너비 | 160px · 화면 전체 폭 | 🟢 |
|  | 배경색 | 배너마다 다름 (데이터) | 🟢 |
| 링크 `a` | 너비 | 최대 1280px (`max-width: 128rem`), 가운데(`margin: 0 auto`) | 🟡🟢 |
|  | 높이 | 160px (`16rem`) | 🟡🟢 |
|  | position | relative (그림의 기준) | 🟡 |
|  | 배치 | flex, 가로·세로 가운데 | 🟡🟢 |
|  | 글자색 | #fff (배너마다 데이터로 바뀜) | 🟡 |

### 슬라이드별 색 (2026-11-30 원본 측정 · 지금 원본은 4장)

> 원본은 슬라이드에 `style="background: …"`, 제목·설명에 `style="color: …"`로 들어가요. `data/promo-banner.json`(11-18 기준)과 **배너가 달라졌어요.**

| 순서 | 제목 | 배경 | 제목 색 | 설명 색 | 출처 |
| --- | --- | --- | --- | --- | --- |
| 1 | 여행상품 최대 30% 할인 | `#F7F4EF` | `#FF3109` | `#000000` | 🟢 |
| 2 | 방한 외국인 관광객 2,000만 명 | `#1A1519` | `#FFFFFF` | `#FFFFFF` | 🟢 |
| 3 | 명소발굴 100x100 겨울편 | `#4AADFF` | `#FFFFFF` | `#FFFFFF` | 🟢 |
| 4 | 국내여행, 반값으로 | `#FFC53D` | `#000000` | `#000000` | 🟢 |

### 왼쪽 · 오른쪽 그림

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 그림 칸 `.img` | position | absolute, 왼쪽 0 · 위 0 | 🟡🟢 |
|  | 크기 | 최대 너비 **24.5%** (1280 × 24.5% = 313.6px), 높이 100% | 🟡🟢 (Computed 313.594px) |
|  | display | inline-block | 🟡 |
| 오른쪽 그림 `.img.right` | 위치 | 오른쪽 0 · 위 0 · 왼쪽 auto | 🟡🟢 |
| 그림 `img` | 크기 · 맞춤 | 100% × 100%, `object-fit: cover` | 🟡🟢 |

### 가운데 글

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 글 묶음 `.cont` | 안쪽 여백 | 좌우 **30%** (위아래 0) | 🟡 |
|  | 정렬 | 가운데 (`text-align: center`) | 🟡🟢 |
| 제목 `strong` | 글자 | 28px · 굵기 800 · 줄 간격 **`120%`** (33.6px) · 자간 **`-0.02em`** (-0.56px) | 🟡🟢 |
|  | display | block | 🟡 |
| 설명 `p` | 글자 | 18px · 굵기 700 · 줄 간격 **`120%`** (21.6px) · 자간 **`-0.02em`** (-0.36px) | 🟡🟢 |
|  | 위 바깥 여백 | 8px (`0.8rem`) | 🟡🟢 |

### 페이지 표시 · 일시정지

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 묶음 `.page_btn` | 위치 | absolute, 아래 0, 너비 1280px, 가운데(`left: 50%` + `translateX(-50%)`), z-index 5 | 🟡🟢 |
|  | 배치 | flex, 오른쪽 끝(`justify-content: flex-end`), gap 2px | 🟡🟢 |
| 숫자 `.swiper-pagination` | 높이 · 줄 간격 | 24px · 24px | 🟡🟢 |
|  | 안쪽 여백 | 좌우 8px | 🟡 |
|  | 배경 | `rgba(0, 0, 0, .5)` | 🟡 |
|  | 글자 | 12px · 굵기 700 · 색 #D6D6E2 (원본 `--global-gray-30`), gap 3px | 🟡🟢 |
|  | display · position | **flex** · static (2026-12-01 측정, 1920px: 너비 39.3px) | 🟢 |
| 지금 번호 `-current` | 색 | #fff | 🟢 |
| 일시정지 `.rolling` | 높이 · 배경 | 24px · `rgba(0, 0, 0, .5)` | 🟡 |
|  | 안쪽 여백 · 배치 | 좌우 8px · flex | 🟡 |
| 아이콘 칸 `.icon_pg_play span` | 크기 | 12 × 12 | 🟡 |
| 아이콘 svg | 채움 색 | #fff | 🟡 |
| 재생 아이콘 `.play` | 평소 | 숨김 (`display: none`) | 🟡 |

## 반복되는 값 → 토큰 후보

| 값 | 쓰인 곳 | 토큰 이름 (tokens.css) |
| --- | --- | --- |
| 1280px | 배너 상자, 버튼 묶음 | `--layout-max` (있음) |
| -0.02em | 제목, 설명 | `--ls-base` (있음) |
| 120% | 제목, 설명 줄 간격 | `--lh-tight` (1.2, 있음) |
| 72px | 영역 위 여백 | 빠른 메뉴 아래 여백(`padding-bottom: 72px`)과 같은 값 — 토큰 후보 |
| `rgba(0, 0, 0, .5)` | 페이지 표시·일시정지 배경 | 새 값 (히어로와 비교 필요) |

## 움직임 (JavaScript 단계에서 사용)

- 자동으로: 배너가 몇 초마다 다음 장으로 넘어가요(Swiper 자동 재생). 끝에서 처음으로 이어져요(loop).
- 클릭하면: 일시정지 버튼 → 자동 넘김 멈춤, 영역에 `active` 클래스가 붙어 멈춤 아이콘 대신 재생 아이콘이 보여요(우리는 `is-` 클래스로).
- 데이터: 배너 6장의 링크·배경색·제목·설명·글자색이 데이터(`data/promo-banner.json`)로 들어가요.
- Swiper 옵션으로 보이는 것: 자동 재생, loop, 숫자 페이지 표시(fraction). 배너가 1장뿐이면 `.swiper.lock`이 되어 페이지 표시를 숨겨요.

## 이 영역에서 배우는 CSS

| 개념 | 어디에 쓰나 | 📖 MDN |
| --- | --- | --- |
| % 값의 기준 (max-width 24.5%, padding 30%) | 그림 칸, 글 묶음 | [max-width](https://developer.mozilla.org/ko/docs/Web/CSS/max-width) · [padding](https://developer.mozilla.org/ko/docs/Web/CSS/padding) |
| position 복습 (absolute 왼쪽·오른쪽 끝) | 그림 칸 | [position](https://developer.mozilla.org/ko/docs/Web/CSS/position) |
| flex 가운데 정렬 | 링크 상자 | [justify-content](https://developer.mozilla.org/ko/docs/Web/CSS/justify-content) |
| `object-fit: cover` | 그림 | [object-fit](https://developer.mozilla.org/ko/docs/Web/CSS/object-fit) |
