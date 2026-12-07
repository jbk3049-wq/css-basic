# 이벤트 영역 참고 자료 (2026-12-07 원본 사이트 기준)

> 측정한 화면 너비: 1920px (스크롤바 빼면 1905px) · 측정 방법: Chrome Computed + 원본 `main.css` 작성값
> 출처 표시: **🟢 화면 측정** · **🟡 원본 CSS 작성값** · **⬜ 측정 필요**
> 원본은 `html` 글자 크기가 10px라서 `1rem = 10px`예요. 아래 표에는 px로 바꿔 적었어요.
> 위치(x, y)는 영역 `.main_event` 왼쪽 위(테두리 바깥) 기준이에요.

## 생김새

```
──────────────── 1304 상자 (1280 + 좌우 12) · 위에 회색 선 1px ────────────────
   ↓ 72 (위 안쪽 여백)
  이벤트                                                              더보기 ›
   ↓ 32 (Swiper 위 안쪽 여백)
  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐     ← 흰 카드 302 × 407, 모서리 6, 옅은 그림자
  │ 사진 │ │ 사진 │ │ 사진 │ │ 사진 │        사진 302 × 302 (위 모서리만 둥글게)
  │진행중│ │      │ │      │ │      │        ← 사진 왼쪽 아래 이름표 (파랑 / 당첨자 발표는 회색)
  │ 제목…│ │ 제목…│ │ 제목…│ │ 제목…│        ← 좌우 안쪽 20, 한 줄 말줄임
  │ 날짜 │ │ 날짜 │ │ 날짜 │ │ 날짜 │
  └──────┘ └──────┘ └──────┘ └──────┘
   ↓ 29
  [1 / 10] ━─────                                                    (‹)(›)
```

