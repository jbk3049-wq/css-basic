# 여행 코스 추천 영역 참고 자료 (2026-12-01 원본 사이트 기준)

> 측정한 화면 너비: 1920px (스크롤바 빼면 1905px) · 측정 방법: Chrome Computed + 원본 `main.css` 작성값
> 출처 표시: **🟢 화면 측정** · **🟡 원본 CSS 작성값** · **⬜ 측정 필요**
> 원본은 `html` 글자 크기가 10px라서 `1rem = 10px`예요. 아래 표에는 px로 바꿔 적었어요.

## 생김새

```
──────────────────────────── 1280 상자 ────────────────────────────
지금 떠나기 좋은 여행 코스 추천!                    (제목 26px)
                                  ↓ 32
                    ┌──────────── 410 ───────────┐
                    │ 사진 (꽉 채움)          [♥]│ ← 오른쪽 위 12·12
                    │                            │
                    │                            │ 547
                    │▒▒▒▒ 아래 174: 색 그라데이션 ▒│
                    │  제목 20px 두 줄 (흰색)    │ ← 왼·오 32, 아래 25
                    └────────────────────────────┘ (모서리 16, 그림자)
                                  ↓ 24
                       (‹)    ━ • • • • •    (›)     ← 272 × 36, 가운데
```

- 원본은 카드가 부채처럼 **겹쳐 보여요(3D 카드)**. 이건 Swiper 옵션(effect)이라 지금은 **가운데 카드 1장 모양만** 만들어요.
- HTML에는 지금 원본 **6장**을 원본 순서·문구 그대로 넣었어요(학생 요청). 그림은 `healing_travel_1~6.png`.

## 원본 구조 (원본 클래스 이름 그대로)

```
div.healing_travel.card               ← 영역 전체 (최대 1280, 가운데)
├ h3 > strong                         ← 제목
└ div.wrap                            ← 슬라이드 상자 (가운데 정렬)
  └ div.swiper
    ├ div.swiper-wrapper
    │ └ div.swiper-slide (×6)
    │   ├ a
    │   │ ├ span.img > img            ← 사진
    │   │ └ div.tit                   ← 아래쪽 그라데이션 (style="--base-rgb: …" 데이터)
    │   │   └ strong                  ← 제목 (br로 두 줄)
    │   └ button.icon_pg_heart_lg > svg   ← 좋아요
    └ div.page_btn                    ← 버튼 + 점 (AI 영역과 같은 버튼 모양)
      ├ div.swiper-button-prev > button.btn_pg_icon_full_xs > span.icon_pg_chevron_xs.lt > svg
      ├ div.swiper-button-next > button.btn_pg_icon_full_xs > span.icon_pg_chevron_xs.rt > svg
      └ div.swiper-pagination         ← 점 (Swiper가 만듦)
```

## 측정값

### 영역 · 제목

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 영역 `.healing_travel` | 너비 | 최대 1280px, 가운데 | 🟡🟢 |
|  | 위 안쪽 여백 | 72px (`7.2rem`) | 🟡🟢 |
|  | 위 바깥 여백 | 0 (홍보 배너 1 바로 아래, 사이 0) | 🟢 |
|  | position | relative | 🟡🟢 |
| 제목 `h3` | 글자 | 26px · 굵기 400 · 줄 간격 33.8px(`130%`) · 자간 -0.52px(`-0.02em`) · 색 `#29292C` | 🟢 |
|  | 아래 안쪽 여백 | 32px (`3.2rem`) | 🟡🟢 |
| `h3 strong` | 굵기 | 800 | 🟡🟢 |

