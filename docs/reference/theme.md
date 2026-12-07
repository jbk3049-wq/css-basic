# 색다른 주제 영역 참고 자료 (2026-12-03 원본 사이트 기준)

> 측정한 화면 너비: 1920px (스크롤바 빼면 1905px) · 측정 방법: Chrome Computed + 원본 `main.css`·`common.css` 작성값
> 출처 표시: **🟢 화면 측정** · **🟡 원본 CSS 작성값** · **⬜ 측정 필요**
> 원본은 `html` 글자 크기가 10px라서 `1rem = 10px`예요. 아래 표에는 px로 바꿔 적었어요.

## 생김새

```
──────────────────────────── 화면 전체 너비 ────────────────────────────
▒▒▒▒▒▒▒▒▒▒▒▒▒ 위쪽 435px: 하늘색 → 분홍 그라데이션 배경 ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
               색다른 주제로 떠나는 여행!   (가운데, 위 49)
      ↓ 133 (슬라이드 위 안쪽 여백)
   ╭──╮  ╭──╮  ╭──────╮  ╭──╮  ╭──╮      ← 위가 둥근 아치 카드 302 × 410
   │사│  │사│  │ 사진 │  │사│  │사│         사진 302 × 302
   ├──┤  ├──┤  ├──────┤  ├──┤  ├──┤         흰 글자 칸 108 (아래 모서리 8)
   │글│  │글│  │ 제목 │  │글│  │글│         카드 사이 24
   ╰──╯  ╰──╯  ╰──────╯  ╰──╯  ╰──╯
      ↓ 29
   [1 / 16] ━─────                  (‹)(›)   ← 1280 상자: 왼쪽 숫자·막대, 오른쪽 버튼
```

- 배경 그라데이션은 **화면 전체 너비**, 카드 줄도 화면 전체에 걸쳐 보여요(1280 밖까지).
- 버튼과 숫자 묶음은 **1280 상자** 안에 있어요.

## 원본 구조 (원본 클래스 이름 그대로)

```
div.trend_travel.list                 ← 영역 전체 (화면 전체 너비, 가운데 정렬)
├ div.bg  (style="background: linear-gradient(…)")   ← 위쪽 배경 (absolute)
│ └ h3                                ← 제목 (strong 없음, 전체 800)
└ div.swiper                          ← 슬라이드 (배경 위에 겹침)
  ├ div.swiper-wrapper
  │ └ div.swiper-slide (×16)
  │   └ a                             ← 아치 모양 카드
  │     ├ span.img > img              ← 사진
  │     └ div.tit > strong            ← 흰 글자 칸 + 제목 (br로 두 줄)
  └ div.page_btn                      ← 1280 상자
    ├ div.swiper-button-prev > button.btn_pg_icon_full_xs > span.icon_pg_chevron_xs.lt > svg
    ├ div.swiper-button-next > button.btn_pg_icon_full_xs > span.icon_pg_chevron_xs.rt > svg
    └ div.custom_pagination_progressbar
      ├ div.pagination-fraction > strong "1" + " / " + span "16"
      └ div.pagination-progressbar > span.swiper-pagination-progressbar-fill (Swiper가 만듦)
```

## 측정값

### 영역 · 배경 · 제목

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 영역 `.trend_travel` | 위 바깥 여백 | 72px (`7.2rem`) | 🟡🟢 |
|  | 배치 | relative, `text-align: center` | 🟡🟢 |
|  | 높이 | 605px (내용으로 정해짐: 133 + 410 + 29 + 29 + 4) | 🟢 |
| 배경 `.bg` | 위치 · 크기 | absolute, 위 0 · 왼쪽 0, 너비 100%, 높이 435px (`43.5rem`), z-index 0 | 🟡🟢 |
|  | 배경 | `linear-gradient(271.73deg, #AEE5FB -7.24%, #D0E0F5 49.3%, #FFDEF6 105.84%)` (원본은 `style` 속성) | 🟡🟢 |
| 제목 `h3` | 위 안쪽 여백 | 49px (`4.9rem`) | 🟡🟢 |
|  | 글자 | 26px · **800** · 줄 간격 33.8px(`130%`) · 자간 -0.52px(`-0.02em`) · `#29292C` · 가운데 | 🟢 |

