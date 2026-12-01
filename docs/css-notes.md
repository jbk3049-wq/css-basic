# CSS 수업 노트

이 문서는 CSS를 처음 배우는 학생을 위한 정리 노트예요. 설명은 짧게 나누고, 현재 클론코딩에 쓰인 코드로 예를 들어요.

Figma 용어는 CSS와 완전히 같은 기능이 아니라, 화면을 만들 때 비슷하게 생각할 수 있는 대응 개념으로 적었어요.

## 목차

- [06. CSS의 기본](#06-css의-기본)
- [07. 글자와 목록 꾸미기](#07-글자와-목록-꾸미기)
- [08. 박스와 레이아웃](#08-박스와-레이아웃)
- [09. 이미지와 배경](#09-이미지와-배경)
- [10. 선택자 더 알아보기](#10-선택자-더-알아보기)
- [11. 움직임 효과](#11-움직임-효과)
- [12. 화면 크기에 맞추기](#12-화면-크기에-맞추기)
- [부록 A. CSS 변수와 디자인 토큰](#부록-a-css-변수와-디자인-토큰)

---

## 06. CSS의 기본

### HTML과 CSS는 무슨 일을 할까?

- **HTML**은 제목, 글, 이미지처럼 페이지에 들어갈 재료와 구조를 정해요.
- **CSS**는 그 재료의 색, 크기, 간격, 배치를 정해요.
- 비유하면 HTML은 방 안의 가구와 자리이고, CSS는 가구의 색과 크기, 배치 방법이에요.

**Figma에서 비슷한 개념:** HTML의 요소는 Figma의 레이어나 프레임에, CSS의 색·글자·간격 설정은 Fill·Typography·Spacing 설정에 비슷하게 대응해요. 실제 웹 브라우저의 규칙과 Figma의 편집 기능은 서로 같지는 않아요.

### CSS 규칙의 모양

```css
선택자 {
  속성: 값;
}
```

- **선택자**는 꾸밀 HTML 요소를 찾아요.
- **속성**은 무엇을 바꿀지 정해요. 예: 글자색, 너비, 여백.
- **값**은 어떻게 바꿀지 정해요. 예: 빨간색, 전체 너비, 가운데 정렬.

### 스타일시트를 연결하는 방법

HTML 요소에 바로 쓰거나 HTML 안에 쓸 수도 있지만, 보통은 CSS 파일을 따로 만들어요. 따로 만들면 여러 규칙을 찾고 고치기 쉬워요.

```html
<link rel="stylesheet" href="css/style.css" />
```

현재 프로젝트는 기본 모양을 정리하는 `reset.css`, 공통 값을 모은 `tokens.css`, 화면별 스타일을 담은 `style.css`를 연결해요. 변수를 사용하려는 CSS 파일보다 `tokens.css`를 먼저 연결해야 해요.

### 기본 선택자

| 선택자 | 고르는 대상 | 예 |
| --- | --- | --- |
| 전체 선택자 `*` | 모든 요소 | 기본 여백 초기화 |
| 태그 선택자 | 같은 태그를 모두 | `h3` |
| 클래스 선택자 `.` | 같은 클래스가 붙은 요소 | `.header` |
| 아이디 선택자 `#` | 같은 아이디를 가진 요소 | `#main` |
| 그룹 선택자 `,` | 여러 선택자를 한꺼번에 | `h1, h2` |

```css
/* class="header"인 요소 */
.header {
  background-color: var(--color-white);
}
```

- 클래스 이름 앞에는 점(`.`)을 붙여요. 한 페이지의 여러 요소가 같은 클래스를 써도 돼요.
- 아이디 이름 앞에는 `#`을 붙여요. 보통 페이지에서 한 요소를 가리킬 때 써요.

### CSS가 여러 개 겹치면

같은 요소에 여러 규칙이 적용되면 브라우저는 우선순위를 따져요.

1. 같은 출처의 일반 규칙끼리 비교할 때 `!important`가 붙은 선언이 우선해요. 꼭 필요한 경우가 아니면 사용을 줄여요.
2. 더 구체적으로 요소를 가리키는 선택자가 우선해요. 예를 들어 `#main p`는 `p`보다 구체적이에요.
3. 우선순위가 같으면 CSS 파일에서 나중에 나온 규칙이 적용돼요.

글자색이나 글꼴처럼 일부 속성은 부모의 값이 자식에게 **상속**돼요. 모든 속성이 상속되는 것은 아니에요.

---

## 07. 글자와 목록 꾸미기

### 글꼴과 글자 크기

```css
body {
  font-family: var(--font-base);
  font-size: var(--fs-base);
  font-weight: var(--fw-regular);
}
```

- `font-family`: 사용할 글꼴을 정해요. 앞 글꼴이 없을 때를 생각해 여러 글꼴을 순서대로 적을 수 있어요.
- `font-size`: 글자 크기를 정해요.
- `font-weight`: 글자 굵기를 정해요. 보통 400은 보통 굵기, 600은 조금 굵게, 800은 더 굵게 쓰여요.
- `px`는 고정된 크기 단위예요. `em`은 부모 글자 크기를 기준으로, `rem`은 문서의 기본 글자 크기를 기준으로 계산해요. `%`도 부모 크기를 기준으로 사용해요.

**Figma에서 비슷한 개념:** Typography의 글꼴, 크기, 두께 설정.

### 웹 폰트

컴퓨터에 글꼴이 설치되어 있지 않아도 인터넷에서 글꼴 파일을 불러와 쓸 수 있어요. 현재 페이지는 Pretendard GOV 웹 폰트를 연결해요.

CSS 파일에서 직접 글꼴 파일을 등록할 때는 `@font-face`를 사용해요.

```css
@font-face {
  font-family: "내 글꼴 이름";
  src: url("글꼴 파일 경로");
}
```

### 글자 모양과 정렬

- `color`: 글자색을 정해요.
- `text-align`: 글자를 왼쪽, 가운데, 오른쪽 등으로 정렬해요.
- `line-height`: 글줄 사이의 간격을 정해요. 숫자만 쓰면 글자 크기에 대한 배율로 계산돼요.
- `text-decoration`: 밑줄이나 취소선 등을 정해요. 링크 밑줄을 없앨 때 `none`을 써요.
- `text-shadow`: 글자 뒤에 그림자를 만들어요.
- `text-transform`: 영문자의 대소문자 표시 방식을 바꿔요.
- `letter-spacing`: 글자 사이 간격을 정해요. `word-spacing`은 단어 사이 간격을 정해요.

**Figma에서 비슷한 개념:** Text의 색, 정렬, 줄 간격, 자간.

### 목록과 표

- `list-style-type`: 목록의 앞에 표시할 점이나 번호 모양을 정해요.
- `list-style-position`: 점이나 번호를 글상자 안쪽 또는 바깥쪽에 놓아요.
- `list-style-image`: 기본 점 대신 이미지를 표시해요.
- `list-style`: 목록 모양 관련 속성을 한 줄로 함께 정해요.
- 표에는 `border`, `padding`, `text-align` 등을 사용해 칸의 선, 여백, 글자 정렬을 꾸밀 수 있어요.

---

## 08. 박스와 레이아웃

### 요소 하나는 상자 하나

브라우저는 대부분의 HTML 요소를 네 겹으로 된 상자처럼 다뤄요.

1. **내용 영역**: 글이나 이미지가 들어가는 곳.
2. **padding**: 내용과 테두리 사이의 안쪽 여백.
3. **border**: 상자의 테두리.
4. **margin**: 다른 상자와의 바깥 간격.

**Figma에서 비슷한 개념:** Frame의 크기, Auto Layout 안의 Padding·Spacing, Stroke, Corner radius. CSS와 Figma는 크기 계산 방식이 다를 수 있으니 실제 값은 각각 확인해야 해요.

### 너비, 높이와 `box-sizing`

- `width`, `height`는 상자 크기를 정해요.
- `auto`는 브라우저가 내용이나 부모 크기에 따라 계산하게 해요.
- `%`는 보통 부모 상자의 크기를 기준으로 계산해요.
- `box-sizing: border-box`를 사용하면 지정한 너비와 높이에 padding과 border가 포함돼요. 현재 `reset.css`에서 이 계산 방식을 전체 요소에 적용해요.

```css
* {
  box-sizing: border-box;
}
```

### 테두리와 모서리

- `border-style`: 실선, 점선 등 선 모양.
- `border-width`: 선 두께.
- `border-color`: 선 색.
- `border`: 선 모양, 두께, 색을 한 번에 지정.
- `border-radius`: 모서리를 둥글게 만들어요.
- `box-shadow`: 상자 바깥이나 안쪽에 그림자를 만들어요.

**Figma에서 비슷한 개념:** Stroke, Corner radius, Effects의 Drop shadow.

### 바깥 여백과 안쪽 여백

- `margin`은 요소 바깥쪽 간격이에요. `margin: 0 auto`는 너비가 정해진 블록을 좌우 가운데에 놓을 때 자주 써요.
- 세로로 맞닿은 두 블록의 margin은 단순히 더해지지 않고 큰 쪽만 남는 경우가 있어요. 이를 **마진 겹침**이라고 해요.
- `padding`은 요소 안쪽에서 내용과 테두리 사이의 공간을 만들어요.
- `margin-top`, `padding-left`처럼 방향을 골라 한쪽만 지정할 수 있고, `margin`이나 `padding`으로 여러 방향을 한 번에 정할 수도 있어요.

### 요소의 기본 배치와 `display`

- 블록 요소는 보통 새 줄에서 시작하고 가능한 너비를 넓게 사용해요. 예: `div`, 제목, 문단.
- 인라인 요소는 글자처럼 흐름 안에 놓이고 필요한 만큼 너비를 사용해요. 예: `span`, `strong`.
- `display: block`, `inline`, `inline-block`, `none`으로 표시 방식을 바꿀 수 있어요.
- `display: none`은 화면에서 숨기고 문서 흐름에서도 자리를 없애요.

**Figma에서 비슷한 개념:** Auto Layout을 켜고 자식 레이어를 배치하는 방식이 CSS Flexbox와 비슷해요. 설정 이름과 동작은 완전히 같지 않아요.

### Flexbox로 가로·세로 배치

Flexbox는 부모 상자 안의 자식들을 한 방향으로 정렬하기 편한 방법이에요.

```css
.parent {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
```

- `display: flex`: 부모를 Flex 컨테이너로 만들어요.
- **Flex 컨테이너**: 배치 규칙을 정하는 부모.
- **Flex 아이템**: 그 부모의 바로 아래 자식.
- `flex-direction`: 가로 또는 세로 방향을 정해요.
- `justify-content`: Flex의 진행 방향으로 아이템을 배치해요.
- `align-items`: 진행 방향과 교차하는 방향으로 아이템을 맞춰요.
- `gap`: 아이템 사이 간격을 만들어요.
- `flex-wrap`: 한 줄에 다 들어가지 않을 때 다음 줄로 보낼지 정해요.
- 아이템 하나의 크기나 정렬은 `flex-grow`, `flex-shrink`, `flex-basis`, `align-self`, `order`로 따로 조절할 수 있어요.

**Figma에서 비슷한 개념:** Auto Layout의 방향, 간격, 정렬, 줄바꿈 설정.

### `float`와 `clear`

- `float`은 이미지 옆으로 글자가 흐르게 할 때 쓰던 배치 방법이에요.
- `clear`는 앞에서 적용된 float 옆에 새 요소가 오지 않도록 정리해요.
- 메뉴나 카드처럼 여러 요소를 배치할 때는 보통 Flexbox를 먼저 고려해요.

### 위치 지정과 겹치는 순서

- `position: static`: 기본 배치.
- `position: relative`: 원래 자리는 유지하면서 자식의 위치 기준점이 될 수 있어요.
- `position: absolute`: 가장 가까운 위치 지정 조상 요소를 기준으로 배치되고 원래 문서 흐름에서 자리를 차지하지 않아요.
- `position: fixed`: 브라우저 화면을 기준으로 고정해요.
- `position: sticky`: 정해진 경계에 닿으면 화면에 붙어 있는 것처럼 동작해요.
- `top`, `right`, `bottom`, `left`: 위치 기준점에서 얼마나 떨어질지 정해요.
- `z-index`: 겹친 요소의 앞뒤 순서를 정해요. 숫자가 큰 요소가 보통 앞에 와요.

**Figma에서 비슷한 개념:** 프레임 안의 Absolute position과 레이어 순서. CSS의 기준점과 문서 흐름은 Figma와 다르게 동작할 수 있어요.

현재 헤더의 하위 메뉴는 헤더를 기준으로 아래에 배치하는 구조예요. 기준이 되는 요소에 `position: relative`를 주고, 메뉴에 `position: absolute`를 적용해요.

---

## 09. 이미지와 배경

### 이미지가 상자에 맞는 방식

`width`와 `height`만 강제로 바꾸면 이미지가 눌려 보일 수 있어요. `object-fit: cover`는 이미지 비율을 유지하면서 상자를 채우고, 남는 부분을 잘라내요.

현재 히어로 이미지에 쓰인 예:

```css
.sw-hero .hero-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

**Figma에서 비슷한 개념:** 이미지 채우기 모드의 Fill/Crop. 화면 결과는 비슷할 수 있지만 설정 방식은 달라요.

### 배경 이미지와 그라데이션

- `background-color`는 배경색을 정해요.
- `background-image`는 배경 그림이나 그라데이션을 정해요.
- `background`는 여러 배경 속성을 한 번에 적는 축약 속성이에요.
- 배경을 쉼표로 여러 개 적으면 먼저 쓴 배경이 위쪽에 보여요.
- `linear-gradient()`는 한 색에서 다른 색으로 이어지는 배경을 만들어요.

현재 AI 요약 영역은 배경 이미지와 그라데이션을 함께 사용해요.

```css
.ai-digest {
  background:
    url("../assets/images/bg_ai_digest.png") no-repeat calc(50% + 290px) 0,
    linear-gradient(180deg, #e9f0fe 0%, rgba(242, 246, 255, 0.6) 123.06%);
}
```

**Figma에서 비슷한 개념:** Fill에서 색, 이미지, 그라데이션을 설정하는 것.

---

## 10. 선택자 더 알아보기

선택자는 HTML에서 꾸밀 대상을 찾는 규칙이에요. 여러 선택자를 이어 쓰면 더 좁은 대상을 고를 수 있어요.

### 자손 선택자와 자식 선택자

- 공백은 왼쪽 요소 안에 들어 있는 자손을 모두 찾아요.
- `>`는 바로 안쪽의 자식만 찾아요.

```css
/* .hero-img 안쪽에 있는 img */
.sw-hero .hero-img img {
  object-fit: cover;
}

/* .depth1-wrap 바로 아래 li의 바로 아래 a */
.depth1-wrap > li > a {
  display: flex;
}
```

### 가상 클래스

가상 클래스는 요소의 현재 상태를 기준으로 대상을 골라요.

- `:hover`: 마우스 포인터가 요소 위에 있을 때.
- `:focus-visible`: 키보드 등으로 초점이 이동해 표시할 필요가 있을 때.
- `:active`: 누르고 있는 동안.

```css
.sw-quick .swiper-slide a:hover .icon {
  border-radius: var(--radius-full);
}

button:focus-visible {
  outline: 2px solid #000;
}
```

**Figma에서 비슷한 개념:** 컴포넌트의 상태(예: Default, Hover, Pressed)를 따로 만드는 것. CSS는 상태를 선택자로 골라 스타일을 적용해요.

---

## 11. 움직임 효과

### `transition`

`transition`은 속성 값이 바뀔 때 바로 바뀌지 않고 부드럽게 변하도록 해요.

현재 빠른 메뉴 아이콘은 마우스를 올리면 모서리 모양이 바뀌고, 그 변화에 transition을 사용해요.

```css
.sw-quick .swiper-slide a .icon {
  transition: border-radius 0.5s ease-in-out;
}

.sw-quick .swiper-slide a:hover .icon {
  border-radius: var(--radius-full);
}
```

- `border-radius`: 변화시킬 속성.
- `0.5s`: 변화에 걸리는 시간.
- `ease-in-out`: 시작과 끝을 부드럽게 하는 변화 방식.

**Figma에서 비슷한 개념:** Prototype의 Smart Animate처럼 상태 변화가 부드럽게 보이는 효과. 실제 동작 원리와 설정은 다릅니다.

### `animation`과 `@keyframes`

여러 장면을 순서대로 바꾸는 애니메이션은 `@keyframes`로 중간 모습을 정하고 `animation`으로 요소에 적용해요. 현재 프로젝트 CSS에는 직접 작성한 `@keyframes` 애니메이션이 아직 없어요.

---

## 12. 화면 크기에 맞추기

휴대폰, 태블릿, 컴퓨터는 화면 너비가 달라요. 한 가지 너비로만 만든 페이지는 작은 화면에서 잘리거나 옆으로 넘칠 수 있어요.

- 반응형 디자인은 화면 크기에 따라 요소의 크기나 배치를 바꿔요.
- `@media` 안에 특정 화면 조건에서 적용할 CSS를 적어요.
- 화면 너비가 좁을 때 메뉴를 줄이거나 여러 열을 한 열로 바꾸는 데 쓸 수 있어요.
- HTML의 viewport 설정은 페이지가 기기 너비에 맞춰 표시되도록 도와요.

현재 `css/style.css`에는 `@media` 규칙이 없어요. 실제 반응형 스타일을 추가할 때 측정한 기준으로 이 단원을 보완하면 돼요.

---

## 부록 A. CSS 변수와 디자인 토큰

### CSS 변수란?

자주 쓰는 값을 이름으로 저장해 두고 여러 곳에서 다시 사용하는 기능이에요. 공식 이름은 **사용자 지정 속성(custom properties)**이에요. 색, 글자 크기, 간격처럼 디자인에서 반복되는 값을 **디자인 토큰**이라고도 불러요.

```css
:root {
  --color-white: #fff;
}

.card {
  color: var(--color-white);
}
```

- 변수 이름은 `--`로 시작해요.
- `var()` 안에 변수 이름을 넣어 사용해요.

### 전역 변수와 지역 변수

- `:root`에 만든 변수는 페이지 전체에서 사용할 수 있어요. 현재 프로젝트의 공통 토큰은 `css/tokens.css`에 모여 있어요.
- 특정 영역 선택자에 만든 변수는 그 요소와 자식 요소에서 사용할 수 있어요.

**Figma에서 비슷한 개념:** Color styles, Text styles, Variables처럼 반복해서 쓸 디자인 값을 이름으로 관리하는 방식.

### 왜 사용하나요?

- 여러 곳에서 쓰는 색을 한 번에 바꾸기 쉬워요.
- 이름만 봐도 값의 역할을 알아보기 쉬워요.
- 같은 역할에 서로 다른 값이 섞이는 실수를 줄여요.

### 사용할 때 주의할 점

- 변수 이름을 잘못 적으면 그 값을 찾지 못해 해당 CSS 선언이 적용되지 않을 수 있어요.
- 변수가 없을 때 사용할 대체 값을 `var()` 안에 적을 수 있어요.

```css
color: var(--color-point, #ff6600);
```

- 한 프로젝트에서 반복되는 공통 값은 `css/tokens.css`에 두고, 한 영역에서만 쓰는 값은 해당 영역의 CSS에 두는 편이 관리하기 좋아요.
- 값이 실제로 쓰이고 있는지 확인한 뒤 토큰으로 등록해요.

---

## 참고 링크

- [MDN: CSS 시작하기](https://developer.mozilla.org/ko/docs/Learn/CSS/First_steps)
- [MDN: CSS 선택자](https://developer.mozilla.org/ko/docs/Web/CSS/CSS_selectors)
- [MDN: CSS 박스 모델](https://developer.mozilla.org/ko/docs/Learn/CSS/Building_blocks/The_box_model)
- [MDN: CSS 사용자 지정 속성](https://developer.mozilla.org/ko/docs/Web/CSS/Using_CSS_custom_properties)
