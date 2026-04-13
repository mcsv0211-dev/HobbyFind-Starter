**HobbyFind** 웹서비스를 위해 Airbnb의 디자인 철학(미니멀리즘, 콘텐츠 중심, 여백의 미, 부드러운 상호작용)을 반영한 **UI/UX 디자인 가이드**입니다. 실제 개발 환경(Next.js + TailwindCSS)에서 즉각적으로 활용할 수 있도록 작성되었습니다.

---

## 1. 디자인 시스템 개요 (Design System Overview)

HobbyFind의 디자인은 사용자가 취미(콘텐츠) 자체에 온전히 집중할 수 있도록 불필요한 장식을 배제하고 직관적인 탐색 경험을 제공하는 데 목적이 있습니다.

* **브랜드 아이덴티티:** '새로운 일상의 발견'. 활기차면서도 편안한 느낌을 줍니다.
* **톤앤매너 (Tone & Manner):**
    * **Clean & Minimal:** 넓은 여백(White Space)을 활용하여 시각적 피로도를 낮춥니다.
    * **Typography Driven:** 크고 두꺼운 타이포그래피로 계층 구조를 명확히 합니다.
    * **Soft & Friendly:** 모서리가 둥근(Rounded) UI 요소와 부드러운 그림자를 사용하여 친근함을 부여합니다.
* **키 비주얼 (Key Visual):** 고해상도의 취미 이미지가 돋보이도록 카드 UI의 디자인을 극도로 단순화합니다.

---

## 2. TailwindCSS 색상 팔레트 (Color Palette)

Airbnb의 시그니처 스타일인 '무채색 기반의 배경 + 텍스트'와 '강렬하지만 따뜻한 포인트 컬러'를 차용합니다.

### 🎨 Color System Definition
| 용도 | 색상명 (Tailwind 변수) | Hex Code | 설명 |
| :--- | :--- | :--- | :--- |
| **Brand (Primary)** | `primary` | `#FF385C` | Airbnb 스타일의 코랄/핑크 레드. 로고 및 활성화된 중요 포인트에만 제한적으로 사용 |
| **Background** | `bg-white` | `#FFFFFF` | 페이지 전체 배경 (순백색) |
| **Surface** | `surface-gray` | `#F7F7F7` | 카드 플레이스홀더, 비활성 버튼 배경 등 |
| **Text (Primary)** | `text-main` | `#222222` | 기본 텍스트, 제목 (완전한 검은색보다 부드러운 다크 그레이) |
| **Text (Secondary)**| `text-muted` | `#717171` | 부가 설명, 카테고리 필터 비활성 상태 텍스트 |
| **Border** | `border-light` | `#DDDDDD` | 상단바 구분선, 연한 테두리 등 |

