# Figma 구현 작업 흐름

> 기준 원본: [React Code Exports 가이드](../guides/ui/react_code_exports.html), [Storybook 구축·운영 가이드](../guides/storybook/index.html)
>
> 이 문서는 AI 코딩용 요약입니다. 충돌하거나 세부 판단이 필요하면 기준 원본을 확인합니다.

## 디자인과 구현의 공통 기준

디자인도 프로젝트의 shadcn/ui `base-nova` 컴포넌트와 의미 토큰을 기준으로 시작합니다. Figma와 코드는 컴포넌트명·variant·size·의미 토큰명을 공유하고, 기존 구성을 조합해 화면을 만듭니다. 필요한 공통 확장은 디자인·개발이 함께 정하며, 디자인을 별도 체계로 만든 뒤 개발에서 전부 맞추는 방식을 기본으로 삼지 않습니다.

lounge에서는 Figma Components에서 확인한 공통 규격과 역할을 Tokens Studio·코드 토큰에 연결합니다. 부품의 치수는 `components/button/height/default`처럼 사용처가 드러나게 이름을 짓고, Figma px는 코드 rem으로 환산합니다.

[lounge 디자인 토큰 기준](design-tokens.md)을 적용합니다.

## lounge 디자인 가이드

모바일 화면 구조, 버튼·폼, 컬러·타이포그래피, 아이콘과 컴포넌트 선택은 [lounge 디자인 가이드](lounge-design-guide.md)를 먼저 확인합니다. Figma 가이드와 현재 공통 코드가 다른 항목은 적용 범위를 확인한 뒤 구현합니다. 원본 프레임과 예시는 [사람용 가이드](../guides/ui/lounge-design-guide.html)에서 볼 수 있습니다.

## 작업 전

1. 구현할 Figma 화면, 영역과 대상 라우트를 확인합니다.
2. `docs/ai/ui.md`, 관련 라우트, 기존 공통 컴포넌트와 `front-end/packages/ui/src/styles.css`의 의미 토큰을 읽습니다.
3. Figma의 컴포넌트, Auto Layout, Variables, Styles와 화면 상태를 확인합니다.
4. 기존 코드와 재사용할 항목을 먼저 정리합니다.

## 구현

- 결과는 현재 앱에서 실행되는 React + TypeScript 컴포넌트로 만듭니다.
- 레이아웃과 스타일은 Tailwind CSS 4로 구현합니다.
- Figma 표현을 옮길 때 공통 CSS 하한인 Safari 15를 지키고, 지원되지 않는 최신 CSS 기반 Utility는 호환 가능한 기본 Utility로 바꿉니다.
- 기존 shadcn/ui와 프로젝트 토큰을 우선 매핑합니다.
- Figma 이름을 그대로 파일 구조로 복사하지 않고 기능과 책임에 맞게 배치합니다.
- Figma에 없는 기능, 데이터 흐름 또는 상태를 임의로 만들지 않습니다.
- 불명확한 값은 숨겨서 확정한 것처럼 작성하지 않고 확인이 필요한 항목으로 남깁니다.
- 공통 컴포넌트뿐 아니라 독립적으로 검수할 가치가 있는 Feature와 사용자에게 노출되는 Screen도 실제 구현과 Story를 함께 작성하거나 갱신합니다.

- **디자인 토큰(Design Token) 적용 엄격 준수**
  - **공통 값 연결**: 공통 치수는 이름이 있는 토큰과 기존 유틸리티로 연결합니다. 글자 크기와 비례하는 치수는 rem을 쓰고, 구분선처럼 고정된 두께가 의도인 값은 px을 사용합니다.
  - **Fallback 사용 금지**: `var(--token, #fallback)` 형태의 코드를 작성하지 마세요. 토큰 이름이 확실하지 않다면 임의의 값을 넣지 말고, 사용자에게 어떤 토큰을 사용해야 하는지 질문하세요.
  - **Color (색상)**: `#737373` 같은 색상 코드 대신, 프로젝트의 Semantic Token을 사용하세요. (예: `text-muted-foreground`, `text-foreground`, `bg-popover` 등)
  - **Spacing & Sizing (간격 및 크기)**: `p-[16px]`, `gap-[8px]` 대신 Tailwind 유틸리티 클래스(예: `p-4`, `gap-2`) 또는 정의된 간격 토큰(예: `p-[var(--spacing-md)]`)을 사용하세요.
  - **Radius (곡률)**: `rounded-[14px]` 대신 Tailwind 유틸리티(예: `rounded-xl`) 또는 정의된 곡률 토큰(예: `rounded-[var(--radius-xl)]`)을 사용하세요.
  - **Typography (타이포그래피)**: `text-[16px]` 대신 Tailwind 유틸리티(예: `text-base`) 또는 정의된 폰트 토큰(예: `text-[var(--font-size-regular)]`)을 사용하세요.

- 아이콘은 프로젝트의 Lucide 아이콘으로 연결합니다. 별도 SVG 코드나 존재하지 않는 `Icon` 래퍼를 새 기준으로 만들지 않습니다. 크기·색상은 Tailwind와 의미 토큰으로 지정하고 아이콘 전용 버튼에는 접근 가능한 이름을 제공합니다.

- Figma의 주요 화면과 상태를 Storybook의 `Components`, `Features`, `Screens` 분류에 연결하고 라우터 주소를 몰라도 UI를 찾을 수 있게 합니다.
- 필요하면 Figma Description 또는 Dev resource에 연결되는 Story 이름이나 접근 가능한 Storybook URL을 기록합니다.
- Story에는 Figma 파일, Frame 또는 Prototype URL을 연결할 수 있습니다. 특정 Frame을 표시할 때는 선택한 Frame의 링크를 사용합니다.
- Loading, Empty, Error, 권한, 긴 문구, 다국어와 Viewport처럼 반복 확인할 상태는 승인된 계약과 최소 Fixture를 기준으로 재현합니다.
- Storybook은 Figma와 실제 코드의 UI 결과를 검수하는 환경이며 실제 Routing, Backend, Native 기능과 전체 E2E를 대신하지 않습니다.
- Storybook의 `Design` 탭에서 연결된 Figma Embed를 확인합니다.

## 완료 확인

- 주요 구조, 간격, 타이포그래피와 상태가 Figma 의도와 맞는지 비교합니다.
- 필요한 화면 너비에서 레이아웃을 확인합니다.
- Safari 15와 프로젝트가 정한 지원 대상 구형 브라우저에서 핵심 정보, 입력, 이동과 상태 표현을 확인합니다.
- 접근 가능한 이름, 키보드 동작과 의미 구조를 확인합니다.
- TypeScript 검사, Lint와 관련 Test를 실행합니다.
- Story를 추가하거나 변경했다면 Storybook 정적 Build와 프로젝트에 합의된 렌더링, Interaction, 접근성 또는 시각 회귀 검사를 실행합니다.
- Storybook에서 확인한 Feature와 Screen도 실제 Application에서 Routing, 데이터 연결과 전체 사용자 흐름을 별도로 검증합니다.
- 자동 검사로 판단할 수 없는 시각 차이와 미확정 사항을 별도로 알립니다.
