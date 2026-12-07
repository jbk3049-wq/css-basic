# CSS 리팩토링 계획 (Atomic Design · JS · 반응형 대비)

> 범위: 이 프로젝트는 **2부 JavaScript + 7단계 반응형**까지 해요. React·Next.js는 새 프로젝트로 시작해요.
> 그래서 "나중에 옮기기"가 아니라 **JS로 다루기 쉽고, 반응형에서 값 하나만 바꾸면 되는 CSS**가 목표예요.
> 클래스 이름: 학생 요청으로 Claude가 기존 규칙(케밥 케이스, 상태는 `is-`, 부품 이름으로 시작)을 따라 지어요.

## 파일 역할

| 파일 | 역할 | Atomic Design |
| --- | --- | --- |
| `css/tokens.css` | 색·간격·모서리 같은 값 (변수) | 토큰 |
| `css/components.css` | 여러 영역에서 같은 **생김새** | [원자] → [분자] → [유기체] 순서 |
| `css/style.css` | 영역별 **위치·크기** (어디에, 얼마나 크게) | 틀(영역) |

불러오는 순서: `reset → swiper(CDN) → swiper.css → tokens → components → style`

## 원칙
1. 부품은 **자기 클래스로 시작**하고, 영역 이름에 기대지 않아요.
2. **위치는 영역이** 정해요 (`position`, `right`, `bottom`, `margin`).
3. 영역마다 다른 크기는 **부품 안 변수**로 받아요 → 반응형에서 `@media` 안에서 변수만 바꿔요.
   - `--btn-size` (화살표 버튼, 기본 32px) · `--card-img-h` (카드 사진 높이, 기본 426px)
4. 변형은 **클래스 하나 더** (`.card-boxed`), 상태는 **`is-`** (`.is-winner`).
5. 같은 부품은 **같은 HTML 구조** → JS 템플릿 문자열 하나로 그릴 수 있어요 (J5).

## 진행 상황

| 단계 | 할 일 | 상태 |
| --- | --- | --- |
| R | `components.css` 만들기: 화살표 버튼·아이콘, 숫자·진행 막대, 더보기 | ✅ 2026-12-07 (`f5a0f91`) |
| P-1 | 반복 값 → 토큰: `--color-gray-10/30/60/80`(원본 `--global-gray-*` 번호), `--color-blue-400`, `--space-section`(72px), `--radius-md`(6px) · 부품을 원자/분자/유기체로 표시 | ✅ 2026-12-07 |
| P-2 | 버튼 크기 변수 `--btn-size` → AI의 강한 선택자 덮어쓰기(`.sw-ai .page-btn button`) 삭제 | ✅ 2026-12-07 |
| P-4 | 축제·이벤트 카드 → 부품 `.card` (+ `.card-boxed`, `.card-badge`) · HTML 클래스 변경 (`event-img`→`card-img`, `date`→`card-date`, `strong.card-title`, `em.card-badge`) | ✅ 2026-12-07 (이벤트 변형은 빈 선택자 — 이벤트 미션에서 채움) |
| P-3 | 영역 상자·섹션 제목 부품 (`.section`, `.section-line`, `.section-title`) + 좌우 여백 변수 | ⏳ **7단계 반응형 직전**에 |

## 확인 방법
- 단계마다 라이브 서버에서 **기준값**(버튼·아이콘·숫자 칸·막대·더보기·카드·제목의 위치·크기·색, 80여 개)을 저장해 두고, 바꾼 뒤 다시 재서 비교해요.
- 의도한 차이만 있어야 통과예요.

## 반응형(7단계)에서 이렇게 쓰여요 (예시)
```css
@media (max-width: 1023px) {
  .sw-ai .page-btn { --btn-size: 32px; }      /* 버튼 크기 — 변수 하나만 */
  .sw-ongoing-event .swiper-slide { --card-img-h: 300px; }
}
```
(브레이크포인트 값은 7단계에서 원본을 측정해서 정해요. 위 숫자는 예시예요.)
