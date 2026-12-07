# 축제·공연·행사 영역 참고 자료 (2026-12-04 원본 사이트 기준)

> 측정한 화면 너비: 1920px (스크롤바 빼면 1905px) · 측정 방법: Chrome Computed + 원본 `main.css`·`common.css` 작성값
> 출처 표시: **🟢 화면 측정** · **🟡 원본 CSS 작성값** · **⬜ 측정 필요**
> 원본은 `html` 글자 크기가 10px라서 `1rem = 10px`예요. 아래 표에는 px로 바꿔 적었어요.
> 위치(x, y)는 영역 `.ongoing_event` 왼쪽 위(테두리 바깥) 기준이에요.

## 생김새

```
────────────── 1280 상자 · 위에 회색 선 1px ──────────────
   ↓ 72 (위 안쪽 여백)
진행중인 전국의 축제ㆍ공연ㆍ행사                        더보기 ›
   ↓ 32
┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌──      ← 카드 302 너비, 사이 24
│사진│ │사진│ │사진│ │사진│ │         사진 302 × 426, 모서리 6
│    │ │    │ │    │ │    │ │
└────┘ └────┘ └────┘ └────┘ └──
제목…   제목…   제목…   제목…            ← 한 줄 말줄임
날짜    날짜    날짜    날짜
   ↓ 29
[1 / 12] ━─────                          (‹)(›)
```

- 색다른 주제와 달리 **1280 상자 안**에 있어요. 카드 줄도 1280에서 잘려요(`overflow: hidden`).
- 페이지 표시(숫자·막대)는 **색다른 주제와 같은 모양**이에요.
- 버튼은 따로 묶는 상자 없이 Swiper 안에 있고, 위치 기준은 **영역 전체**(`.ongoing_event`)예요. Swiper 상자가 `position: static`이라서요.

## 원본 구조 (원본 클래스 이름 그대로)

```
div.ongoing_event                     ← 영역 (1280, 위 테두리, relative)
├ h3 "진행중인 " + strong "전국의 축제ㆍ공연ㆍ행사"
├ a.more_view "더보기" > span.icon_pg_chevron_md.rt > svg   ← 오른쪽 위 (absolute)
└ div.swiper.loop_tab                 ← position: static
  ├ div.swiper-wrapper
  │ └ div.swiper-slide (×12)
  │   └ a
  │     ├ span.img > img              ← 사진
  │     ├ strong                      ← 제목 (한 줄)
  │     └ span.date                   ← 날짜
  ├ div.swiper-button-prev > button.btn_pg_icon_full_xs > span.icon_pg_chevron_xs.lt > svg
  ├ div.swiper-button-next > button.btn_pg_icon_full_xs > span.icon_pg_chevron_xs.rt > svg
  └ div.custom_pagination_progressbar
    ├ div.pagination-fraction > strong "1" + " / " + span "12"
    └ div.pagination-progressbar > span.swiper-pagination-progressbar-fill (Swiper가 만듦)
```

## 측정값

### 영역 · 제목 · 더보기

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 영역 `.ongoing_event` | 크기 · 위치 | 최대 너비 1280px(`128rem`), 가운데, relative | 🟡🟢 |
|  | 여백 | 위 바깥 72px(`7.2rem`) · 위 안쪽 72px(`7.2rem`) | 🟡🟢 |
|  | 위 테두리 | 1px `#E9E9F4` (원본 `var(--global-gray-10)`) | 🟡🟢 |
|  | 높이 | 687.8px (내용으로 정해짐: 1 + 72 + 65.8 + 549) | 🟢 |
| 제목 `h3` | 글자 | 26px · **400** · 줄 간격 33.8px(`130%`) · 자간 -0.52px(`-0.02em`) · `#29292C` · 왼쪽 정렬 | 🟢 |
|  | 아래 안쪽 여백 | 32px (`3.2rem`) | 🟡🟢 |
| 제목 `strong` | 굵기 | 800 | 🟡🟢 |
| 더보기 `.more_view` | 위치 | absolute, 오른쪽 0 · 위 77px(`7.7rem`) | 🟡🟢 |
|  | 배치 | flex, 세로 가운데, gap 4px(`.4rem`) | 🟡🟢 |
|  | 글자 | 18px · 700 · 줄 간격 24px · `#717171` | 🟡🟢 |
|  | 크기 | 70.7 × 24 (내용으로 정해짐) | 🟢 |
| 더보기 아이콘 | 크기 · 선 | 20 × 20, 선 `#71717C` 2.3px, `svg`에 -90deg 회전 (`rt`) | 🟢 |