### 카드

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| `.wrap` | 정렬 | `text-align: center`, 너비 100% | 🟡 |
|  | 기타 | relative, overflow hidden | 🟡🟢 |
| 슬라이드 `.swiper-slide` | 크기 | 410 × 547 (`41rem` × `54.7rem`) | 🟡🟢 |
| 가운데 카드 (`-active`) | 모서리 · 그림자 | 16px · `0 30px 40px -10px rgba(38, 57, 77, .3)` | 🟡🟢 |
| 링크 `a` | 배치 | block, 높이 100%, relative, overflow hidden | 🟡🟢 |
|  | 모서리 · 정렬 | 16px · `text-align: left` | 🟡 |
| 사진 칸 `.img` | 크기 | block, 높이 100% | 🟡🟢 |
| 사진 `img` | 크기 · 맞춤 | 100% × 100%, `object-fit: cover` | 🟡🟢 |
| 제목 묶음 `.tit` | 위치 · 크기 | absolute, 왼쪽 0 · 아래 0, 너비 100%, 높이 174px (`17.4rem`) | 🟡🟢 |
|  | 배경 | `linear-gradient(180deg, rgba(255,255,255,0) -3.3%, rgba(색, .225) 17.82%, rgba(색, .85) 55.48%, rgba(색, 1) 100%)` | 🟡🟢 |
| 카드 제목 `strong` | 위치 | absolute, 왼쪽·오른쪽 32px, 아래 25px | 🟡🟢 |
|  | 글자 | 20px · 700 · 줄 간격 28px · 자간 `-0.02em`(-0.4px) · #fff | 🟡🟢 |
|  | 넘침 | 2줄 말줄임 (`-webkit-line-clamp: 2`, 최대 높이 56px), `word-break: keep-all` | 🟡 |
| 좋아요 `button` | 위치 · 크기 | absolute, 위 12 · 오른쪽 12, 24 × 24, z-index 5 | 🟢 |
| 좋아요 svg `path` | 색 | 채움 #000 (투명도 0.6) · 선 #fff 1.8px | 🟢 |

### 슬라이드별 그라데이션 색 (`--base-rgb`, 원본 측정 2026-12-01)

원본은 `div.tit`에 `style="--base-rgb: 226, 84, 172;"`처럼 **CSS 변수**를 넣고, CSS의 `rgba(var(--base-rgb), .85)`가 그 변수를 써요.

| 우리 HTML | 원본 순서 · 카드 | 그림 파일 | `--base-rgb` | 출처 |
| --- | --- | --- | --- | --- |
| 카드 1 | 원본 1 · 동해 | `healing_travel_1.png` | `226, 84, 172` | 🟢 |
| 카드 2 | 원본 2 · 대전 | `healing_travel_2.png` | `255, 85, 7` | 🟢 |
| 카드 3 | 원본 3 · 서울 | `healing_travel_3.png` | `22, 22, 19` | 🟢 |
| 카드 4 | 원본 4 · 순천 | `healing_travel_4.png` | `57, 40, 19` | 🟢 |
| 카드 5 | 원본 5 · 상주 함창 | `healing_travel_5.png` | `96, 124, 47` | 🟢 |
| 카드 6 | 원본 6 · 용인 | `healing_travel_6.png` | `106, 52, 33` | 🟢 |

> 학생 요청(2026-12-01): 지금 원본 6장을 원본 순서·문구 그대로. 그림 1~6은 학생이 새로 저장.

### 이전 · 다음 버튼 · 점

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| `.page_btn` | 배치 | `inline-flex`, 세로 가운데, relative | 🟡🟢 |
|  | 크기 · 여백 | 높이 36px, 좌우 안쪽 88px, 위 바깥 24px → 272 × 36 | 🟡🟢 |
| 이전 `.swiper-button-prev` | 위치 | absolute, 왼쪽 0 · **아래 4px** (`bottom: .4rem`, `top: auto`) → 결과: 묶음 위쪽과 딱 맞음(위 0) | 🟡🟢 (2026-12-03 다시 측정) |
| 다음 `.swiper-button-next` | 위치 | absolute, 오른쪽 0 · **아래 4px** (`top: auto`) → 결과: 위 0 | 🟡🟢 (2026-12-03 다시 측정) |
| 버튼 `button` | 모양 | 32 × 32, 원형(`100%`), 배경 #fff, 테두리 1px `#949499` | 🟢 (AI 영역 버튼과 같음) |
| 아이콘 | 크기 · 선 | 16 × 16, 선 `#3D3D43` 2.5px | 🟢 |
| 점 묶음 `.swiper-pagination` | 배치 | flex, gap 8px, static | 🟡🟢 |
| 점 (지금) | 크기 · 색 | 16 × 8, 모서리 50px, `#3D3D43` | 🟢 |
| 점 (나머지) | 크기 · 색 | 8 × 8, `#8E8E8E` | 🟢 |

