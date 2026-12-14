# Storybook 작업 핵심 규칙

Storybook 설정과 개발 검수 환경을 만들거나 바꿀 때는 [앱·개발 화면·배포 경계 필수 기준](../guides/architecture/build-boundary.md)을 반드시 확인합니다. Storybook은 전체 UI 검수, 개발용 preview는 화면 조합·이동 확인에 사용하며 두 환경의 전용 코드와 결과물은 제품 배포에서 제외합니다.

> 기준 원본: [Storybook 구축·운영 가이드](../guides/storybook/index.html)
>
> 이 문서는 AI 코딩용 요약입니다. 충돌하거나 세부 판단이 필요하면 기준 원본을 확인합니다.

## 현재 실행 위치

공통 설정은 `front-end/packages/ui/.storybook/`에 있습니다. `front-end/`에서 `npm run storybook` 또는 `npm run build-storybook`을 실행합니다. 공통 UI와 웹 애플리케이션의 Feature·Screen Story를 함께 수집하며 결과물은 `front-end/packages/ui/storybook-static/`입니다.

개발 서버(`npm run storybook`)에서는 `code-inspector-plugin`이 켜져 있어 Canvas에서 Alt+Shift(Mac은 Option+Shift)를 누른 채 요소에 마우스를 올리면 그 요소를 그린 소스 파일과 줄이 표시되고, 클릭하면 VS Code에서 열립니다. 컴포넌트의 가장 바깥 요소는 그 컴포넌트를 사용한 위치를 가리킵니다. 정적 Build에는 들어가지 않습니다(`.storybook/main.ts`의 `viteFinal`).

## 목적

Storybook은 공통 컴포넌트만 제작하거나 전시하는 곳이 아닙니다. 실제 코드로 구현된 Component, Feature와 사용자에게 노출되는 Screen을 한곳에서 탐색하고, Application 전체를 실행하지 않아도 주요 UI 상태를 고정된 조건으로 재현·검수하는 환경입니다.

Storybook은 실제 Routing, Backend 연동과 권한, Native App 기능, 배포 환경과 전체 E2E를 대신하지 않습니다. 이 경계는 실제 Application과 통합 Test에서 별도로 확인합니다.

## 작업 시점

- 공통 컴포넌트를 새로 만들거나 공개 Props와 variant를 변경하면 실제 구현과 Story를 같은 변경에서 작성하거나 갱신합니다.
- 사용자에게 노출되는 Feature 또는 Screen을 새로 만들거나 UI 구조와 주요 상태를 변경하면 대표 Story를 같은 변경에서 작성하거나 갱신합니다.
- Loading, Empty, Error, 권한 거부, Offline, 긴 문구, 다국어와 Viewport처럼 실제 환경에서 반복 재현하기 어려운 상태는 Story 대상을 우선 검토합니다.
- 내부 구현만 바뀌고 사용자가 보는 상태와 동작이 달라지지 않으면 불필요하게 Story를 다시 만들지 않습니다.

## 작성 대상

- `front-end/packages/ui/src/components`의 공통 UI
- 상태 전환과 사용자 Interaction을 독립적으로 검수할 가치가 있는 Feature
- 라우터를 통해 사용자에게 제공되는 Page와 Screen UI
- Desktop, Tablet과 Mobile에서 배치가 달라지는 주요 화면
- 진입 조건 때문에 실제 환경에서 확인하기 어려운 예외 상태와 회귀 위험 UI

단순 Page Wrapper, 타입·상수·utility·helper·export 전용 파일, 동일 Screen Story로 대표할 수 있는 Route와 과도한 Mock이 필요한 내부 구현은 제외할 수 있습니다. 사용자에게 노출되는 Page는 Route 파일 자체가 아니라 실제 화면 UI를 담당하는 컴포넌트 Story로 대표할 수 있습니다. 제외 대상과 사유를 남깁니다.

## 작성 원칙