### 슬라이드 · 카드

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| `.swiper` | 배치 | **`position: static`**, overflow hidden(Swiper) | 🟡🟢 |
|  | 높이 | 549px (내용으로 정해짐: 491 + 29 + 29) | 🟢 |
| 슬라이드 `.swiper-slide` | 너비 | 302px (`30.2rem`) · 높이 491 (내용으로 정해짐) | 🟡🟢 |
| 링크 `a` | 배치 | block, relative | 🟡 |
| 사진 칸 `.img` | 크기 · 모양 | block, 높이 426px(`42.6rem`), 모서리 6px(`.6rem`), overflow hidden | 🟡🟢 |
| 사진 `img` | 크기 · 맞춤 | 100% × 100%, `object-fit: cover` | 🟡 |
| 카드 제목 `strong` | 배치 · 여백 | block, 위 13px(`1.3rem`) · 아래 8px(`.8rem`) | 🟡🟢 |
|  | 글자 | 20px · 600 · 줄 간격 28px(`140%`) · 자간 -0.4px(`-0.02em`) · `#29292C` | 🟡🟢 |
|  | 넘침 | **한 줄 말줄임**: `white-space: nowrap` + `overflow: hidden` + `text-overflow: ellipsis` | 🟡🟢 |
| 날짜 `.date` | 글자 | block, 16px · 400 · 줄 간격 1(16px) · 자간 -0.32px(`-0.02em`) · `#58585F` (원본 `var(--global-gray-70)`) | 🟡🟢 |

### 버튼 · 페이지 표시

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 이전 `.swiper-button-prev` | 위치 | absolute, 오른쪽 44px · **아래 0** (기준: 영역 전체) | 🟢 |
| 다음 `.swiper-button-next` | 위치 | absolute, 오른쪽 0 · 아래 0 | 🟢 |
| 버튼 `button` | 모양 | 32 × 32, 원형, 배경 #fff, 테두리 1px `#949499` | 🟢 (색다른 주제와 같음) |
| 버튼 아이콘 | 크기 · 선 | 상자 `span` 16 안에 `svg` 14 × 14, 선 `#3D3D43` 2.5px, `svg`에 회전 | 🟢 (색다른 주제와 같음) |
| 묶음 `.custom_pagination_progressbar` | 배치 · 크기 | flex, 세로 가운데, 왼쪽 정렬, gap 12px, 높이 29px, 위 바깥 29px | 🟢 (색다른 주제와 같음) |
| 숫자 칸 · 진행 막대 | 모양 | 색다른 주제와 같음 (`theme.md` 참고) — 숫자 칸 54.3 × 29, 막대 120 × 6 | 🟢 |

## 반복되는 값 → 토큰 후보

| 값 | 쓰인 곳 | 토큰 이름 (tokens.css) |
| --- | --- | --- |
| 72px | 영역 위 여백 (홍보 배너 1, 여행 코스, 색다른 주제와 같음) | 토큰 후보 (다섯 곳 반복) |
| 1280px | 영역 최대 너비 | `--layout-max` (있음) |
| 26px · 130% · -0.02em · 800 | 섹션 제목 | `--fs-section`, `--lh-title`, `--ls-base`, `--fw-extrabold` (있음) |
| 24px | 카드 사이 (Swiper 옵션) | `--space-6` (있음) |
| 이전·다음 버튼 · 숫자 · 진행 막대 | 색다른 주제와 같음 | 같은 규칙 다시 쓰기 (선택자를 묶을 수 있어요) |
| `#3D3D43` | 버튼 아이콘 (여러 영역) | 토큰 후보 |

## 움직임 (JavaScript 단계에서 사용)

- 원본 Swiper 옵션 (2026-12-04 측정, `swiper.params`): `slidesPerView: "auto"`, `spaceBetween: 24`, `loop: true`, `centeredSlides: false`, `speed: 300`, 자동 재생 없음
- 진행 막대: `pagination: { el: ".ongoing_event .pagination-progressbar", type: "progressbar" }`
- 숫자: 색다른 주제처럼 원본 함수가 `init`·`slideChange` 때 `<strong>지금</strong> / <span>전체</span>`를 넣어요 (지금 = `realIndex + 1`).
- 카드에 마우스를 올리면 사진이 `scale(1.08)`로 커져요 (`transition: all .8s`).
- 원본 카드 12장 → Swiper 14 loop에 충분해요.
- 카드 내용(제목·날짜·사진)은 원본에서 **날마다 바뀌어요.** 2026-12-04 기준으로 넣었어요.

## 이 영역에서 배우는 CSS

| 개념 | 어디에 쓰나 | 📖 MDN |
| --- | --- | --- |
| 한 줄 말줄임 (`white-space` + `text-overflow`) | 카드 제목 | [text-overflow](https://developer.mozilla.org/ko/docs/Web/CSS/text-overflow) |
| `position: static`인 상자 밖으로 absolute 기준 옮기기 | 버튼이 영역 전체 기준 | [position](https://developer.mozilla.org/ko/docs/Web/CSS/position) |
| 위 테두리로 영역 나누기 | 영역 위 회색 선 | [border-top](https://developer.mozilla.org/ko/docs/Web/CSS/border-top) |
| 같은 모양 규칙 묶기 (선택자 목록) | 색다른 주제와 같은 버튼·페이지 표시 | [선택자 목록](https://developer.mozilla.org/ko/docs/Web/CSS/Selector_list) |