### 슬라이드 · 카드

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| `.swiper` | 위 안쪽 여백 | 133px (`13.3rem`) — 배경 위로 카드가 겹쳐요 | 🟡🟢 |
|  | 기타 | relative, z-index 1, overflow hidden(Swiper) | 🟡🟢 |
| 슬라이드 `.swiper-slide` | 크기 | 302 × 410 (`30.2rem` × `41rem`) | 🟡🟢 |
| 링크 `a` | 배치 | block, 높이 100%, relative, overflow hidden | 🟡🟢 |
|  | 모서리 | 위 왼쪽·오른쪽 500px, 아래 0 (`50rem 50rem 0 0`) → 위가 아치 모양 | 🟡🟢 |
|  | 그림자 | `filter: drop-shadow(0 0 20px rgba(26, 26, 26, .08))` | 🟡 |
| 사진 칸 `.img` | 크기 | block, 높이 302px (`30.2rem`), overflow hidden | 🟡🟢 |
| 사진 `img` | 크기 · 맞춤 | 100% × 100%, `object-fit: cover` | 🟡🟢 |
| 글자 칸 `.tit` | 크기 · 모양 | 높이 108px (`10.8rem`), 배경 #fff, 아래 모서리 8px (`0 0 .8rem .8rem`), relative, overflow hidden | 🟡🟢 |
| 카드 제목 `strong` | 위치 | absolute, 왼쪽·오른쪽 24px, 위 50% + `translateY(-50%)` (세로 가운데) | 🟡🟢 |
|  | 글자 | 20px · 600 · 줄 간격 30px · 자간 `-0.02em`(-0.4px) · `#3D3D43` · 가운데 | 🟡🟢 |
|  | 넘침 | 2줄 말줄임 (`-webkit-line-clamp: 2`, 최대 높이 60px), `word-break: keep-all` | 🟡🟢 |

### 버튼 · 페이지 표시 (1280 상자)

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| `.page_btn` | 크기 · 위치 | relative, 너비 1280px(`128rem`) 가운데, 아래 안쪽 여백 4px | 🟡🟢 |
| 이전 `.swiper-button-prev` | 위치 | absolute, 오른쪽 44px · 아래 4px | 🟢 (아래 4px는 🟡) |
| 다음 `.swiper-button-next` | 위치 | absolute, 오른쪽 0 · 아래 4px | 🟢 |
| 버튼 `button` | 모양 | 32 × 32, 원형, 배경 #fff, 테두리 1px `#949499` | 🟢 (여행 코스 버튼과 같음) |
| 아이콘 | 크기 · 선 | 상자 `span` 16 × 16 안에 `svg` **14 × 14** (가운데), 선 `#3D3D43` 2.5px. 회전은 `svg`에 (`lt` 90deg · `rt` -90deg) | 🟢 (2026-12-04 다시 측정) |
| 숫자 칸 자간 | 글자 사이 | `normal` (0) — body 자간을 물려받지 않아요 | 🟢 (2026-12-04) |
| 묶음 `.custom_pagination_progressbar` | 배치 | flex, 세로 가운데, **왼쪽 정렬**(`flex-start`), gap 12px | 🟡🟢 |
|  | 크기 · 여백 | 높이 29px, 위 바깥 여백 29px | 🟢 |
| 숫자 칸 `.pagination-fraction` | 모양 | flex, 배경 `#333`, 모서리 100px, 좌우 안쪽 9px | 🟢 |
|  | 글자 | 15px · 700 · 줄 간격 29px · `/` 색 `#8E8E8E` | 🟢 |
| 지금 숫자 `strong` | 색 · 간격 | #fff, 오른쪽 안쪽 3px | 🟡🟢 |
| 전체 숫자 `span` | 색 · 간격 | `#D6D6E2`, 왼쪽 안쪽 3px | 🟡🟢 |
| 진행 막대 `.pagination-progressbar` | 모양 | 120 × 6, 배경 `#EAEAEA`, 모서리 50px, relative, overflow hidden | 🟡🟢 |
| 채움 막대 (Swiper가 만듦) | 색 | `#474747`, 모서리 100px | 🟡🟢 |