- 축제 영역과 비슷하지만 **카드가 흰 상자**(배경 #fff + 그림자)예요. 글자는 카드 안쪽(좌우 20)에 있어요.
- 그림자가 잘리지 않게 영역을 **1304**(1280 + 좌우 12)로 넓히고, 안쪽에서 12씩 비워요.

## 원본 구조 (원본 클래스 이름 그대로)

```
div.main_event                        ← 영역 (최대 1304, 위 테두리, relative)
├ h3 "이벤트"                         ← strong 없음, 전체 800
├ div.swiper.loop_tab                 ← position: static, 위 32 · 좌우 12 안쪽 여백
│ ├ div.swiper-wrapper
│ │ └ div.swiper-slide (×10)
│ │   └ a                             ← 흰 카드
│ │     ├ span.img > img + em         ← 사진 + 이름표 (em.winner = 당첨자 발표)
│ │     ├ strong                      ← 제목 (한 줄)
│ │     └ span.date                   ← 날짜
│ ├ div.swiper-button-prev > button.btn_pg_icon_full_xs > span.icon_pg_chevron_xs.lt > svg
│ ├ div.swiper-button-next > button.btn_pg_icon_full_xs > span.icon_pg_chevron_xs.rt > svg
│ └ div.custom_pagination_progressbar
│   ├ div.pagination-fraction > strong "1" + " / " + span "10"
│   └ div.pagination-progressbar > span.swiper-pagination-progressbar-fill (Swiper가 만듦)
└ a.more_view "더보기" > span.icon_pg_chevron_md.rt > svg   ← 이 영역은 Swiper **다음**에 있어요
```

내 HTML 클래스: `main-event` · `sw-main-event` · 카드는 **공통 부품** `a.card.card-boxed` > `span.card-img` > `img` + `em.card-badge`(당첨자 발표는 `.is-winner`) · `strong.card-title` · `span.card-date` · `more-view` · 버튼·숫자·막대는 축제 영역과 같은 부품 (2026-12-07 리팩토링, `css/components.css`)

## 측정값

### 영역 · 제목 · 더보기

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 영역 `.main_event` | 크기 · 위치 | **최대 너비 1304px**(`130.4rem`), 가운데, relative | 🟡🟢 |
|  | 여백 · 테두리 | 위 바깥 72px · 위 테두리 1px `#E9E9F4` · 위 안쪽 72px (축제와 같음) | 🟡🟢 |
|  | 높이 | 603.8px (내용으로 정해짐: 1 + 72 + 33.8 + 497) | 🟢 |
| 제목 `h3` | 여백 | 좌우 바깥 12px (`0 1.2rem`), **아래 여백 없음** → x 12 | 🟡🟢 |
|  | 글자 | 26px · **800** · 줄 간격 `130%` · 자간 `-0.02em` · `#29292C` (`strong` 없음) | 🟢 |
| 더보기 `.more_view` | 위치 | absolute, **오른쪽 12px** · 위 77px → x 1221.3 | 🟡🟢 |
|  | 모양 | 축제 더보기와 같음 (18px · 700 · 24px · `#717171`, 아이콘 20 × 20 선 `#71717C` 2.3px) | 🟢 |

### 슬라이드 · 카드

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| `.swiper` | 배치 · 여백 | **`position: static`**, 안쪽 여백 위 32px · 좌우 12px (`3.2rem 1.2rem 0`) | 🟡🟢 |
|  | 높이 | 497px (내용으로 정해짐: 32 + 407 + 29 + 29) | 🟢 |
| 슬라이드 | 너비 · 위치 | 302px (Swiper `slidesPerView: 4`가 계산: (1280 − 24 × 3) ÷ 4) · x 12 · 338 · 664 · 990 | 🟢 |
| 카드 `a` | 크기 · 모양 | block, 높이 407px(`40.7rem`), 배경 #fff, 모서리 6px, relative | 🟡🟢 |
|  | 그림자 | `filter: drop-shadow(0 0 5px rgba(26, 26, 26, .08))` | 🟡🟢 |
|  | 마우스 올림 | 그림자 진하게 `rgba(26, 26, 26, .2)` | 🟡 |
| 사진 칸 `.img` | 크기 | block, 높이 302px(`30.2rem`), relative, overflow hidden | 🟡🟢 |
| 사진 `img` | 맞춤 · 모서리 | 100% × 100%, `object-fit: cover`, 모서리 **위만** 6px (`6px 6px 0 0`) | 🟡🟢 |
| 이름표 `em` | 위치 | absolute, 왼쪽 0 · 아래 0 (사진 칸 기준) → y 416.8 | 🟡🟢 |
|  | 모양 | `inline-flex`, 높이 24px, 좌우 안쪽 6px, 모서리 오른쪽 위만 3px (`0 3px 0 0`) | 🟡🟢 |
|  | 글자 · 배경 | 14px · 700 · 줄 간격 24px · #fff, 배경 `#007CFF` (원본 `var(--pastel-blue-400)`) | 🟡🟢 |
|  | 당첨자 발표 `em.winner` | 배경 `#58585F` | 🟡🟢 |
| 카드 제목 `strong` | 여백 | 좌우 안쪽 20px, 위 13px · 아래 8px 바깥 → y 453.8 | 🟡🟢 |
|  | 글자 · 넘침 | 축제 카드 제목과 같음 (20px · 600 · `140%` · `-0.02em` · `#29292C`, 한 줄 말줄임) | 🟡🟢 |
| 날짜 `.date` | 여백 · 글자 | 좌우 안쪽 20px, 나머지는 축제 날짜와 같음 (16px · 줄 간격 1 · `#58585F`) → y 489.8 | 🟡🟢 |

### 버튼 · 페이지 표시

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 이전 `.swiper-button-prev` | 위치 | absolute, **오른쪽 56px** · 아래 0 → x 1216, y 571.8 | 🟡🟢 |
| 다음 `.swiper-button-next` | 위치 | absolute, **오른쪽 12px** · 아래 0 → x 1260 | 🟡🟢 |
| 버튼 · 아이콘 | 모양 | 축제와 같음 (32 × 32, svg 14 × 14) | 🟢 |
| 숫자·막대 묶음 | 위치 | x 12 (Swiper 왼쪽 안쪽 여백), y 574.8, 높이 29, 위 바깥 29 | 🟢 |
| 숫자 칸 · 막대 | 모양 | 축제와 같음 (숫자 칸 54.3 × 29, 막대 120 × 6 at x 78.3) | 🟢 |

> 축제보다 버튼·더보기가 오른쪽에서 **12px씩 안쪽**이에요. 영역이 1304로 넓어진 만큼 되돌린 거예요.

## 반복되는 값 → 토큰 후보

| 값 | 쓰인 곳 | 토큰 이름 (tokens.css) |
| --- | --- | --- |
| 72px | 영역 위 여백 (여섯 번째) | 토큰 후보 |
| `#E9E9F4` | 영역 위 테두리 (축제 · 이벤트) | 토큰 후보 |
| `#717171`, `#71717C` | 더보기 글자 · 아이콘 (축제 · 이벤트) | 토큰 후보 |
| `#58585F` | 날짜 · 당첨자 발표 이름표 | `--color-gray-70` (있음) |
| 6px | 사진·카드 모서리 (축제 · 이벤트) | 토큰 후보 |
| 버튼 · 숫자 · 막대 | 색다른 주제 · 축제 · 이벤트 | 선택자 묶기 후보 |

## 움직임 (JavaScript 단계에서 사용)

- 원본 Swiper 옵션 (2026-12-07 측정, `swiper.params`): **`slidesPerView: 4`** (축제는 `"auto"`), `spaceBetween: 24`, `loop: true`, `centeredSlides: false`, `speed: 300`, 자동 재생 없음
  - `slidesPerView: 4`라서 슬라이드 너비(302)를 **Swiper가 계산해서** 넣어요. CSS로 너비를 주지 않아요.
- 진행 막대: `pagination type: "progressbar"`. 숫자는 축제처럼 원본 함수가 `init`·`slideChange` 때 넣어요.
- 카드에 마우스를 올리면 그림자가 진해져요 (`.08` → `.2`). 사진 확대는 없어요.
- 카드 내용은 원본에서 자주 바뀌어요. 2026-12-07 기준 10장으로 넣었어요(진행중 7 · 당첨자 발표 3).

## 이 영역에서 배우는 CSS

| 개념 | 어디에 쓰나 | 📖 MDN |
| --- | --- | --- |
| 그림자 공간 만들기 (넓힌 상자 + 안쪽 여백) | 영역 1304 + Swiper 좌우 12 | [padding](https://developer.mozilla.org/ko/docs/Web/CSS/padding) |
| 모서리 하나만 둥글게 | 이름표 `0 3px 0 0`, 사진 `6px 6px 0 0` | [border-radius](https://developer.mozilla.org/ko/docs/Web/CSS/border-radius) |
| absolute로 사진 위에 이름표 | 사진 칸 기준 왼쪽 아래 | [position](https://developer.mozilla.org/ko/docs/Web/CSS/position) |
| 같은 요소에 클래스 하나 더 (변형) | `.card-boxed` 흰 상자, `.card-badge.is-winner` 회색 이름표 | [클래스 선택자](https://developer.mozilla.org/ko/docs/Web/CSS/Class_selectors) |
| `:hover` 그림자 | 카드 마우스 올림 | [:hover](https://developer.mozilla.org/ko/docs/Web/CSS/:hover) |