- 사이드바에서 `Components`, `Features`, `Screens`를 구분하고 라우터 주소를 몰라도 UI의 목적과 상태를 찾을 수 있게 이름을 작성합니다.
- 각 Story에는 필요에 따라 Figma 파일, Frame 또는 Prototype URL을 연결합니다. 특정 Frame을 표시할 때는 선택한 Frame의 링크를 사용합니다.
- Figma에는 연결되는 Story 이름 또는 접근 가능한 Storybook URL을 기록할 수 있습니다.
- 실제 export, Props, 기능 상태와 화면 구조를 기준으로 작성하며 존재하지 않는 상태를 추측하지 않습니다.
- Component는 실제 variant와 소유 상태를, Feature와 Screen은 기본 상태, 주요 예외 상태와 지원 Viewport를 표현합니다.
- 부품을 조합한 기능 블록은 상태별 예시(예: 등록 전·1개·여러 개)를 블록의 Story 한곳에 모읍니다. 배치 기준은 [UI 구현 핵심 규칙](ui.md)의 '공통 부품과 기능 블록 배치'를 따릅니다.
- Args, Decorator, Fixture와 Mock은 같은 상태를 반복 재현하는 최소 범위로 사용합니다.
- API Fixture와 Mock은 승인된 계약 이후에만 작성하며 실제 Backend, 인증, Cookie, CORS와 데이터 정합성 검증을 대신하지 않습니다.
- Storybook만을 위한 제품 Props, variant, Wrapper와 Mock 전용 구조를 추가하지 않습니다.
- 중요한 사용자 동작은 재현 가능한 경우 Play 또는 프로젝트에서 합의한 Story Test로 확인합니다.
- Storybook의 `Design` 탭에서 연결된 Figma Embed를 확인합니다.
- 모든 컴포넌트 Story는 `Design` 탭에 Figma가 연결돼 있어야 합니다. 컴포넌트 meta의 `parameters.design`에 Figma 컴포넌트 가이드 노드(`figmaFrame`)를 기본으로 두고, 예시별 노드는 Story마다 `figmaDesign`으로 덮어씁니다. `catalog-review.test.tsx`가 연결이 빠진 Story를 실패로 잡으며, 원본이 아직 없는 Story만 `designPending` 목록에 둡니다.
- 컴포넌트는 부모 폭을 꽉 채우게(w-full) 만들고, Story 안에서 고정 폭 래퍼(`maxWidth: 335`, `w-[335px]` 등)를 쓰지 않습니다. 검수용 기본 폭은 `parameters.contentWidth`(px 숫자 또는 "full")로만 정하고, 툴바 '콘텐츠 폭'으로 모든 Story의 폭을 바꿔 확인합니다. 상태별 열을 나란히 보이는 Story는 `contentWidthLayout: "columns"`와 `--storybook-content-width` 변수를 씁니다.
- `Screens/` Story에는 IA 화면 ID를 `parameters.ia: ["FO-MEM-A010000"]`처럼 답니다(meta 또는 Story별). IA 원본에 대응 행이 없거나 확인이 필요하면 `parameters.ia: { pending: "이유" }`로 남기고 추측해서 ID를 붙이지 않습니다. `front-end/web`의 `ia-coverage.test.ts`가 빠진 연결과 IA 목록에 없는 ID를 잡고, Storybook `검수/IA 진행률`이 IA 대비 진행을 보여 줍니다. 연결을 바꾸면 `python docs/workflow/scripts/ia_progress.py`로 progress 표를 갱신합니다.
- Autodocs는 실제 타입과 Story에서 생성하고 Props 목록을 별도 문서에 중복 작성하지 않습니다.
- Story 파일은 실제 Component, Feature 또는 Screen UI 구현 가까이에 둡니다.

## 완료 확인

- 전역 스타일, Semantic Token, Font와 필요한 Provider가 실제 Application과 같은지 확인합니다.
- 대표 Screen과 실제 지원 상태 및 Viewport를 Storybook 사이드바에서 찾을 수 있는지 확인합니다.
- Keyboard, 접근 가능한 이름, Interaction과 시각 결과 중 해당 UI에 필요한 항목을 검수합니다.
- Storybook 정적 Build와 프로젝트에 합의된 Story 렌더링, Interaction, 접근성 또는 시각 회귀 검사를 실행합니다.
- 실제 Application에서도 Routing, Backend, Native 연결과 전체 사용자 흐름을 별도로 확인합니다.
- 완료 보고에 작성·갱신한 Story, 재현 상태, 사용한 Mock 경계, 검사 결과와 재현하지 못한 환경 의존성을 포함합니다.
- 누락 점검에서는 모든 `.tsx` 파일을 자동 등록하지 않고 공통 UI와 사용자 노출 Route·Page·Screen을 함께 조사해 대상, 근거와 제외 사유를 먼저 보고한 뒤 승인된 항목만 수정합니다.