## 반복되는 값 → 토큰 후보

| 값 | 쓰인 곳 | 토큰 이름 (tokens.css) |
| --- | --- | --- |
| 1280px | 영역 너비 | `--layout-max` (있음) |
| 72px | 영역 위 여백, 홍보 배너 1 위 여백, 빠른 메뉴 아래 여백 | 토큰 후보 (세 곳 반복) |
| 32px | 제목 아래 여백, 카드 제목 좌우 | `--space-8` (있음) |
| 130% · -0.02em | 섹션 제목 h3 | `--lh-title`, `--ls-base` (있음) |
| 이전·다음 버튼 모양 | AI 영역과 같음 | AI 영역 CSS 다시 쓰기 |

## 움직임 (JavaScript 단계에서 사용)

- 원본은 카드가 겹쳐 쌓인 모양(3D)으로 넘어가요. 가운데 카드만 크고 그림자가 있어요.
- 이전·다음 버튼, 점 클릭으로 카드를 넘겨요. 끝에서 처음으로 이어져요(loop).
- 카드에 마우스를 올리면 모서리가 둥글게 바뀌는 transition(`.3s`)이 있어요(카드형에선 처음부터 16px).
- 좋아요 버튼: 누르면 채워지는 동작은 JS 단계에서 확인.
- Swiper 옵션으로 보이는 것: 3D 카드 효과, loop, 점 페이지 표시(bullets), 이전·다음 버튼.
- 원본 Swiper 옵션 (2026-12-02 측정, `swiper.params`, **Swiper 8.4.7**): `slidesPerView: "auto"`, `effect: "cards"`, `centeredSlides: true`, `loop: true`, `loopedSlides: 6`, `speed: 300`, 자동 재생 없음, `cardsEffect: { slideShadows: false, rotate: false, perSlideOffset: 50.6 }`, 점 `bullets`(클릭 안 됨)
  - Swiper 8은 loop 때 슬라이드를 **자동 복제**해요 → 실제 6장 + 복제 12장 = 18장. 점은 6개.
  - 우리 Swiper 14는 자동 복제를 하지 않아요(`loopedSlides` 옵션도 없음). 6장 + loop면 경고가 나고 넘김이 멈춰요(라이브 서버 실험).
  - `slidesPerView`가 기본값(1)이면 Swiper가 슬라이드에 `style="width: 화면 폭"`을 넣어서 CSS의 `width: 410px`이 덮여요. `"auto"`일 때 CSS 너비가 쓰여요.

## 이 영역에서 배우는 CSS

| 개념 | 어디에 쓰나 | 📖 MDN |
| --- | --- | --- |
| `linear-gradient` 여러 색 멈춤점 | 제목 묶음 배경 | [linear-gradient](https://developer.mozilla.org/ko/docs/Web/CSS/gradient/linear-gradient) |
| CSS 변수를 `style` 속성으로 넣기 | 카드마다 다른 그라데이션 색 | [CSS 사용자 지정 속성](https://developer.mozilla.org/ko/docs/Web/CSS/Using_CSS_custom_properties) |
| `box-shadow` 음수 퍼짐 | 가운데 카드 그림자 | [box-shadow](https://developer.mozilla.org/ko/docs/Web/CSS/box-shadow) |
| `-webkit-line-clamp` 복습 | 카드 제목 2줄 | [line-clamp](https://developer.mozilla.org/ko/docs/Web/CSS/line-clamp) |
| `inline-flex` + `text-align: center` | 버튼 묶음 가운데 | [display](https://developer.mozilla.org/ko/docs/Web/CSS/display) |
