# UI 구현 핵심 규칙

> 기준 원본: [Front-End 개발 가이드](../guides/frontend/index.html), [React Code Exports 가이드](../guides/ui/react_code_exports.html), [디자인 토큰 가이드](../guides/ui/design_tokens.html), [WebView 가이드](../guides/platform/webview/app_webview_guide.html), [Storybook 구축·운영 가이드](../guides/storybook/index.html)
>
> 이 문서는 AI 코딩용 요약입니다. 충돌하거나 세부 판단이 필요하면 기준 원본을 확인합니다.

## 기본 출력

- UI는 React 함수 컴포넌트와 TypeScript TSX로 작성합니다.
- Next.js App Router의 Server Component를 기본으로 두고, 상태·이벤트·브라우저 API가 필요할 때만 Client Component로 전환합니다.
- 스타일은 Tailwind CSS 4 유틸리티를 기본으로 작성합니다.
- 공통 CSS 하한은 Safari 15입니다. Safari 15에서 지원되지 않는 최신 CSS 기반 Utility는 사용하지 않고 호환 가능한 기본 Utility나 기존 프로젝트 패턴으로 대체합니다.
- Android와 다른 브라우저는 Safari 15에 특정 제품 버전을 대응시키지 않고 지원 대상 구형 버전에서 실제 사용하는 Utility와 핵심 기능을 확인합니다.
- 조건부 클래스는 기존 `@lounge/ui/utils`의 `cn`을 사용합니다.

## TSX 가독성과 책임 분리

화면·Feature 신규 구현과 데이터·상태·주요 UI 영역 확장에는 [TSX 구조 기준 원본](../guides/frontend/component-structure.md)을 반드시 적용합니다.

- 화면 TSX에는 주요 UI 영역의 조합과 전체 표시 흐름을 남깁니다. 긴 고정 목록·복잡한 변환·여러 독립 동작·큰 JSX를 한 파일에 누적하지 않습니다.
- 고정 데이터·설정, API·조회, 순수 변환, 복잡한 상태·폼 처리, 반복 UI·큰 영역은 실제 책임이 생길 때 해당 기능 가까이에서 분리합니다. 짧은 상수·Props·단순 상태는 사용하는 파일에 둘 수 있습니다.
- 직접 작성하는 화면·Feature TSX가 약 200줄을 넘으면 구조를 검토하고 분리 또는 유지 이유를 기록합니다. 강제 줄 수 제한이나 모든 컴포넌트의 동일 파일 세트는 아닙니다.
- 상태를 복제하거나 순환 import를 만들지 않습니다. 분리를 위해 전역 Store·과도한 Props·전체 화면의 use client를 추가하지 않습니다.
- 구조 계획·상태 소유자·파일 역할과 리뷰 결과를 카드에 남기고, Story·필요 검증·재개 기록을 함께 갱신합니다. 작은 문구·스타일 수정에는 전체 구조 개편을 추가하지 않습니다.

## React 코드 작성과 컴포넌트 조합

