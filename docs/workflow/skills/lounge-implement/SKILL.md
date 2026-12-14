---
name: lounge-implement
description: 더라운지 작업 카드의 범위를 front-end/에서 구현·검증하고 카드에 기록한다. 착수 범위와 변경 영향 확인을 포함한다. 기능 구현이나 승인된 수정에 사용한다.
---

# lounge-implement

## 시작 위치
문서 저장소와 읽을 범위는 [스킬 공통 시작 위치](../AGENTS.md#시작-위치)를 따른다. 자동 스킬 호출이 없어도 이 SKILL.md를 직접 읽어 수행할 수 있다.
가까운 AGENTS.md와 이번 카드·근거를 우선한다. 참고 문서는 이번 판단에 필요한 것만 읽는다. IA는 후보 자료이며, 승인 없는 정책·endpoint·parser·API mock·fixture·handler·Bridge command를 만들지 않는다.

## docs 적용

이번 작업에 해당하는 항목만 읽고 아래 기준을 판단에 적용한다. 상대 링크는 공용 원본 SKILL.md 위치 기준이다.

- 플랫폼·상태 책임·공통 기반을 구현할 때 [프로젝트 핵심 정보](../../../ai/project.md)를 실제 코드·설정과 비교한다. UI 변경에는 [UI 기준](../../../ai/ui.md), 색상·간격·테마·토큰에는 [디자인 토큰 기준](../../../ai/design-tokens.md), 입력·탐색·Dialog에는 [접근성 기준](../../../ai/accessibility.md)을 적용한다. Figma 기반 구현은 [Figma 작업 기준](../../../ai/figma.md)을 추가로 확인한다.
- 컴포넌트·Provider, 스타일, 타입·외부 값 검증의 세부 구현이 필요하면 각각 [React](../../../common-source/react.md)·[Tailwind](../../../common-source/tailwind.md)·[TypeScript 참고 구현](../../../common-source/typescript.md)의 해당 부분을 실제 설치 버전·기존 사용처와 비교해 선별 적용한다. 예시 파일·패키지를 그대로 생성하지 않는다.
- 계약이 합의된 API·세션 구현은 해당하는 [네트워크](../../../common-source/network.md)·[세션 참고 구현](../../../common-source/session.md)을 확인한다. 로딩·재시도·오프라인은 [네트워크·성능 기준](../../../ai/performance.md), 인증·외부 입력·저장소는 [보안 기준](../../../ai/security.md)을 구현·검증에 적용한다. 참고 코드가 미정 계약의 구현 허용 근거가 되지는 않는다.
- Native 연동이면 [WebView 가이드](../../../guides/platform/webview/app_webview_guide.html), 외부 결제이면 [외부 결제 기준](../../../ai/app_external_payment.md)으로 이번 Web 책임과 합의된 Bridge·서버 계약을 대조한다.
- 검증에는 [품질 기준](../../../ai/quality.md)을, 공통 UI·Feature·Screen의 Props·주요 상태·구조 변경에는 [Storybook 기준](../../../ai/storybook.md)을 적용한다. 테스트·Story 세부 작성이 필요할 때 [테스트](../../../common-source/test.md)·[Storybook 참고 구현](../../../common-source/storybook.md)을 추가로 확인한다.
- 카드의 적용 문서·항목을 구현 판단·완료 조건·검증 결과와 연결한다. 요약만으로 판단할 수 없거나 문서 간 충돌이 있으면 요약의 기준 원본 링크에서 해당 세부 항목을 확인하고 차이·미정·미검증을 기록한다.

## 착수 체크

구현 전에 카드에서 아래를 확인한다. 카드가 없거나 Ready가 없으면 [lounge-card](../lounge-card/SKILL.md)로 먼저 정리한다.
- Ready 판정과 허용 범위: Ready-UI면 UI만, Ready-Integration이면 합의된 계약 범위까지. 이번 범위와 무관한 프로젝트 전체 미정은 blocker가 아니다.
- 막힌 GAP·DEC가 이번 작업을 실제로 막는지. 막히면 그 부분은 보류하고 독립 범위만 진행한다.
- 실제 코드 위치와 검증 방법.

## 영향 체크

공통 UI·토큰·인증·API·Query·Store를 바꿀 때만 한다.
- 실제 import·호출자를 찾아 직접 변경과 소비자 영향을 구분한다. IA에 같은 이름이 있다고 공유 구현이라고 단정하지 않는다.
- 영향받는 Story·테스트·화면을 검증 대상에 넣는다.
- 반복된 변경 비용이나 확인된 결함 없이 미리 공통화·adapter·package를 만들지 않는다.

## 작업

Front-end 구현 위치는 lounge-docs의 front-end/다. 단일 웹 앱은 front-end/web/, 공통 UI·스타일·Storybook은 front-end/packages/ui/다. 기존 workspace·잠금 파일·사용처를 이어서 쓰고, 새 저장소·앱·npm 명령을 추측하지 않는다.
앱 초기 구성·라우트 추가·개발용 preview·Storybook 설정·빌드·배포 설정 변경 전에는 [앱·개발 화면·배포 경계 필수 기준](../../../guides/architecture/build-boundary.md)과 해당 앱의 BUILD.md를 확인하고, 운영 결과물에서 빠질 범위를 함께 반영한다.

1. 기존 컴포넌트·폼·상태 패턴을 확인해 최소 범위로 구현한다. 화면·Feature 신규 구현과 큰 확장에는 [TSX 구조 기준](../../../guides/frontend/component-structure.md)을 적용한다. 직접 작성한 TSX 약 200줄 초과는 구조 검토 신호다. Ready-UI에서 fake 업무 성공을 만들지 않는다.
2. 화면 Story(제목 `Screens/`)에는 `parameters.ia`에 IA 화면 ID를 단다. 대응 행이 없으면 `{ pending: "이유(GAP ID)" }`로 두고 ID를 추측하지 않는다. 대응 문제는 [GAP 기록](../../gaps/README.md)에 남긴다.
3. 중요한 분기·폼·상태·사용자 행동은 한 실패 테스트 → 최소 구현 → 검증을 반복한다. 단순 표시·클래스·라이브러리 내부는 테스트하지 않는다. 승인 계약 전 API mock·fixture·handler를 만들지 않는다.
4. 실제 scripts로 타입·린트·필요 테스트(IA 대응 검사 포함), Story 변경 시 Storybook 정적 Build, 통합 영향 시 앱 Build를 실행한다. Story의 IA ID를 바꿨으면 `python docs/workflow/scripts/ia_progress.py`로 progress 표를 갱신한다. 실기기·브라우저 미실행은 따로 보고한다.
5. diff를 규칙 적합성과 카드 범위 적합성으로 검토한다. 검증 실패·남은 차단을 완료에 숨기지 않는다.
6. 카드의 작업 기록·다음 행동과 progress 작업 대시보드를 갱신한다.
구현 요청만으로 commit·push·Issue/PR 게시·merge·배포를 실행하지 않는다.

## 출처와 적용 의도

[implement](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md) · [tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md)의 역할을 참고해 더라운지에 맞게 재작성한 스킬이다. 카드 범위를 구현하고 관찰 가능한 행동을 테스트한 뒤 리뷰한다. 2026-12-14 기존 lounge-ready(착수 판정)·lounge-impact(영향 분석)를 착수 체크·영향 체크로 합쳤다. Ready와 실제 코드 위치를 확인한다. 필요한 행동 테스트, Storybook·앱 build와 미검증 환경·재개 기록을 연결한다. commit은 자동 수행하지 않는다.

[출처·대응·변경 이유 안내](../../index.md#6-공용-스킬-6개-선택-기준)는 참고 자료다. 원본 번들 설치·자동 갱신을 전제로 하지 않으며, 실행 기준은 이 스킬과 적용 지침·카드다.
