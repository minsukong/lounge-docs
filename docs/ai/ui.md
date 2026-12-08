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
- 디자인팀과의 공통 기준은 [lounge 디자인 가이드](lounge-design-guide.md)을 따릅니다.

- 토큰의 종류와 연결 방식은 `docs/ai/design-tokens.md`를 함께 확인합니다.
- 먼저 `front-end/packages/ui/src/styles.css`의 토큰과 `front-end/packages/ui/src/components`의 기존 컴포넌트를 확인합니다.
- 색상, 배경, 테두리와 상태는 의미 기반 토큰을 우선합니다.
- Figma의 원시 색상값을 JSX에 그대로 복사하지 않습니다.
- Tailwind 임의 값은 프로젝트 토큰으로 표현하기 어려운 실제 요구가 있을 때만 사용합니다.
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
- 입력에는 label, 이미지에는 필요한 대체 텍스트, 아이콘 버튼에는 접근 가능한 이름을 제공합니다.
- shadcn/ui가 제공하는 키보드, 포커스와 ARIA 구조를 깨뜨리지 않습니다.
- Figma에 정의되지 않은 반응형 동작이나 상호작용을 추측해서 확대하지 않습니다.
- `field-sizing`, `@starting-style`, `text-wrap: balance/pretty`, 최신 `:has()`·container query·mask 등에 핵심 UI를 의존시키지 않습니다.
- 접근성 세부 기준(색상 대비, 키보드, 스크린 리더, 폼, Dialog, 모션, 터치)은 `docs/ai/accessibility.md`와 [UI 접근성 준수 가이드](../guides/ui/accessibility.html)를 확인합니다.

## 비동기 UI

- Loading, Skeleton, Spinner, Progress, Timeout, Offline과 갱신 상태가 포함된 UI는 `performance.md`를 함께 확인합니다.
- 프로젝트에 설치된 shadcn/ui 컴포넌트와 Motion을 새 구현보다 우선합니다.
- 최초 로딩과 기존 데이터를 유지한 갱신을 같은 화면으로 처리하지 않습니다.
- 네트워크 지연과 오류 때문에 사용자 입력을 불필요하게 제거하지 않습니다.
