요청하신 **HobbyFind** 서비스의 요구사항과 제한사항을 엄격히 반영하여 작성한 정보 구조도(IA, Information Architecture)입니다. 실제 개발 및 UX/UI 설계 시 직관적으로 참고할 수 있도록 표와 트리 구조를 활용하여 명확하게 정리했습니다.

---

### 1. 전체 사이트맵 및 페이지 계층 구조 (Sitemap & Hierarchy)

HobbyFind는 탐색의 피로도를 낮추기 위해 Depth(뎁스)를 최소화한 1-Depth 위주의 평면적(Flat) 구조를 가집니다.

```text
📦 HobbyFind (Web)
 ┣ 🏠 Depth 0: Global Layout (모든 페이지 공통 적용)
 ┃ ┣ 🧩 Top Bar (GNB)
 ┃ ┗ 🧩 Footer
 ┃
 ┣ 🏠 Depth 1: 루트 페이지 (Home)
 ┃ ┗ 📄 전체 취미 탐색 (All Hobbies)
 ┃
 ┗ 📂 Depth 1: 카테고리 전용 페이지 (Category)
   ┣ 📄 운동형 페이지 (Physical)
   ┣ 📄 지능형 페이지 (Intellectual)
   ┗ 📄 예술형 페이지 (Artistic)
```

---

### 2. URL 구조 (URL Structure)

Next.js의 동적 라우팅(Dynamic Routing)을 고려하여 직관적인 URL 구조를 설계합니다.

| 분류 | Depth | 페이지명 | URL 경로 | 목적 |
| :--- | :--- | :--- | :--- | :--- |
| **메인** | 1 | 루트 페이지 | `/` | 사이트 진입, 전체 취미 나열 및 카테고리 필터링 |
| **카테고리** | 1 | 운동형 페이지 | `/category/physical` | 운동형 취미만 필터링하여 제공 |
| **카테고리** | 1 | 지능형 페이지 | `/category/intellectual` | 지능형 취미만 필터링하여 제공 |
| **카테고리** | 1 | 예술형 페이지 | `/category/artistic` | 예술형 취미만 필터링하여 제공 |

---

### 3. 페이지별 주요 콘텐츠 구성 (Content Organization)

| 페이지 | 핵심 UI 영역 | 포함될 세부 콘텐츠 요소 |
| :--- | :--- | :--- |
| **루트 페이지** | Hero 섹션 | - 메인 카피: 사이트 소개 문구 (예: "당신의 새로운 취미를 발견하세요") |
| | 필터 섹션 | - 대분류 필터 버튼 3개 (운동형 / 지능형 / 예술형) |
| | 메인 콘텐츠 | - **전체 취미 카드 그리드 (18개 고정 노출)** |
| **카테고리별 페이지** | 페이지 헤더 | - 선택된 카테고리명 (타이틀)<br>- 해당 카테고리 간단 소개 문구 |
| | 메인 콘텐츠 | - **해당 카테고리에 속한 취미 카드 그리드 (6개 고정 노출)** |

---

### 4. 상단바/하단바 요소 (Header & Footer Elements)

모든 페이지에 공통으로 노출되는 영역입니다. (Next.js의 전역 레이아웃 활용)

* **Top Bar (상단바 / GNB)**
    * **좌측:** 서비스 로고 (`HobbyFind` 텍스트 또는 심볼)
    * **우측 (또는 중앙):** 카테고리 네비게이션 링크 (운동형 | 지능형 | 예술형)
* **Footer (하단바)**
    * 간단한 카피라이트 (예: `© 2026 HobbyFind. All rights reserved.`)
    * *제한사항 반영: 부가적인 약관, SNS 링크 등은 생략*

---

### 5. 사용자 흐름 및 페이지 간 이동 (User Flow & Navigation)

사용자는 회원가입이나 로그인 없이 즉각적으로 취미 탐색 목적을 달성할 수 있습니다.

1.  **진입:** 사용자가 `루트 페이지(/)` 접속
2.  **탐색 (전체):** Hero 섹션을 확인하고, 스크롤을 내려 18개의 전체 취미 카드를 탐색
3.  **필터 선택 (이동):** * `Top Bar`의 메뉴를 클릭하거나, 루트 페이지 내 `카테고리 필터 버튼`을 클릭
    * *액션:* 클릭한 카테고리의 전용 페이지(예: `/category/physical`)로 라우팅 (페이지 이동)
4.  **탐색 (타겟팅):** 이동한 카테고리 페이지에서 해당 성향에 맞는 6개의 취미 카드 탐색
5.  **회귀:** 언제든 `Top Bar`의 로고를 클릭하여 다시 `루트 페이지(/)`로 복귀

---

### 6. 상호작용 패턴 (Interaction Patterns)

부가 기능(모달, 팝업, 찜하기 등)이 없으므로, 핵심 내비게이션 기능에 집중합니다.

* **로고 클릭 (`onClick`):** 항상 루트 경로(`/`)로 페이지 이동 (Next.js `<Link>` 컴포넌트 활용).
* **카테고리 메뉴/필터 클릭 (`onClick`):** 지정된 동적 경로(`/category/[type]`)로 즉시 이동.
* **카드 호버 (Hover):** (선택적 UI 요소) 사용자가 마우스를 올렸을 때 카드가 살짝 떠오르거나 테두리 색상이 변하여 '선택 가능한 요소'임을 인지시킴. (클릭 시 상세페이지 이동은 없으므로 시각적 피드백 용도)
* **현재 위치 표시 (Active State):** Top Bar의 카테고리 메뉴 중, 현재 사용자가 위치한 URL과 일치하는 메뉴는 텍스트 색상이나 밑줄을 다르게 처리하여 현재 위치를 강조.

---

### 7. 컴포넌트 계층 구조 및 Next.js 기술 스택 고려

Next.js (App Router 권장) 기반으로 구현할 때의 이상적인 컴포넌트(Component) 트리와 폴더 구조입니다. 재사용성을 극대화합니다.

**📁 Next.js 구조 (App Router 기준)**
* `app/layout.tsx`: `<TopBar>`와 `<Footer>`를 포함하여 전체 레이아웃을 감싸는 파일.
* `app/page.tsx`: 루트 페이지 (Hero + 전체 `<HobbyGrid>`).
* `app/category/[type]/page.tsx`: 동적 라우팅 페이지 (카테고리 헤더 + 필터링된 `<HobbyGrid>`).

**🧩 UI 컴포넌트 계층도 (Component Hierarchy)**
```text
<RootLayout>
 ├── <TopBar> (로고, 3가지 카테고리 링크)
 ├── <MainContent> (페이지별 콘텐츠 렌더링 영역)
 │    ├── 루트 페이지 렌더링 시:
 │    │    ├── <HeroSection>
 │    │    ├── <CategoryFilterButtons>
 │    │    └── <HobbyGrid data={allHobbies}>
 │    │         └── <HobbyCard> (18개 반복)
 │    │
 │    └── 카테고리 페이지 렌더링 시:
 │         ├── <CategoryHeader title="{type}">
 │         └── <HobbyGrid data={filteredHobbies}>
 │              └── <HobbyCard> (6개 반복)
 │
 └── <Footer>
```

* **`HobbyGrid` & `HobbyCard`:** 데이터를 Props로 받아 화면에 뿌려주는 재사용 가능한 컴포넌트로 분리하여 유지보수성을 높입니다.