- 목록과 선택한 탭처럼 이미 받은 값으로 계산할 수 있는 표시 결과는 렌더링 중 계산합니다. 예를 들어 `visibleItems`를 별도 상태로 저장하고 `useEffect`로 동기화하지 않습니다. 선택·제출은 해당 이벤트 핸들러에서 처리하고, Effect는 브라우저 이벤트 구독처럼 외부 시스템과의 동기화에 사용합니다.
- 상태는 사용하는 컴포넌트 또는 여러 영역이 함께 쓰는 가장 가까운 공통 부모가 소유합니다. 단순한 값과 핸들러는 그대로 전달하고, 계산·렌더링 비용이 확인되거나 참조 안정성이 실제로 필요할 때 메모이제이션을 검토합니다. [React Best Practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) · [React Effect 가이드](https://react.dev/learn/you-might-not-need-an-effect)
- 화면마다 내용과 버튼 배치가 달라지는 팝업은 기존 `DialogHeader`, `DialogFooter`, `DialogClose`를 조합합니다. 표시 여부를 설정하는 Props를 추가하기 전에 기존 조합으로 표현할 수 있는지 확인합니다. `disabled`처럼 실제 동작 상태를 나타내는 Props는 그대로 사용합니다.
- 같은 역할의 시각 변형은 기존 `variant`·`size`를 우선 사용합니다. 동작과 책임까지 달라지면 해당 기능의 컴포넌트로 조합하고, 공통으로 쓸 이유가 확인될 때 공개 API를 확장합니다. `Context`나 공통 Wrapper는 실제로 여러 하위 영역이 같은 상태나 동작을 공유할 때 검토합니다. [Composition Patterns](https://github.com/vercel-labs/agent-skills/blob/main/skills/composition-patterns/SKILL.md)
- UI 선행 구현에서는 화면에 필요한 Props와 사용자 이벤트를 기준으로 작성합니다. 화면 상태는 Story의 예시 값으로 검수하고, API·인증·Native 연결과 업무 판정은 계약이 확정된 뒤 해당 기능에서 연결합니다.

## 공통 부품과 기능 블록 배치

UI를 먼저 만들고 기능별로 묶는 과정에서 다음 기준으로 파일 위치를 정합니다.

- 여러 기능에서 그대로 쓰는 작은 단위(예: 카드 아이템, 이용권 받기·보기 버튼, 안내 배너, 플로팅 버튼)는 `front-end/packages/ui/src/components`에 독립 부품으로 만듭니다.
- 부품을 조합한 기능 블록(예: '내 카드'의 등록 전·1개 등록·여러 개 등록)은 해당 기능 폴더에 두고, 상태별 화면은 그 블록의 Story에 모읍니다.
- 비슷한 조합이 두세 곳 이상에서 반복되는 것이 확인되면 그때 공통 UI로 올립니다. 한 곳에서만 쓰는 조합을 미리 공통화하지 않습니다.
- 같은 종류의 UI는 이름을 정리해 한 곳에 둡니다. 예를 들어 배너(기본·CTA·히어로·광고)는 `banner.tsx` 하나에 `Banner`, `BannerSwiper`, `BannerSlide`처럼 부품으로 모으고, Storybook도 한 곳(`Components/B/Banner`)에 종류별 Story로 둡니다. `hero-banner`, `ad-banner`처럼 종류마다 파일이나 Story를 따로 만들지 않습니다.
- 탭은 `packages/ui`의 `Tabs` 하나를 씁니다(`variant` underline/default, 목록 폭을 나눠 채우면 `fill`, 제어형은 `value`·`onValueChange`). 로그인 유형 선택처럼 화면마다 탭을 따로 만들지 않습니다. 주소가 바뀌는 메뉴는 탭이 아니라 `nav` 링크로 만듭니다([접근성 기준](accessibility.md#시맨틱-마크업)).
- 이름은 큰 개념을 앞에 둡니다(`BannerSwiper` O, `HeroBanner` X). 부득이 파일을 나눌 때도 `banner-*.tsx`처럼 같은 접두어로 시작해 목록에서 나란히 보이게 합니다.
- 새 컴포넌트를 만들기 전에 같은 종류의 기존 컴포넌트와 Storybook 폴더(Components/A, B, H–I 등)를 먼저 찾고, 있으면 그 파일에 변형이나 부품으로 추가합니다. Storybook 폴더를 새로 만들지 않습니다.
- 좌우로 스크롤되며 옆 콘텐츠가 살짝 걸쳐 보여 "더 있다"는 힌트를 주는 곳(GNB 같은 가로 스크롤 목록, 다음 카드가 걸쳐 보이는 Swiper, 화살표 Carousel)에는 공통 그라데이션(양쪽 흐림)을 넣습니다. 그라데이션 색은 상황에 따라 그 영역의 바탕색에 맞춥니다(기본은 배경색, 바탕이 다르면 `--scroll-fade`로 지정). 더 볼 내용이 왼쪽·오른쪽에 남아 있을 때만 그쪽 그라데이션이 보이고 끝에 닿으면 사라집니다. 직접 `before:`/`after:` 그라데이션을 만들지 말고 `ScrollAreaHorizontal`(기본 켜짐), `<Swiper fade>`, 또는 `edge-fade.css`의 `lounge-edge-fade` 클래스 + `data-edge-fade-start`/`data-edge-fade-end`를 씁니다. 본문 여백 밖까지 카드를 그리는 목록(메인 내 카드)은 `<Swiper fade bleed>`로 두고, 바깥 본문 틀에 `overflow-x-clip`과 `--bleed-inset`(좌우 여백 값)을 줍니다. 그러면 처음과 끝은 여백에 맞춰 멈추고, 넘기는 동안 카드와 흐림이 화면 끝까지 갑니다. 한 장씩 꽉 차게 넘기는 배너 Swiper(히어로·광고·안내)는 잘리는 콘텐츠가 없으므로 넣지 않습니다. 내 카드 화면(`my-cards-screen.tsx`)은 카드·이름·이용권이 손가락을 따라 함께 움직여야 해서 Swiper 대신 `use-card-swipe.ts`를 쓰고, 시안대로 흐림을 넣지 않습니다.

### 하위 화면을 만들 때 먼저 쓰는 공통 틀

- 뒤로가기와 제목이 있는 하위 화면은 `web/src/components/layout/sub-layout.tsx`의 `SubLayout`을 씁니다. 하단 고정 버튼과 검색·알림 버튼(`SubHeaderActions`)도 여기서 넣습니다. 판매채널은 `features/sales-channel/sales-layout.tsx`의 `SalesLayout`을 씁니다.
- 간편비밀번호 입력은 `PinLayout`과 `SecureKeypad`, 약관 본문 시트는 `TermsSheet`, 조회 기간 선택은 `PeriodSheet`를 씁니다.
- 아래에서 올라오는 시트는 `DrawerSheet`, 짧은 완료·오류 알림은 `Snackbar`, 약관 동의 목록은 `AgreementList`, 이름과 값 나열은 `DescriptionList`, 설정 메뉴 줄은 `ItemList`와 `ItemRow`를 씁니다.
- 카드사 로고·카드 그림·대표카드 표시는 `affiliate-card.tsx`, 이용권 줄과 QR은 `pass.tsx`, 상품 카드와 가격은 `product-display.tsx`에 모읍니다.

## 화면 폭과 반응형

- 모든 화면은 풀 반응형으로 만듭니다. Figma 시안이 375px처럼 특정 기기 폭으로 그려져 있어도, 그 폭으로 고정하지 않고 화면 폭을 그대로 채웁니다(320px 작은 모바일부터 큰 모바일·태블릿까지).
- PC처럼 넓은 화면에서는 일정 최대 폭에서 더 커지지 않게 멈추고 가운데에 둡니다. 앱에 들어가는 화면 틀([AppLayout](../../front-end/web/src/components/layout/app-layout.tsx) 기본값 `width="app"`)은 태블릿 세로 폭까지만 지원해 최대 `max-w-3xl`(48rem, 768px)에서 멈춥니다. 이 제한은 앱 화면 틀에만 적용하고, PC까지 풀 반응형으로 펼칠 레이아웃은 `width="full"`로 최대 폭 없이 쓰거나 해당 PC 시안에 맞춰 따로 정합니다.
- 컴포넌트와 Story 래퍼에 `w-[375px]`, `max-w-[23.4375rem]` 같은 시안 기기 폭을 넣지 않습니다. 폭 제한은 화면 틀 한곳에서 정하고, 내부 요소는 `w-full`·`flex`·`min-w-0` 등으로 남는 폭에 맞춥니다.
- Storybook 검수용 기기 틀도 미리보기 뷰포트의 폭과 높이를 그대로 따릅니다. 작은 모바일 320, 모바일 390, 데스크톱 뷰포트에서 오른쪽이 비거나 넘치지 않는지 확인합니다.
- 화면 틀 없이 단독으로 보는 앱 블록 Story(예: 메인 헤더)는 `front-end/web/src/dev/storybook/app-width-frame.tsx`의 `AppWidthFrame`으로 감싸 앱 화면 틀과 같은 최대 폭(48rem)으로 봅니다. PC까지 펼치는 `width="full"` 레이아웃이 생기기 전까지 web의 모든 앱 Story는 이 폭 안에서 검수합니다.

## Safari 15 지원 목적과 범위

- Safari 15 지원은 10년 이상 운영된 기존 앱의 장기 이용자와 구형 기기 사용자를 신규 앱으로 안전하게 이전하기 위한 프로젝트 정책입니다. 일반적인 신규 프로젝트의 권장 최소 버전이나 Tailwind CSS 4의 공식 완전 호환 범위로 해석하지 않습니다.
- AI는 shadcn/ui, Base UI 또는 Tailwind CSS의 최신 공식 요구사항만을 근거로 iOS 최소 버전을 올리거나 Safari 15 대응을 제거하지 않습니다.
- Safari 15에서는 최신 환경과 픽셀 단위로 같은 시각 효과보다 로그인, 예약, 결제, 이용권, 안내, 입력과 이동 같은 핵심 정보와 업무 흐름을 완료할 수 있는지를 우선합니다.
- 지원되지 않는 시각 효과는 호환 가능한 기본 Utility와 기존 프로젝트 패턴으로 대체합니다. 대체가 어려우면 핵심 정보와 상호작용을 유지하는 점진적 저하를 적용하고 차이를 완료 보고에 남깁니다.
- Dialog, Select, Popover, Drawer처럼 Portal, 포커스, 스크롤, 터치와 모바일 키보드가 결합되는 shadcn/ui 컴포넌트는 Safari 15의 실제 사용자 흐름에서 확인합니다. 라이브러리 이름이나 단위 테스트 통과만으로 호환된다고 판단하지 않습니다.
- Safari 15 지원 종료와 최소 OS 상향은 실제 OS별 활성 사용자, 오류율과 고객지원 영향을 근거로 App·기획·QA 담당자가 승인한 뒤 적용합니다. AI는 재검토 시점이나 종료 비율을 임의로 확정하지 않습니다.

## 토큰과 컴포넌트

- 디자인도 프로젝트의 shadcn/ui `base-nova` 컴포넌트와 의미 토큰을 기준으로 시작합니다. Figma와 코드는 컴포넌트명·variant·size·의미 토큰명을 공유하고, 기존 구성을 조합해 화면을 만듭니다. 필요한 공통 확장은 디자인·개발이 함께 정하며, 디자인을 별도 체계로 만든 뒤 개발에서 전부 맞추는 방식을 기본으로 삼지 않습니다.
- `base`는 Base UI 동작 기반, `nova`는 시각 스타일입니다. 현재 프로젝트에서 조정한 조작 영역·호환성을 포함한 컴포넌트와 Storybook을 공식 예제보다 우선합니다.
- 공통 토큰은 Figma Components에서 사용처를 확인하고 lounge 토큰에 연결합니다. 부품이 책임지는 값은 `components/button/height/default`처럼 역할을 드러내고, 공통 색상 역할은 여러 부품이 같은 이름으로 사용합니다.
- 공통 컴포넌트 구현 전 TLDS Components의 원본 레이어와 실제 사용 예시를 함께 확인합니다. 크기·상태·변형, 사진의 비율, 아이콘과 문구의 배치를 공개 Props 또는 하위 컴포넌트로 표현합니다. 제품 화면과 Story는 같은 구현을 사용하고, 예시 상품·금액·이미지는 Story에서 전달합니다.
- Storybook에서 검수자가 읽는 제목·질문·선택지·버튼·도움말·상태 문구는 자연스러운 한글로 작성합니다. 브랜드명, 파일명, 코드, 키보드 단축키는 원래 표기를 유지합니다. 컴포넌트는 사용처에서 전달한 문자열을 그대로 표시합니다.
- 검수할 때 Figma 노드와 같은 상태·폭을 Storybook에 재현해 나란히 비교합니다. 실측 치수, 글꼴, 자산 로딩, 긴 문구, 키보드 조작과 열림·닫힘을 확인합니다. 웹과 Storybook은 공통 스타일에 포함한 Pretendard Variable을 사용합니다.
- 디자인팀과의 공통 기준은 [lounge 디자인 가이드](lounge-design-guide.md)을 따릅니다.

- 토큰의 종류와 연결 방식은 `docs/ai/design-tokens.md`를 함께 확인합니다.
- 먼저 `front-end/packages/ui/src/styles.css`의 토큰과 `front-end/packages/ui/src/components`의 기존 컴포넌트를 확인합니다.
- 색상, 배경, 테두리와 상태는 의미 기반 토큰을 우선합니다.
- Figma의 원시 색상값을 JSX에 그대로 복사하지 않습니다.
- Tailwind 임의 값은 프로젝트 토큰으로 표현하기 어려운 실제 요구가 있을 때만 사용합니다.
- Figma에 연결된 변수와 컴포넌트를 우선 재사용합니다. 같은 패턴의 시안이 서로 다르면 먼저 상태·화면 크기에 따른 의도된 차이인지 확인합니다. 차이의 근거가 불분명하면 해당 패턴에서 가장 많이 쓰인 변수를 공통 기준으로 삼고, 별도로 합의한 값이 있으면 그 값을 우선합니다.
- 로그인·가입 방법 화면의 ‘다른 방법 로그인’ 구분선과 ‘일반 (아이디) 로그인’ 버튼 사이에는 공통으로 `gap-4`를 사용합니다. 구분선 내부에서 선과 문구 사이의 가로 간격은 `gap-2`입니다.
- shadcn/ui는 수정 가능한 프로젝트 소유 코드로 취급하되 모든 기능 UI를 불필요한 공통 wrapper로 감싸지 않습니다.
- 반복과 변경 가능성이 확인되기 전에 variant 계층을 미리 만들지 않습니다.
- 공통 컴포넌트, 독립 검수 가치가 있는 Feature 또는 사용자에게 노출되는 Screen을 만들거나 공개 Props, 주요 상태와 화면 구조를 변경하면 `storybook.md`를 확인해 Story를 같은 변경에서 작성하거나 갱신합니다.

### 상호작용이 있는 공통 UI 확장

- `Select`, `Tabs`, `Sheet` 등을 만들거나 확장하기 전에 `packages/ui`와 Base UI의 기존 구현·공개 Props를 확인합니다. 키보드 탐색, 포커스, 접근 가능한 이름과 같은 동작은 기존 부품의 구조를 유지합니다.
- 열림·선택을 부품 안에서만 쓰면 부품이 관리하고, 다른 UI와 함께 제어해야 하면 가장 가까운 공통 부모에서 소유합니다. 예를 들어 부모가 Sheet를 열고 닫아야 할 때 기존 `open`·`onOpenChange`를 사용하고 같은 값을 부품 지역 상태에 복제하지 않습니다.
- 변경한 공개 Props와 주요 상태는 실제 컴포넌트를 쓰는 Story에서 확인합니다. 화면 진입·로딩·오류 경계에는 [App Router 화면 구성](project.md)의 기준을, 키보드·모바일 동작에는 [UI 접근성 검수](accessibility.md)의 기준을 적용합니다. [Building Components](https://skills.sh/vercel/components.build/building-components)

## 아이콘

- shadcn 설정의 Lucide 아이콘을 사용합니다. 현재 소스에 없는 `Icon` 래퍼를 필수 컴포넌트로 가정하지 않습니다.
- 아이콘 크기는 `size-*`, 색상은 의미 토큰으로 지정합니다. 장식적 아이콘은 `aria-hidden`, 아이콘 전용 버튼은 접근 가능한 이름을 제공합니다.

## 구조와 접근성

- Figma의 Frame과 Group 수를 React 컴포넌트 수로 옮기지 않습니다.
- 의미에 맞는 HTML 요소를 사용하고 클릭 가능한 비대화형 요소를 만들지 않습니다.
- 모바일 화면을 PC의 Storybook이나 브라우저에서 검수할 때도 활성 버튼·링크·탭과 선택 컨트롤은 공통 UI의 손 모양 커서(`cursor: pointer`)로 표시합니다. 비활성 컨트롤과 텍스트 입력에는 각 상태와 입력 방식에 맞는 기본 커서를 유지합니다.
- 입력에는 label, 이미지에는 필요한 대체 텍스트, 아이콘 버튼에는 접근 가능한 이름을 제공합니다.
- 라벨·오류 안내·ARIA 참조에 쓰는 HTML `id`는 페이지 전체에서 고유하게 부여하고, 연결하는 `htmlFor`·`aria-describedby`·`aria-labelledby`에도 같은 값을 씁니다. 순서가 고정된 목록은 `page-checkbox-0`, `page-checkbox-1`처럼 0부터 붙이고, 그룹은 `page-checkbox-0-0`, `page-checkbox-0-1`, `page-checkbox-1-0`, `page-checkbox-1-1`처럼 그룹 번호와 항목 번호를 붙입니다.
- 같은 컴포넌트나 Story가 한 페이지에서 반복되면 `useId()`로 렌더링마다 고유한 접두어를 만들고 그 안에 그룹·항목 번호를 붙입니다. 추가·삭제·재정렬되는 목록에는 순번 대신 항목에 고유하게 유지되는 키를 사용합니다. 검수에서는 각 라벨을 눌러 연결된 컨트롤 하나만 반응하는지 확인합니다.
- shadcn/ui가 제공하는 키보드, 포커스와 ARIA 구조를 깨뜨리지 않습니다.
- 아코디언처럼 행 전체를 누르는 UI는 평소부터 글자와 양끝 아이콘에 좌우 여백을 둡니다. 키보드로 이동할 때 포커스 테두리가 내용에 붙거나 부모 테두리에 잘리지 않는지, 포커스 전후로 내용이 움직이지 않는지 좁은 화면에서도 확인합니다.
- Figma에 정의되지 않은 반응형 동작이나 상호작용을 추측해서 확대하지 않습니다. 단, 화면 폭에 맞춰 늘어나고 줄어드는 기본 반응형은 위 '화면 폭과 반응형' 기준을 따릅니다.
- `field-sizing`, `@starting-style`, `text-wrap: balance/pretty`, 최신 `:has()`·container query·mask 등에 핵심 UI를 의존시키지 않습니다.
- 접근성 세부 기준(색상 대비, 키보드, 스크린 리더, 폼, Dialog, 모션, 터치)은 `docs/ai/accessibility.md`와 [UI 접근성 준수 가이드](../guides/ui/accessibility.html)를 확인합니다.

## 화면 하단과 드로어 핸들

- 기기 홈 인디케이터처럼 시안에 임의로 그려진 검은 하단 바는 제품 화면에 구현하지 않습니다. 하단 버튼의 동작과 실제 기기 Safe Area 여백은 유지합니다. Storybook 검수용 기기 장식으로는 운영 빌드에서 제외되는 `front-end/web/src/dev/storybook/`의 공통 컴포넌트(`data-storybook-*` 표시)로만 그릴 수 있습니다.
- 드로어 손잡이는 [공통 Drawer](../../front-end/packages/ui/src/components/drawer.tsx)의 `DrawerGrip`을 사용합니다. 드로어의 기준 방향에 맞춰 손잡이를 배치하고, 하단 드로어는 손잡이를 아래로 끌어 닫습니다. 닫힌 상태에서 끌어 열려면 해당 화면의 제스처 시작 영역에 `DrawerSwipeArea`를 연결합니다.
- 드로어 본문은 `DrawerBody` 안에 두어 읽기·스크롤 동작과 손잡이 제스처를 분리합니다. 열기·닫기 버튼과 Escape 경로를 함께 제공하고, 터치·마우스·키보드에서 확인합니다.

## 화면 층 열림 상태

- 전체 메뉴처럼 다른 영역의 UI가 함께 알아야 하는 열림 상태는 [app-layer.ts](../../front-end/web/src/components/layout/app-layer.ts)에서 공통으로 관리합니다. 여는 컴포넌트는 `useRegisterAppLayer("all-menu")`로 알리고, 반응할 UI는 `useAppLayerOpen("all-menu")`로 읽습니다. 화면마다 열림 여부를 Props로 넘기거나 따로 저장하지 않습니다.
- 전체 메뉴가 열린 동안 `AppLayout`은 플로팅 버튼(퀵 메뉴·Top)과 그 여유 공간을 뺍니다. 하단 메뉴는 유지합니다.
- 딤이 깔리거나 뒤 화면을 막는 층(Dialog·Alert Dialog·Sheet·Drawer·Select·메뉴·퀵 메뉴)이 열리면 [layer-state.ts](../../front-end/packages/ui/src/lib/layer-state.ts)를 통해 `AppLayout` 본문 스크롤이 잠기고 스크롤바가 숨으며 배너 자동 넘김이 멈춥니다. 공통 부품에 이미 들어 있으므로 화면에서 따로 `overflow`를 바꾸지 않습니다. Base UI 부품을 직접 조합할 때만 Portal 안에 `BackgroundHold`를 둡니다. Popover·Combobox·Tooltip·Toast는 뒤 화면을 막지 않습니다.
- `AppLayout` 밖에서 따로 스크롤 영역을 만드는 화면 틀은 `useBackgroundHeld()`로 같은 처리를 합니다.

## 공통 UI의 기본 모션

- 화면과 공통 컴포넌트를 구현할 때 [TLDS Components](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=2429-55)에서 시작·종료 상태, 트리거와 방향을 확인합니다. 별도 모션 명세가 없으면 `components.json`에 지정된 shadcn/ui `base-nova`의 같은 부품을 기준으로 기본 전환을 함께 구현합니다. 화면에서 공통 부품을 조합하면 해당 부품의 모션을 그대로 사용합니다.
- Accordion·Collapsible은 본문 높이를 펼치고 접습니다. 패널 내부에 여백을 두어 닫힘 끝에 빈 공간이 남지 않게 하고 Accordion 화살표는 펼침 상태와 함께 회전시킵니다. Menu·Popover·Hover Card·Tooltip 계열은 트리거 쪽을 원점으로 짧게 나타나고 사라집니다. [shadcn Accordion](https://ui.shadcn.com/r/styles/base-nova/accordion.json) · [shadcn Popover](https://ui.shadcn.com/r/styles/base-nova/popover.json)
- Carousel은 슬라이드 이동, Sidebar는 접힘 너비, Switch와 Tabs는 선택 위치, Toast는 표시와 해제를 실제 상태와 연결합니다. Storybook에서 열기와 닫기, 빠른 재조작, 키보드로 조작했을 때의 포커스, 동작 줄이기 설정에서의 최종 상태를 확인합니다.

### 공통 인터랙션과 모션 값

- 디자인 인터랙션 가이드가 없는 동안에는 shadcn/ui `base-nova`·`tw-animate-css` 기본 모션을 기준으로 아래 공통 값을 서비스 전체에 씁니다. 모션 라이브러리는 추가하지 않습니다. 값은 Figma 연결 토큰이 아니라 [공통 모션 스타일](../../front-end/packages/ui/src/motion.css)의 `--motion-*` 변수로 관리하고, 컴포넌트에 ms·cubic-bezier 숫자를 새로 적지 않습니다. 검수는 Storybook `검수/모션`에서 합니다.
- 시간: `--motion-duration-instant`(100ms, 누름·작은 팝업), `--motion-duration-fast`(150ms, 색 변화·토스트·탭 패널·닫힘), `--motion-duration-base`(200ms, 모달·시트 열림·탭 인디케이터·펼침·화면 진입), `--motion-duration-slow`(300ms, 큰 면적 강조 전환에만). 곡선: `--motion-easing-standard`(상태 변화), `--motion-easing-enter`(나타남), `--motion-easing-exit`(사라짐). 닫힘은 열림보다 짧게 합니다.
- Tailwind에서는 `duration-(--motion-duration-fast)`, `ease-(--motion-easing-standard)`처럼 변수로 씁니다. `animate-in`·`fade-in-0` 같은 tw-animate 클래스도 같은 `duration-(--motion-*)`로 길이를 맞춥니다.
- 누름: `Button`은 shadcn 기본 눌림(1px 내려감)을 그대로 씁니다. 카드·목록 행·아이콘처럼 Button이 아닌 누를 수 있는 요소는 `pressable` 클래스(살짝 축소, 비활성 제외)를 붙이고, 필요하면 `active:bg-muted` 같은 배경 변화를 함께 둡니다. `FloatingButton`은 `pressable`이 들어 있고 하단 메뉴는 Ripple을 씁니다. 모바일·웹뷰 기본 탭 하이라이트는 전역에서 끕니다(`styles.css`). `pressable`은 transition-property를 정하므로 같은 요소에 `transition-colors` 같은 transition 유틸리티를 겹쳐 쓰지 않습니다.
- 탭: 공통 `Tabs`의 밑줄 인디케이터가 선택 위치로 이동하고(`base`), 패널은 바뀔 때 짧게 페이드인합니다(`fast`). 좌우 슬라이드 패널은 기획·디자인 확정 전까지 넣지 않습니다.
- 화면(링크) 이동: 화면 틀의 본문 `main`에 `data-motion="screen-enter"`를 두면 새로 그려질 때 한 번 페이드와 함께 `--motion-screen-distance`만큼 올라옵니다. 헤더·하단 메뉴는 움직이지 않습니다. `AppLayout`·`AuthLayout`에 적용돼 있고, 새 화면 틀을 만들면 같은 속성을 씁니다. 화면 틀을 `layout.tsx`로 올려 여러 화면이 공유하면 본문을 경로 값 `key`로 감싸야 다시 재생됩니다. 앞/뒤 방향 슬라이드(View Transitions 등)는 앱 쉘·뒤로 가기 제스처와 함께 정할 때까지 넣지 않습니다(kong, 2026-12-14 우선 페이드인으로 시작).
- 목록 항목 순차 등장, 숫자 증가, 스크롤 연동 효과 같은 장식 모션은 기본으로 넣지 않고 디자인 요청이 있을 때 추가합니다.
- 동작 줄이기(`prefers-reduced-motion: reduce`)에서는 이동·확대를 빼고 결과 상태만 보여 줍니다. 공통 스타일이 처리하므로 새 모션도 `motion-safe:` 또는 공통 변수·속성으로 만듭니다. 웹뷰 성능을 위해 `opacity`·`transform`만 움직이고 `width`·`height`·`top` 애니메이션은 펼침처럼 꼭 필요한 곳에만 씁니다.

### 모달·시트·드로어

- 중앙 모달, 배경 오버레이와 가장자리 시트는 shadcn/ui의 접근성 동작을 유지하고 [공통 모션 스타일](../../front-end/packages/ui/src/motion.css)을 사용합니다. 중앙 모달은 페이드와 작은 확대, 배경은 페이드, 시트와 드로어는 열린 방향에 맞춰 가장자리에서 들어오고 나갑니다.
- 새 UI에는 `data-motion="fade"`, `"scale"`, `"slide"` 중 동작에 맞는 효과를 적용합니다. 슬라이드의 기준 가장자리는 `data-side`로 지정합니다. 전환 상태에는 Base UI의 `data-starting-style`·`data-ending-style`을 사용하고 조정은 `--ui-motion-enter-duration`, `--ui-motion-exit-duration`, `--ui-motion-distance` 같은 공통 변수로 합니다.
- 닫을 때는 `open`을 변경하고 모션이 끝날 때까지 콘텐츠를 유지합니다. 닫힘 이후 실행할 동작은 `onOpenChangeComplete`에 연결합니다. 기본 모션에는 opacity와 transform을 사용하고, `prefers-reduced-motion`에서는 이동과 확대를 생략합니다. Storybook과 PC 브라우저에서 열림·닫힘 및 포커스 복귀를 확인합니다.

## 비동기 UI

- Loading, Skeleton, Spinner, Progress, Timeout, Offline과 갱신 상태가 포함된 UI는 `performance.md`를 함께 확인합니다.
- 프로젝트에 설치된 shadcn/ui 컴포넌트와 Motion을 새 구현보다 우선합니다.
- 최초 로딩과 기존 데이터를 유지한 갱신을 같은 화면으로 처리하지 않습니다.
- 네트워크 지연과 오류 때문에 사용자 입력을 불필요하게 제거하지 않습니다.