> 숫자 칸 값(높이 29 · 15px · 좌우 9px)은 `common.css` 기본값(24 · 12px · 8px)과 달라요. 화면에 보이는 값은 다른 규칙이 덮어쓴 값이라 **측정값(🟢)**을 따라요.
> 원본 숫자 칸 모양은 **홍보 배너 1 페이지 표시**와 비슷해요(배경·색 비교).

## 반복되는 값 → 토큰 후보

| 값 | 쓰인 곳 | 토큰 이름 (tokens.css) |
| --- | --- | --- |
| 72px | 영역 위 여백 (홍보 배너 1, 여행 코스와 같음) | 토큰 후보 (네 곳 반복) |
| 26px · 130% · -0.02em · 800 | 섹션 제목 | `--fs-section`, `--lh-title`, `--ls-base`, `--fw-extrabold` (있음) |
| 24px | 카드 사이, 제목 좌우 | `--space-6` (있음) |
| 이전·다음 버튼 모양 | AI · 여행 코스와 같음 | 같은 규칙 다시 쓰기 |
| `#3D3D43` | 카드 제목, 버튼 아이콘, 여행 코스 점 | 토큰 후보 |

## 움직임 (JavaScript 단계에서 사용)

- 원본 Swiper 옵션 (2026-12-03 측정, `swiper.params`): `slidesPerView: "auto"`, `spaceBetween: 24`, `centeredSlides: true`, `loop: true`, `speed: 300`, 자동 재생 없음
- 페이지 표시 두 가지를 **나눠서** 만들어요 (2026-12-03 원본 `home_pc.js` 확인)
  - 진행 막대: Swiper `pagination: { el: .pagination-progressbar, type: "progressbar" }`
  - 숫자: Swiper 옵션이 아니에요. `on: { init, slideChange }` 때 원본 함수(`trenddateFraction`)가 `.pagination-fraction`에 `<strong>지금</strong> / <span>전체</span>`를 넣어요. 지금 = `realIndex + 1`. 원본 HTML의 숫자 칸은 처음엔 비어 있어요.
  - Swiper 공식 `pagination.type`은 `bullets`·`fraction`·`progressbar`·`custom` 중 **하나만** 고를 수 있어서, 원본은 이렇게 나눠 만들었어요.
- 카드에 마우스를 올리면 사진이 `scale(1.08)`로 커지고(`.8s`), 제목에 밑줄(두께 1px, 간격 4px)이 생겨요.
- 원본 카드는 16장 → Swiper 14 loop에 충분해요(복사 필요 없음).

## 이 영역에서 배우는 CSS

| 개념 | 어디에 쓰나 | 📖 MDN |
| --- | --- | --- |
| `border-radius` 큰 값 → 아치 모양 | 카드 위쪽 | [border-radius](https://developer.mozilla.org/ko/docs/Web/CSS/border-radius) |
| `filter: drop-shadow` | 카드 그림자 | [drop-shadow](https://developer.mozilla.org/ko/docs/Web/CSS/filter-function/drop-shadow) |
| `top: 50%` + `translateY(-50%)` | 제목 세로 가운데 | [transform](https://developer.mozilla.org/ko/docs/Web/CSS/transform) |
| `absolute` 배경 상자 + `z-index` | 배경 위로 카드 겹치기 | [z-index](https://developer.mozilla.org/ko/docs/Web/CSS/z-index) |
| `linear-gradient` 각도 | 배경 | [linear-gradient](https://developer.mozilla.org/ko/docs/Web/CSS/gradient/linear-gradient) |
