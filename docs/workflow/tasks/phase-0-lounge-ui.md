# TASK-P0-LOUNGE-UI-001 · lounge 공통 UI와 앱 소스 재구성

| 항목 | 내용 |
| --- | --- |
| 범위 | Phase 0 · 공통 UI와 웹 실행 기반 |
| 상태 | Review / Ready-UI |
| 근거 | [DEC-015](../decisions.md#dec-015-lounge-공통-변수와-토큰-운영), [lounge 디자인 가이드](../../ai/lounge-design-guide.md) |
| WBS | [WBS v4.0 30주차](../ia-baseline.md#확인한-wbs-계획) Schedule 390행 · `2.4.1.2.2.1` 공통 |
| IA | 공통 기반 작업. 개별 서비스 화면 ID는 해당 기능 카드에서 연결 |
| 코드 | [커밋 `9ef9e3a`](https://github.com/minsukong/lounge-docs/commit/9ef9e3a80b924e2b642532f6d430ebde2b1b49b8) · `front-end/packages/ui/`와 `front-end/web/src/` |
| API·Bridge / 테스트 데이터 | N/A / None |

## 적용 범위

- [토큰 JSON](../../../tokens/lounge/tokens.json)을 원본으로 사용합니다. 컴포넌트 치수는 Figma 값을 기준으로 rem으로 환산하고 [공통 CSS](../../../front-end/packages/ui/src/theme-tokens.css)와 Storybook 참조를 생성합니다.
- Button·Icon Button·Input의 토큰을 이어서 Badge·Checkbox·Textarea에 필요한 토큰을 반영했습니다. Card·Label·Skeleton은 공통 스타일에 연결했습니다.
- 운영 앱의 [레이아웃](../../../front-end/web/src/app/layout.tsx)과 진입·로딩·오류·404 기본 화면을 재구성했습니다. 검수 예제는 [공통 UI 프리뷰](../../../front-end/packages/ui/src/dev/component-preview.tsx)와 [운영 화면 Story](../../../front-end/web/src/dev/app.stories.tsx)에서 확인합니다. 운영 빌드에서는 `/preview`를 제외합니다.
- 기존 샘플 제출 폼과 설정·네트워크 데모를 정리했습니다. 서비스 화면 UI, 인증·API·Bridge 연동은 해당 작업 카드에서 진행합니다.

## 확인 결과

| 검사 | 결과 |
| --- | --- |
| 토큰 | Pass · `npm run tokens:check`, `npm run test:tokens` 3개. 공유 토큰 47개와 Light·Dark 색상 역할 20개씩 확인 |
| 타입·린트·테스트 | Pass · `npm run typecheck`, `npm run lint`, `npm run test`. 공통 UI 팝업 포커스 복귀 테스트 2개 통과 |
| Storybook·개발 검수 | Pass · `npm run build-storybook` 및 `npm run build:preview`. Story 30개·Docs 7개와 개발용 `/preview` 산출물 확인 |
| 운영 빌드 | Pass · `npm run build`. 단독 실행에서 홈·CSS 200, 대체 경로와 `/preview` 404 확인 |
| 브라우저 | Pass · Edge에서 320px 배치, Dark, 글자 크기에 따른 rem 치수 변화, 입력 상태와 운영 화면 Story 확인 |
| 실기기 | Not Run · Safari 15와 Android·iOS WebView, Native 연동은 실제 화면·환경에서 후속 확인 |

## 재개할 때

- Tokens Studio에서 Figma에 내보낸 변수 79개를 원본과 대조했습니다. 후속 코드 토큰 8개의 내보내기와 기존 컴포넌트 레이어의 새 변수 연결은 별도로 확인합니다.
- 인계된 서비스 화면의 IA 행과 디자인을 확인해 UI 카드의 범위·완료 조건을 정합니다. 계약이 필요한 동작은 승인된 계약과 별도 카드로 연결합니다.