### 💻 `tailwind.config.js` 설정 예시
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#FF385C',
        main: '#222222',
        muted: '#717171',
        surface: '#F7F7F7',
        border: '#DDDDDD',
      },
      fontFamily: {
        sans: ['Pretendard', 'sans-serif'], // 모던하고 가독성 높은 폰트 권장
      }
    }
  }
}
```

---

## 3. 페이지 구현 가이드 (Page Implementations)

### 3.1. 루트 페이지 (Home)
* **Hero 섹션:** 화면 상단에 큰 타이포그래피를 배치하여 서비스의 목적을 명확히 전달합니다. 배경 이미지 없이 깔끔한 텍스트 위주로 구성하여 모던함을 강조합니다.
    * *디자인 클래스:* `pt-24 pb-12 px-6 md:px-10 lg:px-20 text-center md:text-left`
    * *텍스트 스타일:* `text-3xl md:text-5xl font-bold text-main tracking-tight`
* **메인 콘텐츠 (Grid):** 전체 18개의 취미 카드를 나열합니다. Hero 섹션 직하단에 배치되며, 화면 여백(Padding)을 양옆에 넉넉하게 둡니다.

### 3.2. 카테고리별 페이지 (Category Pages)
* **페이지 헤더:** Hero 섹션 대신, 선택된 카테고리에 집중할 수 있는 심플한 헤더를 제공합니다.
    * *예시:* "지능형 취미" (`text-3xl font-bold`) / "당신의 지적 호기심을 채워줄 활동들입니다." (`text-muted mt-2`)
* **카테고리 콘텐츠:** 필터링된 6개의 카드만 노출되며, 루트 페이지와 동일한 그리드 규칙을 따릅니다.

---

## 4. 레이아웃 컴포넌트 (Layout Components)

### 4.1. Top Bar (상단 내비게이션 바)
스크롤 시 상단에 고정(Sticky)되며, 하단에 얇은 선을 주어 배경과 분리합니다.

* **구조:** `flex justify-between items-center px-6 py-4 sticky top-0 bg-white z-50 border-b border-border`
* **좌측 (로고):** `text-primary font-bold text-2xl`
* **우측 (필터 링크):** 운동형, 지능형, 예술형 버튼 노출.

### 4.2. 카테고리 필터 UI
* **디자인 규칙:** 텍스트 위주의 탭(Tab) 형태를 사용합니다.
* **비활성 상태:** `text-muted font-medium hover:text-main transition-colors`
* **활성 상태 (Active):** `text-main font-semibold border-b-2 border-main pb-1` (현재 위치한 페이지의 필터를 강조)

### 4.3. Hobby Card (취미 카드 컴포넌트)
Airbnb의 숙소 카드처럼 이미지를 정사각형(또는 4:3 비율)으로 크게 보여주고, 텍스트는 이미지 아래에 간결하게 배치합니다.

* **카드 컨테이너:** `flex flex-col gap-3 group cursor-pointer`
* **이미지 영역:** `aspect-square rounded-2xl overflow-hidden bg-surface relative`
* **이미지 태그:** `w-full h-full object-cover group-hover:scale-105 transition-transform duration-300`
* **텍스트 영역:** `flex flex-col`
    * 타이틀: `text-main font-semibold text-lg`
    * 서브 텍스트(카테고리명): `text-muted text-sm`

---

## 5. 상호작용 패턴 (Interaction Patterns)

모든 애니메이션은 과장되지 않고 부드럽게(CSS `ease-out`, `duration-300`) 적용합니다.

| 인터랙션 요소 | 상태(State) | CSS / 동작 가이드 |
| :--- | :--- | :--- |
| **Hobby Card** | `Hover` (마우스 오버) | 이미지 컨테이너 내부의 이미지가 아주 살짝 확대됩니다. (`scale-105`)<br>텍스트의 색상은 변하지 않습니다. |
| **Top Bar 링크** | `Hover` | 텍스트 색상이 `text-muted`에서 `text-main`으로 짙어집니다. |
| **클릭 (Tap/Click)** | `Active` (클릭 순간) | 모바일 환경을 고려하여, 터치 시 버튼이나 카드가 살짝 눌리는 효과를 줍니다. (`active:scale-95 transition-transform`) |
| **페이지 전환** | `Routing` | Next.js 기본 라우팅을 사용하되, 무거운 트랜지션 효과는 지양하고 즉각적으로 화면이 전환되도록 구성합니다. |

---

## 6. 반응형 브레이크포인트 (Breakpoints & Responsive Grid)

사용자의 디바이스 크기에 맞춰 최적의 화면을 제공하기 위해 TailwindCSS의 기본 Breakpoint를 활용한 Grid 레이아웃을 정의합니다. 여백(Padding)과 카드 열(Column) 개수가 핵심입니다.

| 기기 환경 | Tailwind Breakpoint | 레이아웃 (Grid & Padding) 가이드 |
| :--- | :--- | :--- |
| **Mobile (기본)** | `< 640px` | - `px-6`<br>- **1열 배치:** `grid-cols-1`<br>- 카드가 화면 가로 너비를 가득 채워 시원한 뷰 제공 |
| **Tablet (세로)** | `sm` (640px ~) | - `sm:px-8`<br>- **2열 배치:** `sm:grid-cols-2 gap-6`<br>- 여백이 조금 더 넓어짐 |
| **Tablet (가로) / Small Desktop** | `md` (768px ~) | - `md:px-10`<br>- **3열 배치:** `md:grid-cols-3 gap-6` |
| **Desktop** | `lg` (1024px ~) | - `lg:px-12`<br>- **4열 배치:** `lg:grid-cols-4 gap-8`<br>- 전형적인 웹 화면 배열 |
| **Large Desktop** | `xl` (1280px ~)<br>`2xl` (1536px ~) | - `xl:px-20`<br>- **5열 이상 배치:** `xl:grid-cols-5 2xl:grid-cols-6 gap-8`<br>- 최대 너비(`max-w-7xl mx-auto`)를 설정하여 콘텐츠가 과도하게 퍼지는 것을 방지 |

### 💡 반응형 그리드 적용 예시 (TailwindCSS)
```html
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 xl:gap-8 max-w-screen-2xl mx-auto px-6 sm:px-8 md:px-10 xl:px-20">
  </div>
```